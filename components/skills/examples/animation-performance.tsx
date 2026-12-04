"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { useReducedMotion } from "motion/react";
import { Activity, AudioLines, Orbit } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

type Kind = "wave" | "orbit" | "bars";

const TILES = [
  { kind: "wave", title: "Signal", note: "canvas · rAF", Icon: Activity },
  { kind: "orbit", title: "Orbit", note: "CSS loop", Icon: Orbit },
  { kind: "bars", title: "Levels", note: "canvas · rAF", Icon: AudioLines },
] as const;

/** Inner scroll stops, as a fraction of the scrollable height. */
const STOPS = [0, 0.5, 1, 0.5] as const;
const MOUNT_MARGIN = "300px 0px";
const DT_MAX_MS = 64;
const INK = "99, 102, 241"; // indigo-500, readable on both themes

type Frames = RefObject<number>;

/* ---------------------------------------------------------------- drawing */

interface Clock {
  started: boolean;
  offset: number;
  pausedAt: number;
  t: number;
  levels: number[];
}

function draw(
  ctx: CanvasRenderingContext2D,
  kind: Kind,
  clock: Clock,
  dt: number,
): void {
  const { width: w, height: h } = ctx.canvas;
  ctx.clearRect(0, 0, w, h);
  const t = clock.t;
  if (kind === "wave") {
    for (let line = 0; line < 3; line++) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const y =
          h / 2 +
          Math.sin(x / (w / 5) + t * (1.4 + line * 0.5) + line) *
            h *
            (0.28 - line * 0.07);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${INK}, ${0.9 - line * 0.28})`;
      ctx.lineWidth = Math.max(1.5, h / 50);
      ctx.stroke();
    }
    return;
  }
  // Bars ease toward their targets with frame-rate-independent smoothing.
  const n = clock.levels.length;
  const k = 1 - Math.exp(-10 * (dt / 1000));
  const bw = w / (n * 1.6);
  for (let i = 0; i < n; i++) {
    const target =
      0.25 +
      0.7 * Math.abs(Math.sin(t * 2.1 + i * 0.8) * Math.sin(t * 0.9 + i * 1.7));
    clock.levels[i] += (target - clock.levels[i]) * (dt === 0 ? 1 : k);
    const bh = clock.levels[i] * h * 0.8;
    ctx.fillStyle = `rgba(${INK}, ${0.45 + clock.levels[i] * 0.5})`;
    ctx.fillRect(i * bw * 1.6 + bw * 0.3, (h - bh) / 2, bw, bh);
  }
}

function LoopCanvas({
  kind,
  run,
  frames,
}: {
  kind: Exclude<Kind, "orbit">;
  run: boolean;
  frames: Frames;
}): React.ReactElement {
  const ref = useRef<HTMLCanvasElement>(null);
  const clock = useRef<Clock>({
    started: false,
    offset: 0,
    pausedAt: 0,
    t: 0,
    levels: Array(10).fill(0.4),
  });

  // Size the backing store to the box, DPR capped at 2; redraw the held frame.
  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.round(c.clientWidth * dpr);
      c.height = Math.round(c.clientHeight * dpr);
      draw(ctx, kind, clock.current, 0);
    });
    ro.observe(c);
    return () => ro.disconnect();
  }, [kind]);

  // The pump exists only while `run` is true. On resume the clock is shifted
  // by the paused time, so the scene continues instead of jumping ahead.
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!run || !ctx) return;
    const clk = clock.current;
    const start = performance.now();
    if (!clk.started) {
      clk.started = true;
      clk.offset = start;
    } else {
      clk.offset += start - clk.pausedAt;
    }
    let last = start;
    let raf = requestAnimationFrame(function loop(now) {
      const dt = Math.min(now - last, DT_MAX_MS);
      last = now;
      clk.t = (now - clk.offset) / 1000;
      draw(ctx, kind, clk, dt);
      frames.current += 1;
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      clk.pausedAt = performance.now();
    };
  }, [run, kind, frames]);

  return <canvas ref={ref} aria-hidden className="size-full" />;
}

function OrbitLoop({ run }: { run: boolean }): React.ReactElement {
  // A CSS loop can't see the viewport: the gate drives animation-play-state.
  return (
    <div aria-hidden className="relative grid size-full place-items-center">
      <div className="absolute size-16 rounded-full border border-dashed border-indigo-500/40" />
      <div
        className="absolute size-16 animate-spin"
        style={{
          animationDuration: "2.4s",
          animationPlayState: run ? "running" : "paused",
        }}
      >
        <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-indigo-500" />
      </div>
      <span className="size-3 rounded-full bg-indigo-500/30" />
    </div>
  );
}

/* ------------------------------------------------------------------ shared */

function Tile({
  tile,
  mounted,
  run,
  frames,
  chip,
  tone,
  tileRef,
}: {
  tile: (typeof TILES)[number];
  mounted: boolean;
  run: boolean;
  frames: Frames;
  chip: string;
  tone: Tone;
  tileRef?: RefObject<HTMLDivElement | null>;
}): React.ReactElement {
  const { Icon } = tile;
  return (
    <div
      ref={tileRef}
      className="mx-auto flex h-28 w-full max-w-sm shrink-0 overflow-hidden rounded-xl bg-white smooth-shadow-ring-sm smooth-ring-black/10 dark:bg-neutral-900"
    >
      <div className="w-40 shrink-0 bg-neutral-50 p-3 dark:bg-neutral-950/60">
        {!mounted ? (
          <div className="grid size-full place-items-center rounded-md border border-dashed border-neutral-300 text-[10px] text-neutral-400 dark:border-neutral-700 dark:text-neutral-500">
            not mounted
          </div>
        ) : tile.kind === "orbit" ? (
          <OrbitLoop run={run} />
        ) : (
          <LoopCanvas kind={tile.kind} run={run} frames={frames} />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between p-3">
        <div>
          <p className="flex items-center gap-1.5 text-sm font-medium text-neutral-900 dark:text-neutral-100">
            <Icon className="size-3.5 text-neutral-400" aria-hidden />
            {tile.title}
          </p>
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
            {tile.note}
          </p>
        </div>
        <span
          className={cn(
            "flex w-fit items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium",
            tone === "on" &&
              "bg-indigo-500/10 text-indigo-600 dark:text-indigo-300",
            tone === "off" &&
              "bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400",
            tone === "idle" &&
              "bg-amber-500/10 text-amber-700 dark:text-amber-300",
          )}
        >
          <span
            className={cn(
              "size-1.5 rounded-full",
              tone === "on"
                ? "bg-indigo-500"
                : tone === "idle"
                  ? "bg-amber-500"
                  : "bg-neutral-400",
            )}
          />
          {chip}
        </span>
      </div>
    </div>
  );
}

type Tone = "on" | "off" | "idle";
type Status = Record<Kind, { chip: string; tone: Tone }>;

const ALL_RUNNING: Status = {
  wave: { chip: "running", tone: "on" },
  orbit: { chip: "running", tone: "on" },
  bars: { chip: "running", tone: "on" },
};

const DOT: Record<Tone, string> = {
  on: "bg-indigo-500",
  idle: "bg-amber-500",
  off: "bg-neutral-300 dark:bg-neutral-600",
};

function Hud({
  frames,
  read,
  label,
}: {
  frames: Frames;
  read: () => Status;
  label: string;
}): React.ReactElement {
  const [snap, setSnap] = useState<{ frames: number; status: Status }>({
    frames: 0,
    status: read(),
  });
  useEffect(() => {
    const id = window.setInterval(
      () => setSnap({ frames: frames.current, status: { ...read() } }),
      200,
    );
    return () => window.clearInterval(id);
  }, [frames, read]);
  const active = TILES.filter((t) => snap.status[t.kind].tone === "on").length;
  const pill =
    "rounded-full bg-white/85 font-mono text-neutral-600 backdrop-blur smooth-shadow-ring-xs smooth-ring-black/10 dark:bg-neutral-900/85 dark:text-neutral-300";
  return (
    <>
      <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex justify-end">
        <div
          className={cn(
            "flex items-center gap-3 px-3 py-1.5 text-[11px]",
            pill,
          )}
        >
          <span>
            <span className="font-semibold text-neutral-900 tabular-nums dark:text-neutral-100">
              {active}
            </span>{" "}
            {label}
          </span>
          <span className="h-3 w-px bg-neutral-200 dark:bg-neutral-700" />
          <span className="tabular-nums">
            {snap.frames.toLocaleString("en-US")} frames
          </span>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex justify-center gap-1.5">
        {TILES.map((t) => (
          <span
            key={t.kind}
            className={cn(
              "flex items-center gap-1.5 px-2 py-1 text-[10px]",
              pill,
            )}
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                DOT[snap.status[t.kind].tone],
              )}
            />
            {t.title}
            <span className="text-neutral-400 dark:text-neutral-500">
              {snap.status[t.kind].chip.split(" ")[0]}
            </span>
          </span>
        ))}
      </div>
    </>
  );
}

function usePaneScroll(
  pane: RefObject<HTMLDivElement | null>,
  tick: number,
  reduce: boolean,
): void {
  useEffect(() => {
    const el = pane.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    el.scrollTo({
      top: STOPS[tick % STOPS.length] * max,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [pane, tick, reduce]);
}

function Pane({
  paneRef,
  children,
}: {
  paneRef: RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div
      ref={paneRef}
      className="size-full overflow-y-auto overscroll-contain px-6 pt-16 pb-16 [scrollbar-width:thin]"
    >
      <div className="flex flex-col gap-64">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = !!useReducedMotion();
  const pane = useRef<HTMLDivElement>(null);
  const frames = useRef(0);
  const read = useCallback(
    (): Status =>
      reduce
        ? {
            wave: { chip: "static", tone: "off" },
            orbit: { chip: "static", tone: "off" },
            bars: { chip: "static", tone: "off" },
          }
        : ALL_RUNNING,
    [reduce],
  );
  usePaneScroll(pane, tick, reduce);

  // Every loop starts on mount and never stops, wherever it is.
  return (
    <div className="relative size-full overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      <Hud frames={frames} read={read} label="loops running" />
      <Pane paneRef={pane}>
        {TILES.map((tile) => (
          <Tile
            key={tile.kind}
            tile={tile}
            mounted
            run={!reduce}
            frames={frames}
            chip="running"
            tone="on"
          />
        ))}
      </Pane>
    </div>
  );
}

/* ------------------------------------------------------------------- After */

function usePageVisible(): boolean {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const on = (): void => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);
  return visible;
}

function GatedTile({
  tile,
  root,
  frames,
  statusRef,
  pageVisible,
  reduce,
}: {
  tile: (typeof TILES)[number];
  root: RefObject<HTMLDivElement | null>;
  frames: Frames;
  statusRef: RefObject<Status>;
  pageVisible: boolean;
  reduce: boolean;
}): React.ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);
  const [played, setPlayed] = useState(false);

  // Two observers against the scroll pane: allocate early, play only when seen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mountIO = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setMounted(true);
        mountIO.disconnect();
      },
      { root: root.current, rootMargin: MOUNT_MARGIN },
    );
    const playIO = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting) setPlayed(true);
      },
      { root: root.current, threshold: 0.1 },
    );
    mountIO.observe(el);
    playIO.observe(el);
    return () => {
      mountIO.disconnect();
      playIO.disconnect();
    };
  }, [root]);

  const run = mounted && inView && pageVisible && !reduce;

  const [chip, tone]: [string, Tone] = reduce
    ? ["static · reduced motion", "off"]
    : !mounted
      ? ["waiting", "off"]
      : run
        ? ["running", "on"]
        : inView
          ? ["paused · tab hidden", "off"]
          : played
            ? ["paused · offscreen", "off"]
            : ["mounted at 300px", "idle"];

  useEffect(() => {
    statusRef.current[tile.kind] = { chip, tone };
  }, [statusRef, tile.kind, chip, tone]);

  return (
    <Tile
      tile={tile}
      tileRef={ref}
      mounted={mounted}
      run={run}
      frames={frames}
      chip={chip}
      tone={tone}
    />
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = !!useReducedMotion();
  const pageVisible = usePageVisible();
  const pane = useRef<HTMLDivElement>(null);
  const frames = useRef(0);
  const statusRef = useRef<Status>({
    wave: { chip: "waiting", tone: "off" },
    orbit: { chip: "waiting", tone: "off" },
    bars: { chip: "waiting", tone: "off" },
  });
  const read = useCallback((): Status => statusRef.current, []);
  usePaneScroll(pane, tick, reduce);

  return (
    <div className="relative size-full overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      <Hud frames={frames} read={read} label="active loops" />
      <Pane paneRef={pane}>
        {TILES.map((tile) => (
          <GatedTile
            key={tile.kind}
            tile={tile}
            root={pane}
            frames={frames}
            statusRef={statusRef}
            pageVisible={pageVisible}
            reduce={reduce}
          />
        ))}
      </Pane>
    </div>
  );
}

export const animationPerformanceExample: SkillExample = {
  Before,
  After,
  caption:
    "Three looping tiles in a scrolling pane. Watch the frame counter while they leave.",
  rules: [
    "One gate: in view, tab visible, motion allowed",
    "Mount at 300px out, play at 10% visible",
    "Paused clock is shifted on resume, dt clamped to 64ms",
    "DPR capped at 2; CSS loops paused via play-state",
  ],
  controls: ["play"],
};
