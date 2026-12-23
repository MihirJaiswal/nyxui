"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface FlipDotPicture {
  /** Rows of the picture, top to bottom. `#` is lit, anything else is dark. */
  pixels: string[];
  /** Describes the picture to screen readers. */
  label: string;
}

/** Text (use `\n` for a second line) or a hand-drawn picture. */
export type FlipDotFrame = string | FlipDotPicture;

export interface FlipDotDisplayProps {
  /** What the board shows. Pass several frames to rotate through them. */
  frames: FlipDotFrame | FlipDotFrame[];
  /** Discs across the board. Default `56`. */
  columns?: number;
  /** Discs down the board. One line of text needs 7. Default `16`. */
  rows?: number;
  /** Milliseconds each frame stays up. Default `3500`. */
  interval?: number;
  /** Milliseconds between one column flipping and the next. Default `14`. */
  sweep?: number;
  /** Bright side of the disc. Any CSS colour except a `var()`. */
  onColor?: string;
  /** Dark side of the disc. */
  offColor?: string;
  /** Let the pointer flip discs as it passes over. Default `true`. */
  interactive?: boolean;
  className?: string;
}

/** 5×7 glyphs for ASCII 32–90: five columns each, lowest bit at the top. */
const FONT =
  "0000000000" + // space
  "00005F0000" + // !
  "0007000700" + // "
  "147F147F14" + // #
  "242A7F2A12" + // $
  "2313086462" + // %
  "3649562050" + // &
  "0005030000" + // '
  "001C224100" + // (
  "0041221C00" + // )
  "2A1C7F1C2A" + // *
  "08083E0808" + // +
  "0050300000" + // ,
  "0808080808" + // -
  "0060600000" + // .
  "2010080402" + // /
  "3E5149453E" + // 0
  "00427F4000" + // 1
  "4261514946" + // 2
  "2141454B31" + // 3
  "1814127F10" + // 4
  "2745454539" + // 5
  "3C4A494930" + // 6
  "0171090503" + // 7
  "3649494936" + // 8
  "064949291E" + // 9
  "0036360000" + // :
  "0056360000" + // ;
  "0814224100" + // <
  "1414141414" + // =
  "0041221408" + // >
  "0201510906" + // ?
  "324979413E" + // @
  "7E1111117E" + // A
  "7F49494936" + // B
  "3E41414122" + // C
  "7F4141221C" + // D
  "7F49494941" + // E
  "7F09090901" + // F
  "3E4149497A" + // G
  "7F0808087F" + // H
  "00417F4100" + // I
  "2040413F01" + // J
  "7F08142241" + // K
  "7F40404040" + // L
  "7F020C027F" + // M
  "7F0408107F" + // N
  "3E4141413E" + // O
  "7F09090906" + // P
  "3E4151215E" + // Q
  "7F09192946" + // R
  "4649494931" + // S
  "01017F0101" + // T
  "3F4040403F" + // U
  "1F2040201F" + // V
  "3F4038403F" + // W
  "6314081463" + // X
  "0708700807" + // Y
  "6151494543"; // Z

const GLYPH_HEIGHT = 7;
/** Milliseconds one disc takes to turn over. */
const FLIP_MS = 170;
/** Milliseconds a disc stays turned after the pointer has passed. */
const POKE_MS = 650;
/** How far the pointer reaches, in discs. */
const POKE_RADIUS = 1.9;

function glyphColumns(char: string): number[] {
  if (char === " ") return [0, 0, 0];
  const code = char.charCodeAt(0);
  const index = code >= 32 && code <= 90 ? code - 32 : "?".charCodeAt(0) - 32;
  const columns = Array.from({ length: 5 }, (_, i) =>
    parseInt(FONT.slice(index * 10 + i * 2, index * 10 + i * 2 + 2), 16),
  );
  // Digits keep their full width so a clock doesn't jitter as it ticks.
  if (/\d/.test(char)) return columns;
  while (columns.length > 1 && columns[0] === 0) columns.shift();
  while (columns.length > 1 && columns[columns.length - 1] === 0) columns.pop();
  return columns;
}

/** Centres a frame on the board. Anything that doesn't fit is cut off. */
function layoutFrame(
  frame: FlipDotFrame,
  columns: number,
  rows: number,
): Uint8Array {
  const grid = new Uint8Array(columns * rows);
  const set = (x: number, y: number): void => {
    if (x >= 0 && x < columns && y >= 0 && y < rows) grid[y * columns + x] = 1;
  };

  if (typeof frame !== "string") {
    const width = Math.max(0, ...frame.pixels.map((row) => row.length));
    const left = Math.floor((columns - width) / 2);
    const top = Math.floor((rows - frame.pixels.length) / 2);
    frame.pixels.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        if (row[x] === "#") set(left + x, top + y);
      }
    });
    return grid;
  }

  const lines = frame.toUpperCase().split("\n");
  const height = lines.length * (GLYPH_HEIGHT + 1) - 1;
  const top = Math.max(0, Math.floor((rows - height) / 2));
  lines.forEach((line, lineIndex) => {
    const strip = Array.from(line).flatMap((char, i) =>
      i === 0 ? glyphColumns(char) : [0, ...glyphColumns(char)],
    );
    const left = Math.max(0, Math.floor((columns - strip.length) / 2));
    strip.forEach((bits, x) => {
      for (let y = 0; y < GLYPH_HEIGHT; y++) {
        if (bits & (1 << y)) set(left + x, top + lineIndex * 8 + y);
      }
    });
  });
  return grid;
}

const frameLabel = (frame: FlipDotFrame): string =>
  typeof frame === "string" ? frame.replace(/\n/g, " ") : frame.label;

/**
 * An electromechanical sign, like the ones on old buses: every pixel is a
 * disc that physically turns over from its dark side to its bright side.
 */
export function FlipDotDisplay({
  frames,
  columns: columnsProp = 56,
  rows: rowsProp = 16,
  interval = 3500,
  sweep = 14,
  onColor = "#F4E04D",
  offColor = "#24262B",
  interactive = true,
  className,
}: FlipDotDisplayProps): React.JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boardRef = useRef<{
    show: (grid: Uint8Array) => void;
    poke: (x: number, y: number) => void;
  } | null>(null);
  const [index, setIndex] = useState(0);
  const inView = useInView(canvasRef, { amount: 0.2 });
  const reduceMotion = useReducedMotion();

  const columns = Math.max(1, Math.round(columnsProp));
  const rows = Math.max(1, Math.round(rowsProp));
  const list = Array.isArray(frames) ? frames : [frames];
  const count = list.length;
  const frame = list[index % Math.max(1, count)] ?? "";
  // Frames are usually written inline; compare them by content instead.
  const frameKey = JSON.stringify(frame);

  useEffect(() => {
    if (count < 2 || !inView) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % count),
      Math.max(200, interval),
    );
    return () => clearInterval(timer);
  }, [count, inView, interval]);

  // The board itself. It lives outside React: hundreds of discs, one canvas.
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const total = columns * rows;
    /** 0 is dark side up, 1 is bright side up, in between is mid-flip. */
    const turn = new Float32Array(total);
    const target = new Uint8Array(total);
    const next = new Uint8Array(total);
    const switchAt = new Float64Array(total);
    const pokedUntil = new Float64Array(total);
    let frameId = 0;
    let last = 0;
    let cell = 0;

    const draw = (): void => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const radius = cell * 0.44;
      for (let i = 0; i < total; i++) {
        const cx = ((i % columns) + 0.5) * cell;
        const cy = (Math.floor(i / columns) + 0.5) * cell;
        const t = turn[i];
        const face = Math.abs(Math.cos(t * Math.PI));

        // The well the disc sits in, visible while it is edge-on.
        ctx.fillStyle = "rgb(0 0 0 / 0.55)";
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();

        // Discs hinge on the diagonal, as the real ones do.
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          radius,
          Math.max(radius * 0.08, radius * face),
          -Math.PI / 4,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = t > 0.5 ? onColor : offColor;
        ctx.fill();
        if (face < 0.98) {
          ctx.fillStyle = `rgb(0 0 0 / ${(1 - face) * 0.45})`;
          ctx.fill();
        }
      }
    };

    const tick = (now: number): void => {
      const step = last ? Math.min(now - last, 250) / FLIP_MS : 0;
      last = now;
      let busy = false;
      for (let i = 0; i < total; i++) {
        if (target[i] !== next[i]) {
          if (now >= switchAt[i]) target[i] = next[i];
          else busy = true;
        }
        const poked = pokedUntil[i] > now;
        if (poked) busy = true;
        const goal = poked ? 1 - target[i] : target[i];
        if (turn[i] !== goal) {
          turn[i] =
            goal > turn[i]
              ? Math.min(goal, turn[i] + step)
              : Math.max(goal, turn[i] - step);
          busy = true;
        }
      }
      draw();
      frameId = busy ? requestAnimationFrame(tick) : 0;
      if (!busy) last = 0;
    };

    const wake = (): void => {
      if (!frameId) frameId = requestAnimationFrame(tick);
    };

    boardRef.current = {
      show: (grid) => {
        next.set(grid);
        if (reduceMotion) {
          target.set(grid);
          turn.set(grid);
          draw();
          return;
        }
        const now = performance.now();
        for (let i = 0; i < total; i++) {
          switchAt[i] = now + (i % columns) * sweep;
        }
        wake();
      },
      poke: (x, y) => {
        const until = performance.now() + POKE_MS;
        const reach = Math.ceil(POKE_RADIUS);
        for (let dy = -reach; dy <= reach; dy++) {
          for (let dx = -reach; dx <= reach; dx++) {
            const px = Math.floor(x) + dx;
            const py = Math.floor(y) + dy;
            if (px < 0 || px >= columns || py < 0 || py >= rows) continue;
            if (Math.hypot(px + 0.5 - x, py + 0.5 - y) > POKE_RADIUS) continue;
            pokedUntil[py * columns + px] = until;
          }
        }
        wake();
      },
    };

    const resize = (): void => {
      const width = canvas.getBoundingClientRect().width;
      if (!width) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      cell = (width * ratio) / columns;
      canvas.width = Math.round(cell * columns);
      canvas.height = Math.round(cell * rows);
      draw();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      boardRef.current = null;
    };
  }, [columns, offColor, onColor, reduceMotion, rows, sweep]);

  // Declared after the board so a rebuilt board is filled straight away.
  useEffect(() => {
    if (!inView) return;
    boardRef.current?.show(
      layoutFrame(JSON.parse(frameKey) as FlipDotFrame, columns, rows),
    );
  }, [columns, frameKey, inView, offColor, onColor, reduceMotion, rows, sweep]);

  const handlePointerMove = (
    event: React.PointerEvent<HTMLCanvasElement>,
  ): void => {
    if (!interactive || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    boardRef.current?.poke(
      ((event.clientX - rect.left) / rect.width) * columns,
      ((event.clientY - rect.top) / rect.height) * rows,
    );
  };

  return (
    <div
      role="img"
      aria-label={frameLabel(frame)}
      className={cn(
        "w-full max-w-3xl rounded-xl bg-neutral-950 p-3 sm:p-4",
        className,
      )}
    >
      <canvas
        ref={canvasRef}
        onPointerMove={handlePointerMove}
        className="block w-full"
        style={{ aspectRatio: `${columns} / ${rows}` }}
      />
    </div>
  );
}

export default FlipDotDisplay;
