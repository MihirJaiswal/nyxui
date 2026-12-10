"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { toast } from "sonner";
import { useT } from "@/components/i18n/I18nProvider";
import { IconButton, ToolButton } from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { clamp, toHex } from "@/lib/tools/color";
import { medianCut } from "./color-math";
import { SwatchButton } from "./swatch";

/** Longest side of the canvas we sample from. */
const MAX_SIDE = 1200;
/** Longest side of the canvas the palette is extracted from. */
const PALETTE_SIDE = 64;
/** Pixels shown across the loupe, and its drawn size. */
const LOUPE_PIXELS = 11;
const LOUPE_SIZE = 110;

interface Cursor {
  x: number;
  y: number;
  hex: string;
}

function scaledCanvas(img: HTMLImageElement, side: number): HTMLCanvasElement {
  // An SVG without width/height has no intrinsic size (0×0): draw it into a
  // square of `side` rather than a 1×1 canvas.
  const w = img.naturalWidth || side;
  const h = img.naturalHeight || side;
  const scale = Math.min(1, side / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(w * scale));
  canvas.height = Math.max(1, Math.round(h * scale));
  canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas;
}

/**
 * Upload an image, sample any pixel (pointer or keyboard, with a loupe) and
 * get a 6-colour median-cut palette. Everything happens on local canvases.
 */
export function ImagePicker({
  onPick,
}: {
  onPick: (hex: string) => void;
}): React.ReactElement {
  const t = useT().tools.colorLab.image;
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loupeRef = useRef<HTMLCanvasElement>(null);
  const sourceRef = useRef<HTMLCanvasElement | null>(null);
  const [version, setVersion] = useState(0);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const hasImage = size !== null;
  const [palette, setPalette] = useState<string[]>([]);
  const [cursor, setCursor] = useState<Cursor | null>(null);
  const pressed = useRef(false);

  const load = (file: File): void => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const source = scaledCanvas(img, MAX_SIDE);
      sourceRef.current = source;
      const small = scaledCanvas(img, PALETTE_SIDE);
      const data = small
        .getContext("2d")
        ?.getImageData(0, 0, small.width, small.height).data;
      setPalette(
        data ? medianCut(data, 6).map((c) => toHex({ ...c, a: 1 })) : [],
      );
      setCursor(null);
      setSize({ w: source.width, h: source.height });
      setVersion((v) => v + 1);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      toast.error(t.failed);
    };
    img.src = url;
  };

  // Paint the source onto the visible canvas once it is mounted.
  useEffect(() => {
    const canvas = canvasRef.current;
    const source = sourceRef.current;
    if (!canvas || !source) return;
    canvas.width = source.width;
    canvas.height = source.height;
    canvas.getContext("2d")?.drawImage(source, 0, 0);
  }, [version, hasImage]);

  // Magnified view around the cursor.
  useEffect(() => {
    const loupe = loupeRef.current;
    const source = sourceRef.current;
    if (!loupe || !source || !cursor) return;
    const ctx = loupe.getContext("2d");
    if (!ctx) return;
    const half = Math.floor(LOUPE_PIXELS / 2);
    const cell = LOUPE_SIZE / LOUPE_PIXELS;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, LOUPE_SIZE, LOUPE_SIZE);
    ctx.drawImage(
      source,
      cursor.x - half,
      cursor.y - half,
      LOUPE_PIXELS,
      LOUPE_PIXELS,
      0,
      0,
      LOUPE_SIZE,
      LOUPE_SIZE,
    );
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffff";
    ctx.strokeRect(half * cell, half * cell, cell, cell);
  }, [cursor]);

  const sample = (x: number, y: number): Cursor | null => {
    const source = sourceRef.current;
    const ctx = source?.getContext("2d");
    if (!source || !ctx) return null;
    const px = clamp(Math.floor(x), 0, source.width - 1);
    const py = clamp(Math.floor(y), 0, source.height - 1);
    const [r, g, b] = ctx.getImageData(px, py, 1, 1).data;
    return { x: px, y: py, hex: toHex({ r, g, b, a: 1 }) };
  };

  const fromPointer = (
    e: React.PointerEvent<HTMLCanvasElement>,
  ): Cursor | null => {
    const source = sourceRef.current;
    if (!source) return null;
    const r = e.currentTarget.getBoundingClientRect();
    return sample(
      ((e.clientX - r.left) / r.width) * source.width,
      ((e.clientY - r.top) / r.height) * source.height,
    );
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>): void => {
    const source = sourceRef.current;
    if (!source) return;
    const at = cursor ?? sample(source.width / 2, source.height / 2);
    if (!at) return;
    const step = e.shiftKey ? 10 : 1;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const move = moves[e.key];
    if (move) {
      e.preventDefault();
      setCursor(sample(at.x + move[0], at.y + move[1]));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onPick(at.hex);
    }
  };

  const remove = (): void => {
    sourceRef.current = null;
    setSize(null);
    setPalette([]);
    setCursor(null);
  };

  return (
    <div className="flex flex-col gap-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) load(file);
          e.target.value = "";
        }}
      />
      <div className="flex items-center gap-2">
        <ToolButton
          className="flex-1"
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus aria-hidden />
          {hasImage ? t.replace : t.choose}
        </ToolButton>
        {hasImage ? (
          <IconButton label={t.remove} onClick={remove}>
            <X />
          </IconButton>
        ) : null}
      </div>

      {hasImage ? (
        <>
          <div className="flex justify-center rounded-lg bg-muted dark:bg-neutral-800/50">
            <div className="relative max-w-full">
              <canvas
                ref={canvasRef}
                tabIndex={0}
                role="button"
                aria-label={t.canvas}
                className="block h-auto max-h-64 w-auto max-w-full cursor-crosshair touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                onPointerDown={(e) => {
                  pressed.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setCursor(fromPointer(e));
                }}
                onPointerMove={(e) => {
                  if (e.pointerType === "mouse" || pressed.current) {
                    setCursor(fromPointer(e));
                  }
                }}
                onPointerUp={(e) => {
                  if (!pressed.current) return;
                  pressed.current = false;
                  const at = fromPointer(e);
                  if (at) onPick(at.hex);
                  if (e.pointerType !== "mouse") setCursor(null);
                }}
                onPointerCancel={() => {
                  pressed.current = false;
                  setCursor(null);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") setCursor(null);
                }}
                onKeyDown={onKeyDown}
                onBlur={() => setCursor(null)}
              />
              {cursor && size ? (
                <div
                  aria-hidden
                  className="pointer-events-none absolute z-10 flex -translate-x-1/2 -translate-y-full flex-col items-center gap-1 pb-3"
                  style={{
                    left: `${((cursor.x + 0.5) / size.w) * 100}%`,
                    top: `${((cursor.y + 0.5) / size.h) * 100}%`,
                  }}
                >
                  <canvas
                    ref={loupeRef}
                    width={LOUPE_SIZE}
                    height={LOUPE_SIZE}
                    className="size-20 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.45)]"
                  />
                  <span className="rounded bg-neutral-950/80 px-1.5 py-0.5 font-mono text-[10px] text-white">
                    {cursor.hex}
                  </span>
                </div>
              ) : null}
            </div>
          </div>
          <p className="text-[11px] text-muted-foreground">{t.hint}</p>
          {palette.length ? (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-muted-foreground">
                {t.extracted}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {palette.map((hex, i) => (
                  <SwatchButton
                    key={`${hex}-${i}`}
                    color={hex}
                    label={format(t.use, { color: hex })}
                    onClick={() => onPick(hex)}
                    className="size-8"
                  />
                ))}
              </div>
            </div>
          ) : null}
        </>
      ) : (
        <p className="text-[11px] text-muted-foreground">{t.privacy}</p>
      )}
    </div>
  );
}
