/** Code generators: static CSS, Tailwind and a self-contained React component. */
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./shader";
import { MAX_POINTS, r3, type MeshSettings } from "./model";

function pct(value: number): string {
  return `${Math.round(value * 1000) / 10}%`;
}

/** Aspect ratio the static exports are sized for (the presets' 16:9). */
export const EXPORT_ASPECT = 16 / 9;

/**
 * One `radial-gradient(ellipse rx ry at x% y%, colour inner, transparent)`
 * per point, topmost first (CSS paints the first layer on top; the shader
 * paints the last point on top). The shader's radius is a circle measured in
 * box heights, so the ellipse is `radius` tall and `radius / aspect` wide
 * (percent sizes are relative to the box's own width and height). That is
 * exact for a box of `aspect` (width / height) and stretches on others.
 */
export function radialLayers(
  s: MeshSettings,
  aspect = EXPORT_ASPECT,
): string[] {
  const inner = (1 - s.softness) * 0.6;
  const innerStop = inner > 0.005 ? pct(inner) : "0";
  return [...s.points].reverse().map((p) => {
    const size = `${pct(p.radius / aspect)} ${pct(p.radius)}`;
    return `radial-gradient(ellipse ${size} at ${pct(p.x)} ${pct(p.y)}, ${p.color} ${innerStop}, transparent 100%)`;
  });
}

/** Inline style for thumbnails and the no-WebGL fallback, for a box of `aspect`. */
export function cssStyle(
  s: MeshSettings,
  aspect = EXPORT_ASPECT,
): {
  backgroundColor: string;
  backgroundImage: string;
} {
  return {
    backgroundColor: s.base,
    backgroundImage: radialLayers(s, aspect).join(", "),
  };
}

export function toCss(s: MeshSettings): string {
  const layers = radialLayers(s)
    .map((l) => `    ${l}`)
    .join(",\n");
  return `/* Static approximation, sized for a 16:9 box. */
.mesh-gradient {
  background-color: ${s.base};
  background-image:
${layers};
}`;
}

export function toTailwind(s: MeshSettings): string {
  const image = radialLayers(s)
    .map((l) => l.replace(/,\s+/g, ",").replace(/\s+/g, "_"))
    .join(",");
  return `bg-[${s.base}] bg-[${image}]`;
}

/** A React component with the shader and these settings as defaults. */
export function toReact(s: MeshSettings, animate: boolean): string {
  const points = s.points
    .map(
      (p) =>
        `  { x: ${r3(p.x)}, y: ${r3(p.y)}, color: "${p.color}", radius: ${r3(p.radius)} },`,
    )
    .join("\n");
  return `"use client";

import { useEffect, useRef, type CSSProperties } from "react";

export interface MeshGradientPoint {
  /** 0–1 from the left edge. */
  x: number;
  /** 0–1 from the top edge. */
  y: number;
  /** "#rrggbb" or "#rgb". */
  color: string;
  /** Influence radius as a fraction of the height. */
  radius: number;
}

export interface MeshGradientProps {
  baseColor?: string;
  /** Up to ${MAX_POINTS} colour points; later points paint on top. */
  points?: MeshGradientPoint[];
  /** Animation speed; 0 freezes the noise. */
  speed?: number;
  /** How far the noise bends the colours, 0–1. */
  warp?: number;
  /** Size of the noise; higher means busier. */
  noiseScale?: number;
  /** Film grain amount, 0–0.25. */
  grain?: number;
  /** 0 gives hard blobs, 1 the softest falloff. */
  softness?: number;
  /** Animate unless the user prefers reduced motion. */
  animate?: boolean;
  className?: string;
  style?: CSSProperties;
}

const DEFAULT_POINTS: MeshGradientPoint[] = [
${points}
];

const MAX_POINTS = ${MAX_POINTS};

const VERTEX_SHADER = \`${VERTEX_SHADER}\`;

const FRAGMENT_SHADER = \`${FRAGMENT_SHADER}\`;

function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.replace(/./g, (c) => c + c);
  const n = parseInt(h.slice(0, 6), 16) || 0;
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compile(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function MeshGradient({
  baseColor = "${s.base}",
  points = DEFAULT_POINTS,
  speed = ${r3(s.speed)},
  warp = ${r3(s.warp)},
  noiseScale = ${r3(s.noiseScale)},
  grain = ${r3(s.grain)},
  softness = ${r3(s.softness)},
  animate = ${animate},
  className,
  style,
}: MeshGradientProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const settings = useRef({
    baseColor,
    points,
    speed,
    warp,
    noiseScale,
    grain,
    softness,
    animate,
  });
  const kick = useRef<() => void>(() => {});

  // Keep the latest props for the render loop and redraw on change.
  useEffect(() => {
    settings.current = {
      baseColor,
      points,
      speed,
      warp,
      noiseScale,
      grain,
      softness,
      animate,
    };
    kick.current();
  }, [baseColor, points, speed, warp, noiseScale, grain, softness, animate]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    // A fresh canvas per mount, so a remount never reuses a lost context.
    const canvas = document.createElement("canvas");
    canvas.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;display:block";
    host.appendChild(canvas);
    const gl = canvas.getContext("webgl", {
      antialias: false,
      preserveDrawingBuffer: true,
    });
    const vs = gl && compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = gl && compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl?.createProgram() ?? null;
    const buffer = gl?.createBuffer() ?? null;
    if (!gl || !vs || !fs || !program || !buffer) {
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(program, name);
    const loc = {
      res: u("u_res"),
      time: u("u_time"),
      base: u("u_base"),
      count: u("u_count"),
      pos: u("u_pos[0]"),
      col: u("u_col[0]"),
      rad: u("u_rad[0]"),
      warp: u("u_warp"),
      scale: u("u_scale"),
      grain: u("u_grain"),
      soft: u("u_soft"),
    };
    const pos = new Float32Array(MAX_POINTS * 2);
    const col = new Float32Array(MAX_POINTS * 3);
    const rad = new Float32Array(MAX_POINTS);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let time = 0;
    let last = 0;
    let frame = 0;
    let inView = true;

    const draw = () => {
      const s = settings.current;
      const n = Math.min(s.points.length, MAX_POINTS);
      s.points.slice(0, n).forEach((p, i) => {
        pos[i * 2] = p.x;
        pos[i * 2 + 1] = p.y;
        col.set(hexToRgb(p.color), i * 3);
        rad[i] = p.radius;
      });
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(loc.res, canvas.width, canvas.height);
      gl.uniform1f(loc.time, time);
      gl.uniform3fv(loc.base, hexToRgb(s.baseColor));
      gl.uniform1f(loc.count, n);
      gl.uniform2fv(loc.pos, pos);
      gl.uniform3fv(loc.col, col);
      gl.uniform1fv(loc.rad, rad);
      gl.uniform1f(loc.warp, s.warp);
      gl.uniform1f(loc.scale, s.noiseScale);
      gl.uniform1f(loc.grain, s.grain);
      gl.uniform1f(loc.soft, s.softness);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const playing = () => settings.current.animate && !motion.matches;

    const tick = (now: number) => {
      frame = 0;
      if (playing()) {
        if (last) time += ((now - last) / 1000) * settings.current.speed;
        last = now;
      } else {
        last = 0;
      }
      draw();
      if (playing() && inView && !document.hidden) {
        frame = requestAnimationFrame(tick);
      } else {
        last = 0;
      }
    };

    const start = () => {
      if (!frame && inView && !document.hidden) frame = requestAnimationFrame(tick);
    };
    kick.current = start;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(host.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(host.clientHeight * dpr));
      start();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? true;
      start();
    });
    io.observe(host);
    document.addEventListener("visibilitychange", start);
    motion.addEventListener("change", start);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      kick.current = () => {};
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", start);
      motion.removeEventListener("change", start);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden
      className={className}
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: baseColor,
        ...style,
      }}
    />
  );
}
`;
}
