"use client";

/* eslint-disable @next/next/no-img-element -- the demo is about treating a plain img */

import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

interface Photo {
  src: string;
  alt: string;
  /** ~10px-wide LQIP, inlined so it paints with the HTML. */
  blur: string;
  /** Average colour of the image: the first thing on screen. */
  color: string;
  /** Focal point for object-position. */
  focus: string;
  /** Optional scale class that crops past a built-in margin. */
  crop?: string;
}

const PHOTOS: ReadonlyArray<Photo> = [
  {
    src: "/blocks/images/footer/footer1.webp",
    alt: "Two people with laptops sitting back to back on desert rocks",
    blur: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAHCAIAAACOQloVAAAACXBIWXMAAAPoAAAD6AG1e1JrAAABSElEQVR42iXI20rCAACA4b1ASFRg0UVUkESCBJWICeFmDm1tnjWVMsHphofZ8rTptqbuoJuaGwbWszYRvoufH0CbY6QxDDVEuCrAJAcRfbDCgjiz5S9vWAciuADJw1URSLN6sjdJdNVoR8FaEkbLz01xgxoh1NfWU1NEPsYoLUfaKlAcLV+HG3lh/s6rEOxP9pREe+QNYVFasDrFqOn+NDPQspye4zXgc/FDzVZ1zaxODWKooI8etx8s95i3WKDASSVpjssLXJ5ZCHlOqnNg8muoa1NaG7QiSavvMBrc37NBvptcBuWMGavwrKEPlpYpb2gWYKl3zVlnbTANqvCSCDpO7Lu2Ha/rPA7d5lKI0CoIXI1la+qg8jeu6BwJ4BFfNX5fRDyXZ0enxwdux+Hdhb2OubIhN50HzVaMzIXKYSf64Cwh17D36h90qYogGjOHRQAAAABJRU5ErkJggg==",
    color: "#627274",
    focus: "49% 50%",
  },
  {
    src: "/blocks/images/hero5/box3.avif",
    alt: "Portrait of a woman with shoulder-length brown hair",
    blur: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAALCAIAAADJDItPAAAACXBIWXMAAAPoAAAD6AG1e1JrAAABYElEQVR42gFVAar+ADEpIDEoH19VRdjMr5+Odj8vIikgFzkuJDYuJTApIgA3LiRCOC1oVT1gSjRBMCUwJB0yIhY0Jh06NS47MysAODAmU0U1RDIhGxQNNSUYfGROxJ13MyIVNTErTEU7AD42LE48KjcoGysfFHJYQsakgJBxVjMiFSgiG1lQQwBGPDFEMSA1IxWBYkmnh2uxjGyGZlFCMCImHBReVkkAS0AyNSUZIREHh2VIzqJ7qX9fxph1OSsfDgkDTkY6AFRKPCwiFxELBEEtHJ50U6lxUmxTPRcQCRsQCElDOQBNPCtALh0VDwcJBgFiSjSHZkogGA8bDwYsJBpqY1QAQywaQScULhwOKBUIaEcrXkMrHg4EHBAHJRgNTUI0ACETCRoPBhIJAndzZtnGp5uEZzQmGx8QBhkNBR8UCwB5bFpNRTk5LCRAPjl2dnCrr6ZwcWsIBgIGBwMlHBK4aVECzy7YAAAAAABJRU5ErkJggg==",
    color: "#4e3f30",
    focus: "50% 32%",
  },
  {
    src: "/blocks/images/hero5/box4.avif",
    alt: "Postage stamp printed with cherry blossom branches",
    blur: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAIAAAACUFjqAAAACXBIWXMAAAPoAAAD6AG1e1JrAAABQUlEQVR42gE2Acn+AP3+/fTi3+HExejT0fjd3PLS0+LQzvDq5vXv6v39/AD8///snKToWG7YX3HdXnDYWGrhhI/oxcnt2df9/vwA/P//74mX8CxO8Tta6U1m77rA65yp6b7D8unk/fz7AP3///OPnPI2Vup8jOmImNV1id2XpNFYcPCrsf3//wD8///0k5/hboTeoq3HgZPGTGnqoazllKLwmaP9//8A+///6pCb61Br8GV976iw8I6c85Wh74GS6IaT/P//APr//9t9idgqSfA/XfVLZ/ONnOKWodhDXdx4hvz//wD8///zpa7qaXzZWW3clZ3QqK2yXXLsmKTzrbP9//8A/P/+7Kis73aG72h86GJ14WF16MjK8LzB7Jyj/f//AP39/fbr6Pfp5vfs6fjm5fnt6vn59Pfo5/fr6P7//cg/5NJBPzl3AAAAAElFTkSuQmCC",
    color: "#edacb4",
    focus: "50% 50%",
    // The stamp sits on a white sheet with perforations: crop past them.
    crop: "scale-115",
  },
];

/** Tiled fractal noise, desaturated, used at low opacity over the photos. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")";

/** Staggered "network" arrival per image, in ms. */
const ARRIVALS = [380, 700, 1000] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Simulates a cold load every third tick: each image is "unloaded" when a
 * new cycle starts, then arrives after its own delay.
 */
function useLoadCycle(tick: number, reduce: boolean): boolean[] {
  const cycle = Math.floor(tick / 3);
  const [arrived, setArrived] = useState<number[]>([-1, -1, -1]);

  useEffect(() => {
    const timers = ARRIVALS.map((delay, i) =>
      window.setTimeout(() => {
        setArrived((prev) => prev.map((c, j) => (j === i ? cycle : c)));
      }, delay),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [cycle]);

  return arrived.map((c) => reduce || c === cycle);
}

function Pane({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-100 dark:bg-neutral-950">
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const loaded = useLoadCycle(tick, false);
  const [feature, top, bottom] = PHOTOS;

  return (
    <Pane>
      <div className="flex items-start gap-2 rounded-2xl bg-white p-2 smooth-shadow-ring-md dark:bg-neutral-900">
        {/* Stretched to a fixed box, no reserved space, text straight on the photo. */}
        <div className="relative w-44">
          {loaded[0] && (
            <img
              src={feature.src}
              alt={feature.alt}
              className="block h-56 w-44 rounded-2xl"
            />
          )}
          <div className="absolute bottom-3 left-3 text-white">
            <p className="text-[10px] font-medium">Field notes</p>
            <p className="text-sm font-semibold">Off the grid</p>
          </div>
        </div>
        <div className="flex w-40 flex-col gap-2">
          {loaded[1] && (
            <img
              src={top.src}
              alt={top.alt}
              className="block h-20 w-40 rounded-2xl"
            />
          )}
          {loaded[2] && (
            <img
              src={bottom.src}
              alt={bottom.alt}
              className="block h-32 w-40 rounded-2xl"
            />
          )}
        </div>
      </div>
    </Pane>
  );
}

/* ----------------------------------------------------------------- After */

function Tile({
  photo,
  loaded,
  reduce,
  filterId,
  className,
  children,
}: {
  photo: Photo;
  loaded: boolean;
  reduce: boolean;
  /** SVG filter applied to the image layer (duotone). */
  filterId?: string;
  className?: string;
  children?: React.ReactNode;
}): React.ReactElement {
  return (
    // Rounded + overflow-hidden on the wrapper: placeholder, grain, scrim and ring share one clip.
    <div
      className={cn("relative overflow-hidden rounded-lg", className)}
      // Duotone tile: the average colour run through the same indigo map.
      style={{ backgroundColor: filterId ? "#9ca4d1" : photo.color }}
    >
      <div
        className="absolute inset-0"
        style={filterId ? { filter: `url(#${filterId})` } : undefined}
      >
        <img
          src={photo.blur}
          alt=""
          aria-hidden
          className={cn(
            "absolute inset-0 size-full scale-110 object-cover blur-md",
            photo.crop,
          )}
          style={{ objectPosition: photo.focus }}
        />
        <motion.img
          src={photo.src}
          alt={photo.alt}
          decoding="async"
          initial={false}
          animate={{ opacity: loaded ? 1 : 0 }}
          transition={
            loaded && !reduce
              ? { duration: 0.45, ease: EASE_OUT }
              : { duration: 0 }
          }
          className={cn(
            "absolute inset-0 size-full object-cover dark:brightness-90",
            photo.crop,
          )}
          style={{ objectPosition: photo.focus }}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-15 mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-black/10 ring-inset dark:ring-white/10"
      />
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion() ?? false;
  const loaded = useLoadCycle(tick, reduce);
  const duotoneId = `duotone-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [feature, top, bottom] = PHOTOS;

  return (
    <Pane>
      <svg aria-hidden className="absolute size-0">
        <filter id={duotoneId} colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          {/* indigo-950 in the shadows, indigo-200 in the highlights */}
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.118 0.780" />
            <feFuncG type="table" tableValues="0.106 0.824" />
            <feFuncB type="table" tableValues="0.294 0.996" />
          </feComponentTransfer>
        </filter>
      </svg>

      {/* Card radius 16 = image radius 8 + padding 8. */}
      <div className="grid grid-cols-[11rem_10rem] grid-rows-2 gap-2 rounded-2xl bg-white p-2 smooth-shadow-ring-md dark:bg-neutral-900">
        <Tile
          photo={feature}
          loaded={loaded[0]}
          reduce={reduce}
          className="row-span-2 aspect-[4/5]"
        >
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/60 via-black/20 to-transparent"
          />
          <div className="absolute inset-x-3 bottom-3 text-white">
            <p className="text-[10px] font-medium text-white/75">Field notes</p>
            <p className="text-sm font-semibold">Off the grid</p>
          </div>
        </Tile>
        <Tile
          photo={top}
          loaded={loaded[1]}
          reduce={reduce}
          className="size-full"
        />
        <Tile
          photo={bottom}
          loaded={loaded[2]}
          reduce={reduce}
          filterId={duotoneId}
          className="size-full"
        />
      </div>
    </Pane>
  );
}

export const imageTreatmentExample: SkillExample = {
  Before,
  After,
  caption: "An editorial card with three images, reloaded cold on every cycle.",
  rules: [
    "One ratio per slot, cover crop with a focal point, space reserved",
    "Colour, then blurred LQIP, then a 450ms crossfade",
    "Inset hairline ring, faint grain, nested radius 16 = 8 + 8",
    "Bottom scrim under the caption; one brand duotone",
  ],
  controls: ["play"],
};
