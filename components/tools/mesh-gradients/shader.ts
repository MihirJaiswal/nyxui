/**
 * The mesh gradient shader (WebGL1, no libraries) and a tiny renderer around
 * it. The same GLSL is baked into the exported React component.
 */
import { MAX_POINTS, hexToVec3, type MeshSettings } from "./model";

export const VERTEX_SHADER = `attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

export const FRAGMENT_SHADER = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_base;
uniform float u_count;
uniform vec2 u_pos[${MAX_POINTS}];
uniform vec3 u_col[${MAX_POINTS}];
uniform float u_rad[${MAX_POINTS}];
uniform float u_warp;
uniform float u_scale;
uniform float u_grain;
uniform float u_soft;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 2.0 - 1.0;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  uv.y = 1.0 - uv.y;
  float aspect = u_res.x / u_res.y;
  float t = u_time;
  vec2 q = vec2(uv.x * aspect, uv.y) * u_scale;
  vec2 w = vec2(
    noise(q + vec2(t * 0.31, -t * 0.23)),
    noise(q + vec2(5.2 - t * 0.27, 1.3 + t * 0.35))
  );
  w += 0.5 * vec2(
    noise(q * 2.0 + w + vec2(t * 0.41, 2.1)),
    noise(q * 2.0 - w + vec2(3.7, -t * 0.33))
  );
  vec2 p = uv + w * u_warp * 0.3;
  vec3 col = u_base;
  for (int i = 0; i < ${MAX_POINTS}; i++) {
    if (float(i) >= u_count) break;
    vec2 d = p - u_pos[i];
    d.x *= aspect;
    float r = max(u_rad[i], 0.01);
    float inner = r * (1.0 - u_soft) * 0.6;
    float k = 1.0 - smoothstep(inner, r, length(d));
    col = mix(col, u_col[i], k);
  }
  col += (hash(gl_FragCoord.xy + fract(t * 7.13) * 91.7) - 0.5) * u_grain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

export interface MeshRenderer {
  /** Draws one frame at `time` (seconds, already scaled by speed). */
  draw: (settings: MeshSettings, time: number) => void;
  /** Matches the drawing buffer to the canvas' CSS size. */
  resize: (width: number, height: number) => void;
  /** Frees GL objects and drops the context. */
  dispose: () => void;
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

/**
 * Sets up the shader on `canvas`. Returns null when WebGL (or the shader) is
 * unavailable so the caller can fall back to CSS.
 */
export function createMeshRenderer(
  canvas: HTMLCanvasElement,
): MeshRenderer | null {
  const gl = canvas.getContext("webgl", {
    antialias: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: true,
  });
  if (!gl) return null;
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const loseContext = (): void => {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
  if (!vs || !fs || !program || !buffer) {
    loseContext();
    return null;
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    loseContext();
    return null;
  }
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

  const u = (name: string): WebGLUniformLocation | null =>
    gl.getUniformLocation(program, name);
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

  return {
    draw(s, time) {
      const n = Math.min(s.points.length, MAX_POINTS);
      for (let i = 0; i < n; i++) {
        const p = s.points[i];
        pos[i * 2] = p.x;
        pos[i * 2 + 1] = p.y;
        col.set(hexToVec3(p.color), i * 3);
        rad[i] = p.radius;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(loc.res, canvas.width, canvas.height);
      gl.uniform1f(loc.time, time);
      gl.uniform3fv(loc.base, hexToVec3(s.base));
      gl.uniform1f(loc.count, n);
      gl.uniform2fv(loc.pos, pos);
      gl.uniform3fv(loc.col, col);
      gl.uniform1fv(loc.rad, rad);
      gl.uniform1f(loc.warp, s.warp);
      gl.uniform1f(loc.scale, s.noiseScale);
      gl.uniform1f(loc.grain, s.grain);
      gl.uniform1f(loc.soft, s.softness);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    resize(width, height) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(width * dpr));
      const h = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      loseContext();
    },
  };
}
