"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/* Tuning runs 87.5 to 108.0 MHz in 0.1 steps, stored as integer tenths. */
const MIN = 875;
const MAX = 1080;
const STATIONS = [984, 1021, 913, 1057, 958, 1003] as const;
const IDLE_TICKS = 3;
const AMBER = "#ffb45e";
const GHOST = "rgba(255,170,90,0.08)";

const clamp = (v: number): number =>
  Math.min(MAX, Math.max(MIN, Math.round(v)));
const angleFor = (v: number): number => -135 + (270 * (v - MIN)) / (MAX - MIN);
const fmt = (v: number): string => (v / 10).toFixed(1);

interface Radio {
  value: number;
  power: boolean;
  stereo: boolean;
  scan: boolean;
  strength: number;
  tune: (v: number) => void;
  togglePower: () => void;
  toggleStereo: () => void;
  toggleScan: () => void;
}

/** Scan mode steps through stations on every tick, pausing for 3 ticks after any touch. */
function useRadio(tick: number, reduce: boolean): Radio {
  const [manual, setManual] = useState<number>(STATIONS[0]);
  const [touchedAt, setTouchedAt] = useState<number | null>(null);
  const [power, setPower] = useState(true);
  const [stereo, setStereo] = useState(true);
  const [scan, setScan] = useState(true);

  const idle = touchedAt === null || tick - touchedAt >= IDLE_TICKS;
  const auto = scan && power && idle && !reduce;
  const value = auto ? STATIONS[tick % STATIONS.length] : manual;
  const nearest = Math.min(...STATIONS.map((s) => Math.abs(s - value)));
  const strength = Math.max(0.12, 1 - nearest / 14);

  const touch = (v: number): void => {
    setManual(clamp(v));
    setTouchedAt(tick);
  };

  return {
    value,
    power,
    stereo,
    scan,
    strength,
    tune: touch,
    togglePower: () => setPower((p) => !p),
    toggleStereo: () => setStereo((s) => !s),
    toggleScan: () => {
      touch(value);
      setScan((s) => !s);
    },
  };
}

/* ------------------------------------------------------------- Materials */

const BRUSHED = [
  "linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0) 32%, rgba(0,0,0,0.07))",
  "linear-gradient(112deg, rgba(255,255,255,0) 28%, rgba(255,255,255,0.38) 44%, rgba(255,255,255,0) 58%)",
  "repeating-linear-gradient(0deg, rgba(255,255,255,0.2) 0 1px, rgba(0,0,0,0.04) 1px 2px, rgba(255,255,255,0) 2px 3px)",
  "linear-gradient(180deg, #e6e8eb, #c6c9ce)",
].join(",");

const ENGRAVED: React.CSSProperties = {
  color: "#64676c",
  textShadow: "0 1px 0 rgba(255,255,255,0.8)",
};

const SPUN_CAP = [
  "repeating-radial-gradient(circle, rgba(255,255,255,0.09) 0 1px, rgba(0,0,0,0.05) 1px 2px)",
  "conic-gradient(from 0deg, #d6d9dd, #f8f9fa 8%, #b4b8bd 22%, #eef0f2 38%, #a6aab0 52%, #f5f6f7 68%, #bfc3c8 84%, #d6d9dd)",
].join(",");

const KEY_UP =
  "inset 0 1px 0 rgba(255,255,255,1), inset 0 -2px 0 rgba(0,0,0,0.12), 0 1px 0 rgba(0,0,0,0.22), 0 3px 5px -1px rgba(0,0,0,0.32), 0 0 0 1px rgba(0,0,0,0.12)";
const KEY_LATCHED =
  "inset 0 1px 0 rgba(255,255,255,0.85), inset 0 -1px 0 rgba(0,0,0,0.12), 0 1px 0 rgba(0,0,0,0.22), 0 2px 3px -1px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,0,0,0.13)";
const KEY_DOWN =
  "inset 0 1px 0 rgba(255,255,255,0.6), inset 0 -1px 0 rgba(0,0,0,0.1), 0 0 0 rgba(0,0,0,0.22), 0 1px 1px -1px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,0,0,0.15)";

const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500";

function Screw({ className }: { className: string }): React.ReactElement {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute flex size-2.5 items-center justify-center rounded-full",
        className,
      )}
      style={{
        background: "radial-gradient(circle at 35% 30%, #fbfcfd, #a3a7ad 70%)",
        boxShadow:
          "inset 0 -1px 1px rgba(0,0,0,0.3), 0 1px 0 rgba(255,255,255,0.9), 0 0 0 1px rgba(0,0,0,0.18)",
      }}
    >
      <span className="h-px w-2 rotate-45 bg-neutral-600/70" />
    </span>
  );
}

function Led({
  on,
  pulse = false,
}: {
  on: boolean;
  pulse?: boolean;
}): React.ReactElement {
  return (
    <span
      aria-hidden
      className={cn(
        "size-1.5 rounded-full transition-[background,box-shadow] duration-200",
        on && pulse && "motion-safe:animate-pulse",
      )}
      style={
        on
          ? {
              background:
                "radial-gradient(circle at 40% 35%, #fff1dc, #ff8a24 70%)",
              boxShadow: "0 0 6px 1px rgba(255,138,36,0.75)",
            }
          : {
              background: "#6b3a1c",
              boxShadow:
                "inset 0 1px 1px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.7)",
            }
      }
    />
  );
}

/* ------------------------------------------------------------------- LCD */

const SEGMENTS = [
  "abcdef",
  "bc",
  "abdeg",
  "abcdg",
  "bcfg",
  "acdfg",
  "acdefg",
  "abc",
  "abcdefg",
  "abcdfg",
];

function segPaths(t = 4, w = 20, h = 36, g = 1): Record<string, string> {
  const l = t / 2;
  const r = w - t / 2;
  const top = t / 2;
  const mid = h / 2;
  const bot = h - t / 2;
  const hs = (x1: number, x2: number, y: number): string =>
    `${x1},${y} ${x1 + l},${y - l} ${x2 - l},${y - l} ${x2},${y} ${x2 - l},${y + l} ${x1 + l},${y + l}`;
  const vs = (x: number, y1: number, y2: number): string =>
    `${x},${y1} ${x + l},${y1 + l} ${x + l},${y2 - l} ${x},${y2} ${x - l},${y2 - l} ${x - l},${y1 + l}`;
  return {
    a: hs(l + g, r - g, top),
    g: hs(l + g, r - g, mid),
    d: hs(l + g, r - g, bot),
    f: vs(l, top + g, mid - g),
    b: vs(r, top + g, mid - g),
    e: vs(l, mid + g, bot - g),
    c: vs(r, mid + g, bot - g),
  };
}
const PATHS = segPaths();

function Digit({
  d,
  x,
  on,
}: {
  d: number | null;
  x: number;
  on: boolean;
}): React.ReactElement {
  const lit = d === null || !on ? "" : SEGMENTS[d];
  return (
    <g transform={`translate(${x} 0) skewX(-6)`}>
      {Object.entries(PATHS).map(([k, pts]) => (
        <polygon key={k} points={pts} fill={lit.includes(k) ? AMBER : GHOST} />
      ))}
    </g>
  );
}

function Lcd({ r }: { r: Radio }): React.ReactElement {
  const on = r.power;
  const n = r.value;
  const digits = [
    n >= 1000 ? 1 : null,
    Math.floor(n / 100) % 10,
    Math.floor(n / 10) % 10,
    n % 10,
  ];
  const bars = Math.round(r.strength * 14);
  const word = (lit: boolean): React.CSSProperties =>
    lit && on
      ? { color: AMBER, textShadow: "0 0 6px rgba(255,140,40,0.7)" }
      : { color: GHOST };
  return (
    <div
      className="rounded-[10px] p-[5px]"
      style={{
        background: "linear-gradient(180deg, #2b2c2f, #18191b)",
        boxShadow:
          "inset 0 1px 1px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.85), 0 -1px 0 rgba(0,0,0,0.15)",
      }}
    >
      <div
        className="relative h-[78px] overflow-hidden rounded-md px-3 py-2"
        style={{
          background: on
            ? "radial-gradient(120% 90% at 50% 0%, #2c1a0b, #0d0a07 72%)"
            : "radial-gradient(120% 90% at 50% 0%, #141210, #0a0908 72%)",
          boxShadow: "inset 0 2px 6px rgba(0,0,0,0.8)",
          transition: "background 300ms",
        }}
      >
        <div className="flex justify-between font-mono text-[8px] font-semibold tracking-[0.2em]">
          <span className="flex gap-2.5">
            <span style={word(true)}>FM</span>
            <span style={word(r.stereo && r.strength > 0.6)}>ST</span>
            <span style={word(r.scan)}>SCAN</span>
          </span>
          <span style={word(true)}>MHZ</span>
        </div>
        <div className="mt-1.5 flex items-end justify-between">
          <div aria-hidden className="flex h-7 items-end gap-[2px]">
            {Array.from({ length: 14 }, (_, i) => (
              <span
                key={i}
                className="w-[2px] rounded-[1px]"
                style={{
                  height: 6 + i * 1.5,
                  background: on && i < bars ? AMBER : GHOST,
                  boxShadow:
                    on && i < bars ? "0 0 3px rgba(255,140,40,0.6)" : "none",
                }}
              />
            ))}
          </div>
          <svg
            viewBox="-4 -2 112 40"
            className="h-10"
            role="img"
            aria-label={on ? `${fmt(n)} megahertz` : "Display off"}
            style={{
              filter: on ? "drop-shadow(0 0 4px rgba(255,140,40,0.6))" : "none",
            }}
          >
            {digits.map((d, i) => (
              <Digit key={i} d={d} x={i < 3 ? i * 26 : 84} on={on} />
            ))}
            <circle cx={78} cy={33} r={2.4} fill={on ? AMBER : GHOST} />
          </svg>
        </div>
        {/* Scanlines, then the glass reflection with its hard diagonal edge. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.22)_0_1px,transparent_1px_3px)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(158deg,rgba(255,255,255,0.13),rgba(255,255,255,0.03)_40%,transparent_41%)]"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- Controls */

function Key({
  label,
  on,
  pulse,
  onPress,
}: {
  label: string;
  on: boolean;
  pulse?: boolean;
  onPress: () => void;
}): React.ReactElement {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <Led on={on} pulse={pulse} />
      <span
        className="rounded-[9px] p-[3px]"
        style={{
          boxShadow:
            "inset 0 1px 2px rgba(0,0,0,0.3), 0 1px 0 rgba(255,255,255,0.8)",
        }}
      >
        <motion.button
          type="button"
          aria-pressed={on}
          aria-label={label}
          onClick={onPress}
          className={cn("block h-7 w-12 rounded-[7px]", FOCUS)}
          style={{ background: "linear-gradient(180deg, #fbfbfa, #e0e0dc)" }}
          initial={false}
          animate={{ y: on ? 1 : 0, boxShadow: on ? KEY_LATCHED : KEY_UP }}
          whileTap={{ y: 2, boxShadow: KEY_DOWN }}
          transition={{ type: "spring", stiffness: 700, damping: 30 }}
        />
      </span>
      <span
        className="text-[8px] font-semibold tracking-[0.18em]"
        style={ENGRAVED}
      >
        {label.toUpperCase()}
      </span>
    </div>
  );
}

function Toggle({
  on,
  onToggle,
  reduce,
}: {
  on: boolean;
  onToggle: () => void;
  reduce: boolean;
}): React.ReactElement {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <Led on={on} />
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Power"
        onClick={onToggle}
        className={cn("relative h-[30px] w-[54px] rounded-md p-[5px]", FOCUS)}
        style={{
          background: "linear-gradient(180deg, #1d1e20, #333539)",
          boxShadow:
            "inset 0 2px 3px rgba(0,0,0,0.7), 0 1px 0 rgba(255,255,255,0.85)",
        }}
      >
        <motion.span
          aria-hidden
          className="block h-5 w-6 rounded-[4px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.5), rgba(0,0,0,0.15)), repeating-linear-gradient(90deg, #f1f2f3 0 1.5px, #9da1a6 1.5px 3px)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 2px rgba(0,0,0,0.6)",
          }}
          initial={false}
          animate={{ x: on ? 20 : 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", stiffness: 650, damping: 28 }
          }
        />
      </button>
      <span
        className="text-[8px] font-semibold tracking-[0.18em]"
        style={ENGRAVED}
      >
        POWER
      </span>
    </div>
  );
}

const TICKS = 28;

function Knob({
  r,
  reduce,
}: {
  r: Radio;
  reduce: boolean;
}): React.ReactElement {
  const target = angleFor(r.value);
  const rotate = useSpring(target, { stiffness: 240, damping: 22, mass: 0.8 });
  const drag = useRef<{ y: number; x: number; v: number } | null>(null);

  useEffect(() => {
    if (reduce) rotate.jump(target);
    else rotate.set(target);
  }, [target, reduce, rotate]);

  const onKeyDown = (e: React.KeyboardEvent): void => {
    const step: Record<string, number> = {
      ArrowUp: 1,
      ArrowRight: 1,
      ArrowDown: -1,
      ArrowLeft: -1,
      PageUp: 10,
      PageDown: -10,
    };
    if (e.key in step) r.tune(r.value + step[e.key]);
    else if (e.key === "Home") r.tune(MIN);
    else if (e.key === "End") r.tune(MAX);
    else return;
    e.preventDefault();
  };

  return (
    <div className="relative flex size-[146px] items-center justify-center">
      {/* Engraved scale: dark stroke with a light stroke 0.7px below it. */}
      <svg aria-hidden viewBox="0 0 146 146" className="absolute inset-0">
        {Array.from({ length: TICKS + 1 }, (_, i) => {
          const a = ((-135 + (270 * i) / TICKS) * Math.PI) / 180;
          const r1 = i % 4 === 0 ? 63 : 65;
          const p = [
            73 + 69 * Math.sin(a),
            73 - 69 * Math.cos(a),
            73 + r1 * Math.sin(a),
            73 - r1 * Math.cos(a),
          ].map((n) => Math.round(n * 100) / 100);
          return (
            <g
              key={i}
              strokeLinecap="round"
              strokeWidth={i % 4 === 0 ? 1.4 : 1}
            >
              <line
                x1={p[0]}
                y1={p[1] + 0.7}
                x2={p[2]}
                y2={p[3] + 0.7}
                stroke="rgba(255,255,255,0.85)"
              />
              <line x1={p[0]} y1={p[1]} x2={p[2]} y2={p[3]} stroke="#5d6066" />
            </g>
          );
        })}
      </svg>
      {/* Recessed well the knob sits in. */}
      <span
        aria-hidden
        className="absolute size-[118px] rounded-full"
        style={{
          background: "rgba(0,0,0,0.06)",
          boxShadow:
            "inset 0 2px 5px rgba(0,0,0,0.35), 0 1px 0 rgba(255,255,255,0.85)",
        }}
      />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Tuning"
        aria-valuemin={MIN / 10}
        aria-valuemax={MAX / 10}
        aria-valuenow={r.value / 10}
        aria-valuetext={`${fmt(r.value)} megahertz`}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { y: e.clientY, x: e.clientX, v: r.value };
          r.tune(r.value);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (d) r.tune(d.v + (d.y - e.clientY + (e.clientX - d.x)) * 0.8);
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        className={cn(
          "relative size-[104px] cursor-grab touch-none rounded-full select-none active:cursor-grabbing",
          FOCUS,
        )}
        style={{
          boxShadow:
            "0 10px 14px -4px rgba(0,0,0,0.5), 0 3px 4px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,0,0,0.25)",
        }}
      >
        {/* Knurled skirt rotates; the light on it does not. */}
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full"
          style={{
            rotate,
            background:
              "repeating-conic-gradient(#bfc2c6 0deg 3deg, #7b7e83 3deg 6deg)",
          }}
        />
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-[linear-gradient(160deg,rgba(255,255,255,0.55),rgba(255,255,255,0)_45%,rgba(0,0,0,0.35))]"
        />
        {/* Spun cap: the conic highlights stay put, like real light. */}
        <span
          aria-hidden
          className="absolute inset-[11px] rounded-full"
          style={{
            background: SPUN_CAP,
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -2px 3px rgba(0,0,0,0.22), 0 1px 2px rgba(0,0,0,0.35)",
          }}
        />
        <motion.span
          aria-hidden
          className="absolute inset-0"
          style={{ rotate }}
        >
          <span
            className="absolute top-[17px] left-1/2 size-[7px] -translate-x-1/2 rounded-full transition-[background,box-shadow] duration-300"
            style={
              r.power
                ? {
                    background:
                      "radial-gradient(circle at 40% 35%, #fff1dc, #ff8a24 70%)",
                    boxShadow: "0 0 6px 1px rgba(255,138,36,0.8)",
                  }
                : {
                    background: "#55585d",
                    boxShadow:
                      "inset 0 1px 1px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.8)",
                  }
            }
          />
        </motion.span>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- After */

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion() ?? false;
  const r = useRadio(tick, reduce);
  const noise = useId().replace(/:/g, "");

  return (
    <div className="@container relative flex size-full items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#e9e7e3,#d5d2cd)] dark:bg-[linear-gradient(180deg,#141416,#09090a)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_25%_0%,rgba(255,255,255,0.75),transparent_65%)] dark:bg-[radial-gradient(90%_70%_at_25%_0%,rgba(255,255,255,0.08),transparent_65%)]"
      />

      <div className="relative @min-[540px]:scale-110">
        {/* Contact shadow on the desk. */}
        <div
          aria-hidden
          className="absolute inset-x-6 -bottom-3 h-8 rounded-[50%] bg-black/25 blur-xl dark:bg-black/80"
        />
        {/* Chassis: the darker lower edge gives the plate its thickness. */}
        <div
          className="relative rounded-[22px] pb-[6px] shadow-[0_24px_40px_-18px_rgba(60,45,30,0.55)] dark:shadow-[0_24px_48px_-14px_rgba(0,0,0,0.9)]"
          style={{ background: "linear-gradient(180deg, #a3a6ab, #64676c)" }}
        >
          <div
            className="relative flex gap-5 overflow-hidden rounded-[20px] px-[22px] py-5"
            style={{
              background: BRUSHED,
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.95), inset 1px 0 0 rgba(255,255,255,0.45), inset -1px 0 0 rgba(0,0,0,0.08), inset 0 -1px 0 rgba(0,0,0,0.2)",
            }}
          >
            <svg
              aria-hidden
              className="pointer-events-none absolute inset-0 size-full opacity-[0.14] mix-blend-multiply"
            >
              <filter id={noise}>
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.9"
                  numOctaves="2"
                  stitchTiles="stitch"
                />
              </filter>
              <rect width="100%" height="100%" filter={`url(#${noise})`} />
            </svg>
            {/* On a dark desk the metal catches less light. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-transparent dark:bg-black/15"
            />
            <Screw className="top-2 left-2" />
            <Screw className="top-2 right-2" />
            <Screw className="bottom-2 left-2" />
            <Screw className="right-2 bottom-2" />

            <div className="relative flex w-[230px] flex-col gap-3.5">
              <Lcd r={r} />
              <div className="flex items-end justify-between px-1">
                <Key
                  label="Stereo"
                  on={r.power && r.stereo}
                  onPress={r.toggleStereo}
                />
                <Key
                  label="Scan"
                  on={r.power && r.scan}
                  pulse
                  onPress={r.toggleScan}
                />
                <Toggle on={r.power} onToggle={r.togglePower} reduce={reduce} />
              </div>
              <div
                aria-hidden
                className="h-12 rounded-lg"
                style={{
                  background:
                    "radial-gradient(circle, rgba(22,24,27,0.88) 0 1.5px, transparent 2px) 0 0 / 7px 7px, radial-gradient(circle, rgba(255,255,255,0.9) 0 1.6px, transparent 2.1px) 0.6px 0.8px / 7px 7px, linear-gradient(180deg, #cfd2d6, #bfc2c7)",
                  boxShadow:
                    "inset 0 1px 2px rgba(0,0,0,0.28), 0 1px 0 rgba(255,255,255,0.85)",
                }}
              />
            </div>

            <div className="relative flex w-[146px] flex-col items-center justify-center gap-1">
              <span
                className="text-[8px] font-semibold tracking-[0.24em]"
                style={ENGRAVED}
              >
                FM RECEIVER
              </span>
              <Knob r={r} reduce={reduce} />
              <span
                className="text-[9px] font-semibold tracking-[0.28em]"
                style={ENGRAVED}
              >
                TUNING
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const skeuomorphismExample: SkillExample = {
  After,
  caption:
    "A tuner panel: drag the knob or use the arrow keys; scan mode steps through stations while you are idle.",
  rules: [
    "One light, top-left: every bevel, sheen and engraving agrees",
    "Spin the knurl and indicator, never the highlights",
    "Keys travel 1–2px and their shadow shrinks on press",
    "Real slider and switch semantics under the materials",
  ],
  controls: ["play"],
};
