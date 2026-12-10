"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUp, Copy, Eye, EyeOff, Trash2 } from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import { CHECKER, IconButton } from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";
import { layerToCss } from "./generate";
import type { ShadowLayer } from "./types";

interface LayerListProps {
  layers: readonly ShadowLayer[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onToggle: (id: string) => void;
  /** Moves a layer one step; -1 is towards the top of the stack. */
  onMove: (id: string, delta: -1 | 1) => void;
  onDuplicate: (id: string) => void;
  onRemove: (id: string) => void;
}

/** The layer stack: select a row to edit it, with per-row actions. */
export function LayerList({
  layers,
  selectedId,
  onSelect,
  onToggle,
  onMove,
  onDuplicate,
  onRemove,
}: LayerListProps): React.ReactElement {
  const t = useT().tools.shadows;
  const reduce = useReducedMotion();
  const layoutId = useId();

  if (!layers.length) {
    return <p className="text-xs text-muted-foreground">{t.noLayers}</p>;
  }

  return (
    <ul className="flex flex-col gap-1">
      {layers.map((layer, index) => {
        const active = layer.id === selectedId;
        const name = format(t.layer, { n: index + 1 });
        return (
          <li key={layer.id} className="relative rounded-lg">
            {active ? (
              <motion.span
                layoutId={layoutId}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", bounce: 0.15, duration: 0.3 }
                }
                className="absolute inset-0 rounded-lg bg-muted dark:bg-neutral-800"
              />
            ) : null}
            <div className="relative flex items-center gap-1 pr-1">
              <button
                type="button"
                aria-pressed={active}
                aria-label={format(t.selectLayer, { n: index + 1 })}
                onClick={() => onSelect(layer.id)}
                onKeyDown={(e) => {
                  if (e.key === "Delete" || e.key === "Backspace") {
                    e.preventDefault();
                    onRemove(layer.id);
                  }
                }}
                className={cn(
                  "flex min-w-0 flex-1 items-center gap-2 rounded-lg px-2 py-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                  !layer.visible && "opacity-50",
                )}
              >
                <span
                  className={cn(
                    "relative size-4 shrink-0 overflow-hidden rounded",
                    CHECKER,
                  )}
                >
                  <span
                    className="absolute inset-0"
                    style={{ backgroundColor: layer.color }}
                  />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-xs text-foreground">
                    {name}
                    {layer.inset ? (
                      <span className="ml-1.5 text-muted-foreground">
                        · {t.inset}
                      </span>
                    ) : null}
                    {!layer.visible ? (
                      <span className="ml-1.5 text-muted-foreground">
                        · {t.hidden}
                      </span>
                    ) : null}
                  </span>
                  <span className="truncate font-mono text-xs text-muted-foreground">
                    {layerToCss(layer)}
                  </span>
                </span>
              </button>
              <IconButton
                label={layer.visible ? t.hideLayer : t.showLayer}
                onClick={() => onToggle(layer.id)}
              >
                {layer.visible ? <Eye /> : <EyeOff />}
              </IconButton>
              <IconButton
                label={t.moveUp}
                disabled={index === 0}
                onClick={() => onMove(layer.id, -1)}
              >
                <ArrowUp />
              </IconButton>
              <IconButton
                label={t.moveDown}
                disabled={index === layers.length - 1}
                onClick={() => onMove(layer.id, 1)}
              >
                <ArrowDown />
              </IconButton>
              <IconButton
                label={t.duplicateLayer}
                onClick={() => onDuplicate(layer.id)}
              >
                <Copy />
              </IconButton>
              <IconButton
                label={t.removeLayer}
                onClick={() => onRemove(layer.id)}
              >
                <Trash2 />
              </IconButton>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
