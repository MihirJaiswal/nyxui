"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Blinds,
  Fan,
  Flame,
  Lightbulb,
  Minus,
  Plus,
  Speaker,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/* --------------------------------------------------------------- tokens */

/**
 * One surface colour per theme; every element is painted the same colour
 * and only the two shadows (lit top-left, shaded bottom-right) give it form.
 */
const THEME = cn(
  "[--nm-bg:#e6e9ef] [--nm-hi:rgb(255_255_255/0.9)] [--nm-lo:#c3c9d4] [--nm-line:rgb(30_41_59/0.07)]",
  "[--nm-ink:#262b35] [--nm-mute:#596171] [--nm-accent:#d9531e] [--nm-accent-soft:#f6a072] [--nm-glow:rgb(249_115_22/0.45)]",
  "[--nm-convex-a:#f2f4f8] [--nm-convex-b:#d8dce4]",
  "dark:[--nm-bg:#1e2127] dark:[--nm-hi:#2b2f37] dark:[--nm-lo:#121418] dark:[--nm-line:rgb(255_255_255/0.05)]",
  "dark:[--nm-ink:#eceef3] dark:[--nm-mute:#9ba2af] dark:[--nm-accent:#ff8a4c] dark:[--nm-accent-soft:#c25a26] dark:[--nm-glow:rgb(255_138_76/0.5)]",
  "dark:[--nm-convex-a:#262a31] dark:[--nm-convex-b:#1a1d22]",
);

/**
 * Raised and pressed share one shadow list (same count, same order, inset
 * in the same slots), so the browser can interpolate between them.
 * Offset is ~0.1x the element size; blur is twice the offset.
 */
function nm(lift: number, sink: number): string {
  return [
    `${lift}px ${lift}px ${lift * 2}px var(--nm-lo)`,
    `${-lift}px ${-lift}px ${lift * 2}px var(--nm-hi)`,
    `inset ${sink}px ${sink}px ${sink * 2}px var(--nm-lo)`,
    `inset ${-sink}px ${-sink}px ${sink * 2}px var(--nm-hi)`,
    "0 0 0 1px var(--nm-line)",
  ].join(", ");
}

const PRESS =
  "transition-[box-shadow,transform,color] duration-150 ease-out motion-reduce:transition-none";
const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(color:--nm-accent)";

/* ---------------------------------------------------------------- data */

type DeviceKey = "lights" | "fan" | "speaker" | "blinds";

const DEVICES = [
  { key: "lights", label: "Lights", detail: "3 lamps", Icon: Lightbulb },
  { key: "fan", label: "Fan", detail: "Speed 2", Icon: Fan },
  { key: "speaker", label: "Speaker", detail: "Evening mix", Icon: Speaker },
  { key: "blinds", label: "Blinds", detail: "Half open", Icon: Blinds },
] as const;

const MIN_T = 16;
const MAX_T = 28;
const R = 74;
const LEVELS: readonly number[] = [64, 82, 40];

/* ---------------------------------------------------------------- scene */

function Scene({ tick }: { tick: number }): React.ReactElement {
  const reduce = !!useReducedMotion();
  const [on, setOn] = useState<Record<DeviceKey, boolean>>({
    lights: true,
    fan: false,
    speaker: true,
    blinds: false,
  });
  const [target, setTarget] = useState(22);
  const [level, setLevel] = useState<number>(64);
  const [held, setHeld] = useState<"minus" | "plus" | null>(null);
  const [flash, setFlash] = useState<"minus" | "plus" | null>(null);
  const lastTouch = useRef(0);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const touch = (): void => {
    lastTouch.current = Date.now();
  };
  const toggle = (k: DeviceKey): void => setOn((s) => ({ ...s, [k]: !s[k] }));
  const nudge = (d: number): void =>
    setTarget((t) => Math.min(MAX_T, Math.max(MIN_T, t + d)));
  useEffect(
    () => () => {
      if (flashTimer.current) clearTimeout(flashTimer.current);
    },
    [],
  );

  // Idle autoplay: press a different control each step; yield to the user.
  useEffect(() => {
    if (!tick || reduce || Date.now() - lastTouch.current < 5000) return;
    const step = tick % 6;
    const flip = (k: DeviceKey): void => setOn((s) => ({ ...s, [k]: !s[k] }));
    const tap = (k: "minus" | "plus", d: number): void => {
      setFlash(k);
      setTarget((t) => Math.min(MAX_T, Math.max(MIN_T, t + d)));
      if (flashTimer.current) clearTimeout(flashTimer.current);
      flashTimer.current = setTimeout(() => setFlash(null), 220);
    };
    if (step === 0) flip("fan");
    if (step === 1) tap("plus", 0.5);
    if (step === 2) flip("speaker");
    if (step === 3)
      setLevel((l) => LEVELS[(LEVELS.indexOf(l) + 1) % LEVELS.length] ?? 64);
    if (step === 4) flip("blinds");
    if (step === 5) tap("minus", -0.5);
  }, [tick, reduce]);

  const p = (target - MIN_T) / (MAX_T - MIN_T);
  const angle = ((135 + 270 * p) * Math.PI) / 180;
  const spring = reduce
    ? { duration: 0 }
    : ({ type: "spring", stiffness: 260, damping: 30 } as const);
  const count = Object.values(on).filter(Boolean).length;
  const ink = "text-(--nm-ink)";
  const mute = "text-(--nm-mute)";

  const roundBtn = (k: "minus" | "plus"): React.ReactElement => {
    const down = held === k || flash === k;
    const Icon = k === "minus" ? Minus : Plus;
    return (
      <button
        type="button"
        aria-label={k === "minus" ? "Lower temperature" : "Raise temperature"}
        onPointerDown={() => {
          touch();
          setHeld(k);
        }}
        onPointerUp={() => setHeld(null)}
        onPointerLeave={() => setHeld(null)}
        onClick={() => {
          touch();
          nudge(k === "minus" ? -0.5 : 0.5);
        }}
        className={cn(
          "grid size-11 place-items-center rounded-full bg-(--nm-bg)",
          PRESS,
          FOCUS,
          down ? "scale-[0.97] text-(--nm-accent)" : mute,
        )}
        style={{ boxShadow: down ? nm(0, 4) : nm(4, 0) }}
      >
        <Icon className="size-4" strokeWidth={2.4} />
      </button>
    );
  };

  return (
    <div
      className={cn(
        THEME,
        "relative flex size-full items-center justify-center overflow-hidden bg-(--nm-bg) select-none",
      )}
    >
      <div className="flex items-center gap-7">
        {/* Thermostat dial */}
        <div className="flex flex-col items-center gap-5">
          <div
            className="relative grid size-[172px] place-items-center rounded-full bg-(--nm-bg)"
            style={{ boxShadow: nm(11, 0) }}
          >
            <svg
              aria-hidden
              viewBox="0 0 172 172"
              className="absolute inset-0 size-full"
            >
              <g transform="rotate(135 86 86)">
                <circle
                  cx="86"
                  cy="86"
                  r={R}
                  fill="none"
                  pathLength={1}
                  strokeDasharray="0.75 1"
                  strokeLinecap="round"
                  strokeWidth={5}
                  stroke="var(--nm-lo)"
                  opacity={0.9}
                />
                <motion.circle
                  cx="86"
                  cy="86"
                  r={R}
                  fill="none"
                  strokeLinecap="round"
                  strokeWidth={5}
                  stroke="var(--nm-accent)"
                  initial={false}
                  animate={{ pathLength: 0.75 * p }}
                  transition={spring}
                />
              </g>
              <motion.circle
                r={5}
                fill="var(--nm-bg)"
                stroke="var(--nm-accent)"
                strokeWidth={3}
                initial={false}
                animate={{
                  cx: 86 + R * Math.cos(angle),
                  cy: 86 + R * Math.sin(angle),
                }}
                transition={spring}
                style={{ filter: "drop-shadow(0 0 4px var(--nm-glow))" }}
              />
            </svg>
            {/* Convex centre: a gradient fill lit from the top-left. */}
            <div
              className="relative flex size-[116px] flex-col items-center justify-center rounded-full"
              style={{
                background:
                  "linear-gradient(145deg, var(--nm-convex-a), var(--nm-convex-b))",
                boxShadow: nm(5, 0),
              }}
            >
              <span
                className={cn(
                  "text-[11px] font-medium tracking-wide uppercase",
                  mute,
                )}
              >
                Target
              </span>
              <span
                className={cn(
                  "text-[34px] leading-none font-semibold tracking-tight tabular-nums",
                  ink,
                )}
              >
                {target.toFixed(1)}°
              </span>
              <span
                className={cn(
                  "mt-1.5 flex items-center gap-1 text-[11px] font-medium",
                  "text-(--nm-accent)",
                )}
              >
                <Flame className="size-3" strokeWidth={2.4} />
                Heating
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {roundBtn("minus")}
            <span className={cn("w-16 text-center text-xs font-medium", mute)}>
              Now 21.5°
            </span>
            {roundBtn("plus")}
          </div>
        </div>

        {/* Room panel */}
        <div className="flex w-[232px] flex-col gap-4">
          <div>
            <p className={cn("text-[15px] leading-tight font-semibold", ink)}>
              Living room
            </p>
            <p className={cn("mt-0.5 text-xs", mute)}>
              {count} of 4 devices on
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {DEVICES.map(({ key, label, detail, Icon }) => {
              const active = on[key];
              const lit = active;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    touch();
                    toggle(key);
                  }}
                  className={cn(
                    "flex h-[78px] flex-col justify-between rounded-[18px] bg-(--nm-bg) p-3 text-left",
                    PRESS,
                    FOCUS,
                    lit && "scale-[0.985]",
                  )}
                  style={{
                    boxShadow: active ? nm(0, 4) : nm(5, 0),
                  }}
                >
                  <span className="flex items-center justify-between">
                    <Icon
                      className={cn(
                        "size-[18px] transition-colors duration-150",
                        lit ? "text-(--nm-accent)" : mute,
                      )}
                      strokeWidth={2.2}
                    />
                    <span
                      className={cn(
                        "size-1.5 rounded-full transition-colors duration-150",
                        lit
                          ? "bg-(--nm-accent) shadow-[0_0_8px_var(--nm-glow)]"
                          : "bg-(--nm-lo)",
                      )}
                    />
                  </span>
                  <span>
                    <span
                      className={cn(
                        "block text-[13px] leading-tight font-semibold",
                        ink,
                      )}
                    >
                      {label}
                    </span>
                    <span
                      className={cn("block text-[11px] leading-tight", mute)}
                    >
                      {active ? detail : "Off"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Brightness slider: inset track, accent fill, raised knob. */}
          <div className="pt-0.5">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span
                className={cn("flex items-center gap-1.5 font-medium", mute)}
              >
                <Sun className="size-3.5" strokeWidth={2.2} />
                Brightness
              </span>
              <span className={cn("font-semibold tabular-nums", ink)}>
                {level}%
              </span>
            </div>
            <div className="group relative h-6">
              <input
                type="range"
                min={0}
                max={100}
                value={level}
                aria-label="Brightness"
                onChange={(e) => {
                  touch();
                  setLevel(Number(e.target.value));
                }}
                className="absolute inset-0 z-10 cursor-pointer opacity-0"
              />
              <div
                className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 overflow-hidden rounded-full bg-(--nm-bg)"
                style={{ boxShadow: nm(0, 2) }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--nm-accent-soft), var(--nm-accent))",
                  }}
                  initial={false}
                  animate={{ width: `${level}%` }}
                  transition={spring}
                />
              </div>
              <div className="pointer-events-none absolute inset-x-[11px] inset-y-0">
                <motion.div
                  className={cn(
                    "absolute top-1/2 size-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--nm-bg)",
                    "group-has-[input:focus-visible]:outline-2 group-has-[input:focus-visible]:outline-offset-2 group-has-[input:focus-visible]:outline-(color:--nm-accent)",
                  )}
                  style={{ boxShadow: nm(3, 0) }}
                  initial={false}
                  animate={{ left: `${level}%` }}
                  transition={spring}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  return <Scene tick={tick} />;
}

export const neumorphismExample: SkillExample = {
  After,
  caption:
    "A soft-UI smart-home panel. Click a tile to press it in, nudge the dial or drag the brightness slider.",
  rules: [
    "Element colour equals the surface; offset ~0.1x size, blur 2x offset",
    "Active controls sink (inset) and carry the one accent colour",
    "Raised and pressed share one shadow list so the 150ms press interpolates",
    "Hairline edge, readable labels and a visible focus ring for contrast",
  ],
  controls: ["play"],
};
