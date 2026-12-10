"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Bookmark, Star, Trash2 } from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import {
  IconButton,
  type StageTone,
  TextField,
  ToolButton,
  ToolSection,
} from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";
import type { ShadowPreset } from "./presets";
import { ShadowTile } from "./shadow-tile";
import type { SavedShadow } from "./types";

const CARD =
  "flex w-full flex-col gap-2 rounded-xl bg-muted/40 p-1.5 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-neutral-800/40 dark:hover:bg-neutral-800";

interface PresetGridProps {
  presets: readonly ShadowPreset[];
  tone: StageTone;
  fill: string;
  onApply: (preset: ShadowPreset) => void;
}

/** Clickable mini cards, each wearing its own shadow for the current tone. */
export function PresetGrid({
  presets,
  tone,
  fill,
  onApply,
}: PresetGridProps): React.ReactElement {
  const t = useT().tools;
  const reduce = useReducedMotion();
  return (
    <ToolSection title={t.shared.presets}>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7">
        {presets.map((preset) => {
          const layers =
            tone === "dark" ? (preset.dark ?? preset.light) : preset.light;
          return (
            <motion.button
              key={preset.id}
              type="button"
              aria-label={format(t.shadows.presetHint, { name: preset.name })}
              onClick={() => onApply(preset)}
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
              className={CARD}
            >
              <ShadowTile layers={layers} tone={tone} fill={fill} />
              <span className="flex items-baseline justify-between gap-2 px-1 pb-0.5">
                <span className="truncate text-xs font-medium text-foreground">
                  {preset.name}
                </span>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">
                  {layers.length}
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>
    </ToolSection>
  );
}

interface SavedListProps {
  saved: readonly SavedShadow[];
  tone: StageTone;
  fill: string;
  onSave: (name: string) => void;
  onApply: (item: SavedShadow) => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (item: SavedShadow) => void;
}

/** Save form plus the saved shadows, favourites first. */
export function SavedList({
  saved,
  tone,
  fill,
  onSave,
  onApply,
  onToggleFavorite,
  onDelete,
}: SavedListProps): React.ReactElement {
  const t = useT().tools;
  const [name, setName] = useState("");
  const sorted = [...saved].sort(
    (a, b) =>
      Number(b.favorite) - Number(a.favorite) || b.createdAt - a.createdAt,
  );

  return (
    <ToolSection title={t.shadows.savedTitle}>
      <form
        className="mb-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          onSave(name.trim() || t.shared.untitled);
          setName("");
        }}
      >
        <TextField
          value={name}
          onChange={setName}
          placeholder={t.shadows.savePlaceholder}
          aria-label={t.shadows.saveName}
          maxLength={60}
          className="sm:max-w-xs"
        />
        <ToolButton type="submit" variant="primary">
          <Bookmark />
          {t.shared.save}
        </ToolButton>
      </form>
      {sorted.length === 0 ? (
        <div className="flex flex-col items-center gap-1 rounded-xl bg-muted/40 px-4 py-8 text-center dark:bg-neutral-800/30">
          <p className="text-sm text-foreground">{t.shared.empty}</p>
          <p className="text-xs text-muted-foreground">{t.shadows.emptyHint}</p>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {sorted.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-1.5 rounded-xl bg-muted/40 p-1.5 dark:bg-neutral-800/40"
            >
              <button
                type="button"
                aria-label={format(t.shadows.applySaved, { name: item.name })}
                onClick={() => onApply(item)}
                className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <ShadowTile
                  layers={tone === "dark" ? item.dark : item.light}
                  tone={tone}
                  fill={fill}
                />
              </button>
              <div className="flex items-center gap-0.5 pl-1">
                <span className="min-w-0 flex-1 truncate text-xs font-medium text-foreground">
                  {item.name}
                </span>
                <IconButton
                  label={format(
                    item.favorite ? t.shadows.unfavorite : t.shadows.favorite,
                    { name: item.name },
                  )}
                  aria-pressed={item.favorite}
                  onClick={() => onToggleFavorite(item.id)}
                >
                  <Star
                    className={cn(item.favorite && "fill-brand text-brand")}
                  />
                </IconButton>
                <IconButton
                  label={format(t.shadows.deleteSaved, { name: item.name })}
                  onClick={() => onDelete(item)}
                >
                  <Trash2 />
                </IconButton>
              </div>
            </li>
          ))}
        </ul>
      )}
    </ToolSection>
  );
}
