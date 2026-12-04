"use client";

import { useEffect, useRef, useState } from "react";
import type { SkillExample } from "./types";

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

/** Tracks the site's `.dark` class so the canvas palette follows the theme. */
function useIsDark(): boolean {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const el = document.documentElement;
    const update = (): void => setDark(el.classList.contains("dark"));
    update();
    const mo = new MutationObserver(update);
    mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return dark;
}

/** Where the "cursor" wanders when nobody is pointing (uv, y up). */
function autoPath(t: number): { x: number; y: number } {
  return {
    x: 0.5 + 0.3 * Math.sin(t * 0.55) + 0.08 * Math.sin(t * 1.7),
    y: 0.5 + 0.24 * Math.sin(t * 0.9 + 1.2),
  };
}

/* ------------------------------------------------------------------ */
/* After: contour field, speed-scaled push, lingering reveal           */
/* ------------------------------------------------------------------ */

const TRAIL = 48;
const TRAIL_LIFE = 0.9; // seconds

const VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;   // uv, y up
uniform float uPace;   // eased cursor speed 0..1
uniform float uIntro;  // 0..1 entrance
uniform vec3 uTrail[${TRAIL}]; // xy uv, z age 0..1
uniform vec3 uBg;
uniform vec3 uInk;
uniform vec3 uBandA;
uniform vec3 uBandB;
uniform vec3 uAccent;
uniform vec2 uTilt;          // eased, about -0.5..0.5, toward the cursor
uniform sampler2D uPhoto;    // the subject
uniform sampler2D uDepth;    // its depth map: white near, black far / background
uniform sampler2D uReveal;   // what shows through inside the trail
uniform vec2 uRevealShift;   // aligns the reveal image's face with the photo's

float depthAt(vec2 uv) { return texture(uDepth, uv).r; }
float insideUnit(vec2 uv) {
  return step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
}

// 3D simplex noise (Ashima Arts / Ian McEwan, MIT).
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(vUv.x * aspect, vUv.y);

  // the way in: squashed into streaks and slid down, then relaxing
  vec2 pi = p;
  pi.y = pi.y * mix(6.0, 1.0, uIntro) + (1.0 - uIntro) * 0.4;

  // the cursor's push: a cone scaled by speed, with a negative rim
  vec2 m = vec2(uMouse.x * aspect, uMouse.y);
  float cone = clamp(1.0 - distance(m, p) * 3.0, -0.75, 1.0) * uPace;

  // a much slower noise bends the coordinates first (domain warp)
  float warp = 0.5 + 0.5 * snoise(vec3(pi, uTime * 0.01));
  vec2 q = (pi + cone * 0.15 + warp * 0.5) * 1.6;
  float n = 0.5 + 0.5 * snoise(vec3(q, uTime * 0.1));

  float v = n * 3.0; // three levels
  float f = fract(v);
  float w = fwidth(v) * 1.2;
  float line = 1.0 - smoothstep(0.0, w, min(f, 1.0 - f));
  float band = step(0.5, f);

  // the reveal: a continuous stroke through the trail points (capsules
  // between neighbours, not separate discs), thinning as it ages.
  // uTrail[0] is the live, eased cursor, so the head never lags.
  float s = 0.0;
  for (int i = 0; i < ${TRAIL} - 1; i++) {
    vec3 a = uTrail[i];
    vec3 b = uTrail[i + 1];
    if (a.z >= 1.0 || b.z >= 1.0) continue;
    vec2 pa = vec2(a.x * aspect, a.y);
    vec2 pb = vec2(b.x * aspect, b.y);
    vec2 ab = pb - pa;
    float h = clamp(dot(p - pa, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
    float life = 1.0 - mix(a.z, b.z, h);
    float r = 0.04 + 0.12 * life;
    s = max(s, life * smoothstep(r, r * 0.25, distance(p, pa + ab * h)));
  }
  float mask = smoothstep(0.42, 0.5, s);
  // The subject swap reads a wider mask than the map, so a sweep across
  // the face flips most of it instead of slicing it.
  float faceMask = smoothstep(0.2, 0.28, s);

  vec3 field = mix(uBg, uInk, line * uIntro);
  vec3 reveal = mix(mix(uBandA, uBandB, band), uAccent, line);
  vec3 col = mix(field, reveal, mask);

  // --- the subject: a photo pushed out by its depth map ---
  // A square image, bottom-anchored, rising in with the intro.
  float size = 1.04;
  vec2 origin = vec2(aspect * 0.5 - size * 0.5, -0.03 - (1.0 - uIntro) * 0.16);
  vec2 uv0 = (p - origin) / size + uTilt * 0.012; // the scene drifts the other way
  vec2 uv = uv0;
  // Parallax: offset by the depth under the point, refined a few times.
  // Near parts (high depth) slide more than far ones.
  for (int i = 0; i < 4; i++) uv = uv0 - uTilt * depthAt(uv) * 0.045;
  float inside = insideUnit(uv);
  float d = depthAt(uv) * inside;
  float alpha = smoothstep(0.035, 0.09, d) * uIntro;

  // a soft contact shadow on the map, offset away from the light
  vec2 suv = uv + vec2(-0.018, 0.024);
  float sd = depthAt(suv) * insideUnit(suv);
  col = mix(col, col * 0.8, (1.0 - alpha) * smoothstep(0.03, 0.25, sd) * 0.55 * uIntro);

  // relight from the depth map's slope, turning with the cursor
  vec2 tx = vec2(1.0 / 500.0, 0.0);
  float gx = depthAt(uv + tx) - depthAt(uv - tx);
  float gy = depthAt(uv + tx.yx) - depthAt(uv - tx.yx);
  vec3 nrm = normalize(vec3(-gx, -gy, 0.06));
  vec3 light = normalize(vec3(-0.35 + uTilt.x * 0.8, 0.45 + uTilt.y * 0.8, 0.85));
  float lit = mix(0.82, 1.12, clamp(dot(nrm, light), 0.0, 1.0));
  col = mix(col, texture(uPhoto, uv).rgb * lit, alpha);

  // inside the trail, the second image shows through, with the same parallax
  vec2 ruv = uv + uRevealShift;
  vec3 rv = texture(uReveal, ruv).rgb;
  float ra = smoothstep(0.05, 0.14, max(rv.r, max(rv.g, rv.b))) * insideUnit(ruv);
  col = mix(col, rv * lit, faceMask * ra * uIntro);
  outColor = vec4(col, 1.0);
}`;

type Palette = {
  bg: number[];
  ink: number[];
  bandA: number[];
  bandB: number[];
  accent: number[];
};
const hex = (h: string): number[] =>
  [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const LIGHT: Palette = {
  bg: hex("#f1ede4"),
  ink: hex("#cfc7b6"),
  bandA: hex("#e6dfd0"),
  bandB: hex("#d9cfbc"),
  accent: hex("#f2662a"),
};
const DARK: Palette = {
  bg: hex("#0d0d0e"),
  ink: hex("#333337"),
  bandA: hex("#17171a"),
  bandB: hex("#222226"),
  accent: hex("#ff7a3d"),
};

/** The subject: a photo, its depth map, and the image the trail reveals. */
const IMAGES = {
  photo: "/skills/shader-hero/photo.webp",
  depth: "/skills/shader-hero/depth.webp",
  reveal: "/skills/shader-hero/reveal.webp",
} as const;
/** Moves the reveal image so its face sits over the photo's (uv units). */
// Eye-to-eye the reveal would need 0.052; nudged to 0.028 so it sits higher.
const REVEAL_SHIFT: [number, number] = [0.0, 0.028];

function compile(
  gl: WebGL2RenderingContext,
  type: number,
  src: string,
): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh;
  console.error("[shader-hero-effects]", gl.getShaderInfoLog(sh));
  gl.deleteShader(sh);
  return null;
}

function After(): React.ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef<{ x: number; y: number; at: number } | null>(null);
  const [fallback, setFallback] = useState(false);
  const dark = useIsDark();
  const darkRef = useRef(dark);
  darkRef.current = dark;
  // Repaints once on demand (theme change while the loop is parked).
  const redrawRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl2", {
      antialias: false,
      premultipliedAlpha: false,
    });
    if (!canvas || !gl) {
      setFallback(true);
      return;
    }
    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) {
      setFallback(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string): WebGLUniformLocation | null =>
      gl.getUniformLocation(prog, name);
    const loc = {
      res: u("uRes"),
      time: u("uTime"),
      mouse: u("uMouse"),
      pace: u("uPace"),
      intro: u("uIntro"),
      trail: u("uTrail"),
      bg: u("uBg"),
      ink: u("uInk"),
      bandA: u("uBandA"),
      bandB: u("uBandB"),
      accent: u("uAccent"),
      tilt: u("uTilt"),
      revealShift: u("uRevealShift"),
    };

    // Textures: a 1x1 black placeholder until each image arrives, so the
    // subject stays hidden (depth 0) rather than flashing.
    let disposed = false;
    const textures: WebGLTexture[] = [];
    const loadTexture = (unit: number, src: string, uniform: string): void => {
      const tex = gl.createTexture();
      if (!tex) return;
      textures.push(tex);
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([0, 0, 0, 255]),
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(u(uniform), unit);
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (disposed) return;
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); // image top = uv y 1
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          img,
        );
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(
          gl.TEXTURE_2D,
          gl.TEXTURE_MIN_FILTER,
          gl.LINEAR_MIPMAP_LINEAR,
        );
        if (reduce.matches) draw(performance.now(), 0);
      };
      img.src = src;
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    loadTexture(0, IMAGES.photo, "uPhoto");
    loadTexture(1, IMAGES.depth, "uDepth");
    loadTexture(2, IMAGES.reveal, "uReveal");
    gl.uniform2f(loc.revealShift, REVEAL_SHIFT[0], REVEAL_SHIFT[1]);
    const trail: { x: number; y: number; t: number }[] = [];
    const trailData = new Float32Array(TRAIL * 3);
    const start = performance.now();
    let last = start;
    let mouse = autoPath(0);
    let prev = mouse;
    let pace = 0;
    const tilt = { x: 0, y: 0 };
    let raf = 0;
    let visible = true;

    const resize = (): void => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (now: number, dt: number): void => {
      const t = (now - start) / 1000;
      const still = reduce.matches;
      const p = pointer.current;
      const live = p && now - p.at < 1500;
      const target = live ? { x: p.x, y: p.y } : autoPath(t);
      // ease toward the pointer every frame, so the head glides between events
      const follow = still ? 1 : Math.min(1, dt * 14);
      mouse = {
        x: mouse.x + (target.x - mouse.x) * follow,
        y: mouse.y + (target.y - mouse.y) * follow,
      };

      // eased speed, in canvas widths per second
      const inst =
        dt > 0 ? Math.hypot(mouse.x - prev.x, mouse.y - prev.y) / dt : 0;
      pace += (Math.min(1, inst * 0.6) - pace) * Math.min(1, dt * 6);
      // the subject turns toward the cursor, eased
      const ease = still ? 1 : Math.min(1, dt * 3);
      tilt.x += (mouse.x - 0.5 - tilt.x) * ease;
      tilt.y += (mouse.y - 0.5 - tilt.y) * ease;

      // trail history: evenly spaced points, filled in along fast moves, each
      // timestamped along the way so the tail fades evenly instead of popping
      const STEP = 0.02;
      const lastSample = trail[trail.length - 1];
      if (!still && !lastSample) trail.push({ x: mouse.x, y: mouse.y, t });
      if (!still && lastSample) {
        const gap = Math.hypot(mouse.x - lastSample.x, mouse.y - lastSample.y);
        if (gap > STEP) {
          const n = Math.min(TRAIL - 1, Math.ceil(gap / STEP));
          for (let k = 1; k <= n; k++) {
            trail.push({
              x: lastSample.x + ((mouse.x - lastSample.x) * k) / n,
              y: lastSample.y + ((mouse.y - lastSample.y) * k) / n,
              t: lastSample.t + ((t - lastSample.t) * k) / n,
            });
          }
        }
      }
      // drop points once fully faded; only cap the length as a last resort
      while (trail.length && t - trail[0].t >= TRAIL_LIFE) trail.shift();
      while (trail.length > TRAIL - 1) trail.shift();

      // slot 0 is the live head (age 0), then the history, newest first
      trailData[0] = mouse.x;
      trailData[1] = mouse.y;
      trailData[2] = still ? 1 : 0;
      for (let i = 1; i < TRAIL; i++) {
        const s = trail[trail.length - i];
        trailData[i * 3] = s ? s.x : 0;
        trailData[i * 3 + 1] = s ? s.y : 0;
        trailData[i * 3 + 2] = s ? Math.min(1, (t - s.t) / TRAIL_LIFE) : 1;
      }
      prev = mouse;

      const introRaw = still ? 1 : Math.min(1, t / 1.4);
      const intro = 1 - Math.pow(1 - introRaw, 3);
      const pal = darkRef.current ? DARK : LIGHT;

      gl.uniform2f(loc.res, canvas.width, canvas.height);
      gl.uniform1f(loc.time, still ? 12 : t + 12);
      gl.uniform2f(loc.mouse, mouse.x, mouse.y);
      gl.uniform1f(loc.pace, still ? 0 : pace);
      gl.uniform1f(loc.intro, intro);
      gl.uniform3fv(loc.trail, trailData);
      gl.uniform3fv(loc.bg, pal.bg);
      gl.uniform3fv(loc.ink, pal.ink);
      gl.uniform3fv(loc.bandA, pal.bandA);
      gl.uniform3fv(loc.bandB, pal.bandB);
      gl.uniform3fv(loc.accent, pal.accent);
      gl.uniform2f(loc.tilt, still ? 0 : tilt.x, still ? 0 : tilt.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number): void => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      draw(now, dt);
      if (visible && !document.hidden && !reduce.matches)
        raf = requestAnimationFrame(frame);
    };
    const wake = (): void => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now(), 0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) wake();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", wake);
    reduce.addEventListener("change", wake);
    redrawRef.current = () => draw(performance.now(), 0);
    resize();
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
      reduce.removeEventListener("change", wake);
      redrawRef.current = () => {};
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
      disposed = true;
      textures.forEach((t) => gl.deleteTexture(t));
    };
  }, []);

  useEffect(() => redrawRef.current(), [dark]);

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: (e.clientX - r.left) / r.width,
          y: 1 - (e.clientY - r.top) / r.height,
          at: performance.now(),
        };
      }}
      className="relative size-full overflow-hidden bg-[#f1ede4] dark:bg-[#0d0d0e]"
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full"
      />
      {fallback && (
        <p className="absolute inset-0 flex items-center justify-center text-xs text-neutral-500">
          WebGL2 is not available, so the poster would show here.
        </p>
      )}
      <p className="pointer-events-none absolute right-3 bottom-3 font-mono text-[9px] tracking-[0.14em] text-black/40 uppercase dark:text-white/30">
        Move over it
      </p>
    </div>
  );
}

export const shaderHeroEffectsExample: SkillExample = {
  After,
  caption:
    "Sweep across it: the photo turns with its depth map, the map ripples, and the trail reveals a second image and banded terrain.",
  rules: [
    "Contours from fract(noise x levels), fwidth hairlines, slow domain warp",
    "The push scales with eased cursor speed and dips at its rim",
    "A depth map cuts out the photo and gives it parallax: near parts move more",
    "One lingering trail reveals both the second image and the band layer",
  ],
  controls: [],
};
