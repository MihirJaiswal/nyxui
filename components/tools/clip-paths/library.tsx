"use client";

import { useId } from "react";
import { Trash2 } from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import { IconButton, Segmented, ToolSection } from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";
import { pathData, polygonCss, type Shape } from "./geometry";
import { LIBRARY } from "./shapes";

export interface SavedShape {
  id: string;
  name: string;
  shape: Shape;
}

export const LIBRARY_FILTERS = ["all", "polygons", "curves", "saved"] as const;
export type LibraryFilter = (typeof LIBRARY_FILTERS)[number];

/** A shape rendered through its own clip-path. */
function ShapeThumb({
  shape,
  active,
}: {
  shape: Shape;
  active: boolean;
}): React.ReactElement {
  const id = `nyx-cp-thumb-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <span className="relative block aspect-square w-full">
      {shape.kind === "path" ? (
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          focusable="false"
          className="absolute"
        >
          <clipPath id={id} clipPathUnits="objectBoundingBox">
            <path d={pathData(shape, 1, 1, 4)} />
          </clipPath>
        </svg>
      ) : null}
      <span
        className={cn(
          "absolute inset-0 transition-colors",
          active
            ? "bg-brand"
            : "bg-neutral-400 group-hover:bg-neutral-500 dark:bg-neutral-600 dark:group-hover:bg-neutral-400",
        )}
        style={{
          clipPath:
            shape.kind === "polygon" ? polygonCss(shape.points) : `url(#${id})`,
        }}
      />
    </span>
  );
}

interface TileProps {
  name: string;
  shape: Shape;
  active: boolean;
  onPick: () => void;
  onDelete?: () => void;
}

function Tile({
  name,
  shape,
  active,
  onPick,
  onDelete,
}: TileProps): React.ReactElement {
  const t = useT().tools.clipPaths.library;
  return (
    <li className="relative">
      <button
        type="button"
        onClick={onPick}
        aria-pressed={active}
        aria-label={format(t.use, { name })}
        className={cn(
          "group flex w-full flex-col items-center gap-2 rounded-xl p-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
          active
            ? "bg-muted dark:bg-neutral-800"
            : "hover:bg-muted/60 dark:hover:bg-neutral-800/60",
        )}
      >
        <span className="block w-full px-1">
          <ShapeThumb shape={shape} active={active} />
        </span>
        <span
          className={cn(
            "w-full truncate text-center text-xs",
            active ? "text-foreground" : "text-muted-foreground",
          )}
        >
          {name}
        </span>
      </button>
      {onDelete ? (
        <IconButton
          label={format(t.deleteSaved, { name })}
          onClick={onDelete}
          className="absolute right-1 top-1 bg-background/80 backdrop-blur dark:bg-neutral-900/80"
        >
          <Trash2 />
        </IconButton>
      ) : null}
    </li>
  );
}

interface ShapeLibraryProps {
  filter: LibraryFilter;
  onFilterChange: (filter: LibraryFilter) => void;
  /** Key of the shape last picked: a library id or `saved:<id>`. */
  activeKey: string | null;
  saved: readonly SavedShape[];
  onPick: (key: string, name: string, shape: Shape) => void;
  onDelete: (id: string) => void;
}

/** Grid of library and saved shapes with category tabs. */
export function ShapeLibrary({
  filter,
  onFilterChange,
  activeKey,
  saved,
  onPick,
  onDelete,
}: ShapeLibraryProps): React.ReactElement {
  const t = useT().tools.clipPaths.library;
  const builtIn = LIBRARY.filter(
    (s) =>
      filter === "all" ||
      (filter === "polygons" && s.category === "polygon") ||
      (filter === "curves" && s.category === "curve"),
  );
  const showBuiltIn = filter !== "saved";
  const showSaved = filter === "all" || filter === "saved";

  return (
    <ToolSection title={t.title}>
      <Segmented
        label={t.filter}
        value={filter}
        onChange={onFilterChange}
        className="mb-4 sm:w-auto sm:max-w-md"
        options={LIBRARY_FILTERS.map((f) => ({
          value: f,
          label: t.filters[f],
        }))}
      />
      <ul className="grid grid-cols-3 gap-1 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10">
        {showBuiltIn
          ? builtIn.map((s) => (
              <Tile
                key={s.id}
                name={s.name}
                shape={s.shape}
                active={activeKey === s.id}
                onPick={() => onPick(s.id, s.name, s.shape)}
              />
            ))
          : null}
        {showSaved
          ? saved.map((s) => (
              <Tile
                key={`saved-${s.id}`}
                name={s.name}
                shape={s.shape}
                active={activeKey === `saved:${s.id}`}
                onPick={() => onPick(`saved:${s.id}`, s.name, s.shape)}
                onDelete={() => onDelete(s.id)}
              />
            ))
          : null}
      </ul>
      {filter === "saved" && saved.length === 0 ? (
        <p className="py-8 text-center text-xs text-muted-foreground">
          {t.savedEmpty}
        </p>
      ) : null}
    </ToolSection>
  );
}
