"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useT } from "@/components/i18n/I18nProvider";
import { format } from "@/lib/i18n/messages";
import { clamp } from "@/lib/tools/color";
import { cn } from "@/lib/utils";
import type { MeshPoint } from "./model";

interface PointHandlesProps {
  points: readonly MeshPoint[];
  selectedId: string;
  onSelect: (id: string) => void;
  onMove: (id: string, x: number, y: number) => void;
  onRemove: (id: string) => void;
  /** False at the minimum point count: Delete does nothing. */
  canRemove: boolean;
}

/**
 * Draggable, keyboard-movable colour handles over the preview. Arrow keys
 * nudge the focused handle (Shift for bigger steps); Delete removes it.
 */
export function PointHandles({
  points,
  selectedId,
  onSelect,
  onMove,
  onRemove,
  canRemove,
}: PointHandlesProps): React.ReactElement {
  const t = useT().tools.meshGradients;
  const reduce = useReducedMotion();
  const layer = useRef<HTMLDivElement>(null);
  const dragging = useRef<string | null>(null);

  const moveTo = (id: string, clientX: number, clientY: number): void => {
    const rect = layer.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    onMove(
      id,
      clamp((clientX - rect.left) / rect.width, 0, 1),
      clamp((clientY - rect.top) / rect.height, 0, 1),
    );
  };

  const onKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    p: MeshPoint,
  ): void => {
    const step = e.shiftKey ? 0.05 : 0.01;
    let { x, y } = p;
    if (e.key === "ArrowLeft") x -= step;
    else if (e.key === "ArrowRight") x += step;
    else if (e.key === "ArrowUp") y -= step;
    else if (e.key === "ArrowDown") y += step;
    else if (e.key === "Delete" || e.key === "Backspace") {
      if (canRemove) {
        e.preventDefault();
        onRemove(p.id);
      }
      return;
    } else return;
    e.preventDefault();
    onSelect(p.id);
    onMove(p.id, clamp(x, 0, 1), clamp(y, 0, 1));
  };

  return (
    <div ref={layer} className="absolute inset-0">
      {points.map((p, i) => {
        const selected = p.id === selectedId;
        return (
          <motion.button
            key={p.id}
            type="button"
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: selected ? 1.15 : 1, opacity: 1 }}
            transition={
              reduce
                ? { duration: 0 }
                : { type: "spring", bounce: 0.3, duration: 0.35 }
            }
            aria-label={format(t.handle, {
              n: i + 1,
              x: Math.round(p.x * 100),
              y: Math.round(p.y * 100),
            })}
            aria-pressed={selected}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              dragging.current = p.id;
              onSelect(p.id);
            }}
            onPointerMove={(e) => {
              if (dragging.current === p.id) moveTo(p.id, e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              dragging.current = null;
            }}
            onPointerCancel={() => {
              dragging.current = null;
            }}
            onKeyDown={(e) => onKeyDown(e, p)}
            className={cn(
              "absolute -ml-3.5 -mt-3.5 flex size-7 cursor-grab touch-none items-center justify-center rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.35),0_0_12px_rgba(0,0,0,0.35)] outline-none focus-visible:ring-2 focus-visible:ring-brand active:cursor-grabbing",
              selected && "outline-2 outline-offset-2 outline-white/80",
            )}
            style={{
              left: `${p.x * 100}%`,
              top: `${p.y * 100}%`,
              backgroundColor: p.color,
              zIndex: selected ? 2 : 1,
            }}
          >
            <span className="font-mono text-xs font-semibold text-white mix-blend-difference">
              {i + 1}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
