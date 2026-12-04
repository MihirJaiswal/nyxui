"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { X } from "lucide-react";
import type { ExamplePaneProps, SkillExample } from "./types";

/** CSS gradient "photos": no external images. */
const PHOTOS = [
  {
    title: "Dune at dusk",
    bg: "radial-gradient(circle at 70% 30%, #fde68a 0 9%, transparent 10%), linear-gradient(170deg, #fb923c, #db2777 55%, #4c1d95)",
  },
  {
    title: "Glacier",
    bg: "radial-gradient(ellipse at 30% 110%, #e0f2fe 0 35%, transparent 36%), linear-gradient(180deg, #38bdf8, #6366f1)",
  },
  {
    title: "Harbor lights",
    bg: "radial-gradient(circle at 25% 40%, #fef08a 0 4%, transparent 5%), radial-gradient(circle at 60% 55%, #fda4af 0 3%, transparent 4%), linear-gradient(180deg, #1e1b4b, #0f766e)",
  },
  {
    title: "Moss",
    bg: "radial-gradient(circle at 80% 80%, #bef264 0 18%, transparent 19%), linear-gradient(135deg, #14532d, #65a30d)",
  },
  {
    title: "Night market",
    bg: "radial-gradient(circle at 50% 20%, #f0abfc 0 12%, transparent 13%), linear-gradient(200deg, #7c3aed, #0f172a 70%)",
  },
  {
    title: "Orchard",
    bg: "radial-gradient(circle at 35% 35%, #fecaca 0 10%, transparent 11%), linear-gradient(160deg, #fef3c7, #f97316 60%, #9a3412)",
  },
] as const;

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;
const EXPO_IN_OUT = [0.87, 0, 0.13, 1] as const;
const OPEN_S = 0.62;
const CLOSE_S = 0.42;

/** Open on ticks 1–2 of every 3; each cycle moves on to the next photo. */
function wanted(tick: number): number | null {
  return tick % 3 === 0 ? null : Math.floor(tick / 3) % PHOTOS.length;
}

function Grid({
  thumbRefs,
  hidden,
}: {
  thumbRefs?: RefObject<Array<HTMLDivElement | null>>;
  hidden?: number | null;
}): React.ReactElement {
  return (
    <div className="grid w-full max-w-sm grid-cols-3 gap-2">
      {PHOTOS.map((p, i) => (
        <div
          key={p.title}
          ref={(el) => {
            if (thumbRefs) thumbRefs.current[i] = el;
          }}
          role="img"
          aria-label={p.title}
          style={{
            background: p.bg,
            visibility: hidden === i ? "hidden" : "visible",
          }}
          className="aspect-[4/3] rounded-lg smooth-shadow-ring-xs smooth-ring-black/10"
        />
      ))}
    </div>
  );
}

function Shell({
  paneRef,
  children,
}: {
  paneRef?: RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div
      ref={paneRef}
      className="relative flex size-full items-center justify-center overflow-hidden bg-neutral-50 px-8 dark:bg-neutral-950"
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const open = wanted(tick);
  // Pops in centred, no relation to the thumbnail, on a flat black slab.
  return (
    <Shell>
      <Grid />
      {open !== null && (
        <div className="absolute inset-0 grid place-items-center bg-black">
          <div
            style={{ background: PHOTOS[open].bg }}
            className="aspect-[4/3] w-72"
          />
        </div>
      )}
    </Shell>
  );
}

/* ------------------------------------------------------------------- After */

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Thumbnail rect in the pane's own (unscaled) coordinates; the gallery may scale the pane. */
function measureIn(el: HTMLElement, pane: HTMLElement): Box {
  const p = pane.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  const k = p.width / pane.offsetWidth || 1;
  return {
    x: (r.left - p.left) / k,
    y: (r.top - p.top) / k,
    w: r.width / k,
    h: r.height / k,
  };
}

/** The viewer's untransformed layout box (offsets ignore transforms). */
function layoutBox(el: HTMLElement): Box {
  return {
    x: el.offsetLeft,
    y: el.offsetTop,
    w: el.offsetWidth,
    h: el.offsetHeight,
  };
}

function Viewer({
  index,
  closing,
  onClose,
  onClosed,
  pane,
  thumbs,
}: {
  index: number;
  closing: boolean;
  onClose: () => void;
  onClosed: () => void;
  pane: RefObject<HTMLDivElement | null>;
  thumbs: RefObject<Array<HTMLDivElement | null>>;
}): React.ReactElement {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scaleX = useMotionValue(1);
  const scaleY = useMotionValue(1);
  const fade = useMotionValue(reduce ? 0 : 1);
  const scrim = useMotionValue(0);
  const chrome = useMotionValue(0);

  // First → Last → Invert → Play. Runs before paint, so the viewer never flashes centred.
  const flipTo = (
    toThumb: boolean,
    duration: number,
    ease: readonly number[],
    done?: () => void,
  ): (() => void) => {
    const el = ref.current;
    const thumb = thumbs.current[index];
    if (!el || !thumb || !pane.current) return () => {};
    const first = measureIn(thumb, pane.current); // re-measured on close too
    const last = layoutBox(el);
    const inv = {
      x: first.x - last.x,
      y: first.y - last.y,
      sx: first.w / last.w,
      sy: first.h / last.h,
    };
    const from = toThumb ? { x: 0, y: 0, sx: 1, sy: 1 } : inv;
    const to = toThumb ? inv : { x: 0, y: 0, sx: 1, sy: 1 };
    const opts = {
      duration,
      ease: [...ease] as [number, number, number, number],
    };
    const anims = [
      animate(x, [from.x, to.x], opts),
      animate(y, [from.y, to.y], opts),
      animate(scaleX, [from.sx, to.sx], opts),
      animate(scaleY, [from.sy, to.sy], { ...opts, onComplete: done }),
    ];
    return () => anims.forEach((a) => a.stop());
  };

  useLayoutEffect(() => {
    const s = animate(scrim, 1, { duration: 0.45, ease: "easeOut" });
    const c = animate(chrome, 1, { duration: 0.3, delay: reduce ? 0 : 0.3 });
    if (reduce) {
      const f = animate(fade, 1, { duration: 0.18 });
      return () => [s, c, f].forEach((a) => a.stop());
    }
    const stop = flipTo(false, OPEN_S, EXPO_OUT);
    return () => {
      stop();
      s.stop();
      c.stop();
    };
    // Open once per mount; `index` is fixed for a viewer's lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!closing) return;
    // Close ~35% faster than open; chrome goes first.
    const c = animate(chrome, 0, { duration: 0.12 });
    const s = animate(scrim, 0, { duration: CLOSE_S, ease: "easeIn" });
    if (reduce) {
      const f = animate(fade, 0, { duration: 0.15, onComplete: onClosed });
      return () => [c, s, f].forEach((a) => a.stop());
    }
    const stop = flipTo(true, CLOSE_S, EXPO_IN_OUT, onClosed);
    return () => {
      stop();
      c.stop();
      s.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closing]);

  const photo = PHOTOS[index];
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="absolute inset-0"
    >
      <motion.div
        style={{ opacity: scrim }}
        className="absolute inset-0 bg-neutral-50/70 backdrop-blur-md dark:bg-neutral-950/70"
      />
      <motion.div
        style={{ opacity: chrome }}
        className="absolute inset-x-0 top-4 flex items-center justify-between px-5 text-[11px] text-neutral-500 tabular-nums dark:text-neutral-400"
      >
        {/* No live region: the photo only changes on autoplay, which shouldn't be narrated. */}
        <span>
          {index + 1} / {PHOTOS.length}
        </span>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="grid size-6 place-items-center rounded-full bg-white text-neutral-600 smooth-shadow-ring-xs smooth-ring-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:bg-neutral-900 dark:text-neutral-300"
        >
          <X className="size-3" aria-hidden />
        </button>
      </motion.div>
      <motion.div
        ref={ref}
        style={{
          x,
          y,
          scaleX,
          scaleY,
          opacity: fade,
          transformOrigin: "0 0",
          background: photo.bg,
        }}
        className="absolute inset-x-0 top-14 mx-auto aspect-[4/3] w-72 rounded-xl smooth-shadow-ring-xl smooth-ring-black/10"
      />
      <motion.p
        style={{ opacity: chrome }}
        className="absolute inset-x-0 top-72 text-center text-xs font-medium text-neutral-800 dark:text-neutral-200"
      >
        {photo.title}
        <span className="ml-2 font-normal text-neutral-400 dark:text-neutral-500">
          4:3 · shot on film
        </span>
      </motion.p>
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const pane = useRef<HTMLDivElement>(null);
  const thumbs = useRef<Array<HTMLDivElement | null>>([]);
  // Closing by hand dismisses the current cycle; the next cycle opens as usual.
  const cycle = Math.floor(tick / 3);
  const [dismissed, setDismissed] = useState<number | null>(null);
  const want = dismissed === cycle ? null : wanted(tick);
  // `shown` lags `want` on close so the viewer can fly home before unmounting.
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    if (want !== null) setShown(want);
  }, [want]);

  const closing = shown !== null && want !== shown;

  return (
    <Shell paneRef={pane}>
      <Grid thumbRefs={thumbs} hidden={shown} />
      {shown !== null && (
        <Viewer
          key={shown}
          index={shown}
          closing={closing}
          onClose={() => setDismissed(cycle)}
          onClosed={() => setShown(null)}
          pane={pane}
          thumbs={thumbs}
        />
      )}
    </Shell>
  );
}

export const lightboxAndDialogsExample: SkillExample = {
  Before,
  After,
  caption:
    "A photo grid. Each cycle one thumbnail opens in a viewer and flies home.",
  rules: [
    "FLIP from the thumbnail's measured rect, transform only",
    "Open 0.62s expo out, close 0.42s expo in-out",
    "Blurred scrim; caption and counter fade after the flight",
    "Thumbnail re-measured on close; reduced motion crossfades",
  ],
  controls: ["play"],
};
