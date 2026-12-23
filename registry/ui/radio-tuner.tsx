"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface RadioStation {
  id: string;
  name: string;
  /** Where the station sits on the dial. */
  frequency: number;
  /** Shown under the name when the station comes in clearly. */
  detail?: string;
}

export interface RadioTunerProps {
  stations: RadioStation[];
  /** Low end of the dial. Default `88`. */
  min?: number;
  /** High end of the dial. Default `108`. */
  max?: number;
  /** Station tuned in at the start. Defaults to the first one. */
  defaultStation?: string;
  /** How far a station carries before it is all static. Default `1.1`. */
  reach?: number;
  /** Unit after the frequency. Default `"FM"`. */
  unit?: string;
  /** Push button for every station. Default `true`. */
  presets?: boolean;
  /** Names the dial for screen readers. Default `"Tuner"`. */
  label?: string;
  /** Called when a station locks in, and with `null` when it is lost. */
  onStationChange?: (station: RadioStation | null) => void;
  className?: string;
}

/** Letting go this close to a station pulls the needle onto it. */
const SNAP = 0.8;
/** Within this distance the signal is perfect. */
const LOCK = 0.12;
/** How far the knob turns from one end of the dial to the other. */
const KNOB_TRAVEL = 720;
const NOISE_WIDTH = 320;
const NOISE_HEIGHT = 96;

const WALNUT =
  "repeating-linear-gradient(2deg, rgb(0 0 0 / 0.16) 0 1px, transparent 1px 4px, rgb(255 210 160 / 0.05) 4px 5px, transparent 5px 11px), repeating-linear-gradient(-1deg, transparent 0 17px, rgb(20 5 0 / 0.22) 19px, transparent 24px), linear-gradient(180deg, #7D4A2A, #54301A 55%, #3A2010)";
const CLOTH =
  "repeating-linear-gradient(45deg, rgb(255 235 200 / 0.2) 0 1px, transparent 1px 4px), repeating-linear-gradient(-45deg, rgb(20 8 0 / 0.55) 0 1px, transparent 1px 4px), linear-gradient(180deg, #8C7350, #A58A63)";

function drawStatic(ctx: CanvasRenderingContext2D, strength: number): void {
  const image = ctx.createImageData(NOISE_WIDTH, NOISE_HEIGHT);
  let i = 0;
  for (let row = 0; row < NOISE_HEIGHT; row++) {
    // Some lines tear brighter than others, like an untuned set.
    const band = Math.random() < 0.06 ? 0.95 : 0.5;
    for (let column = 0; column < NOISE_WIDTH; column++) {
      image.data[i++] = 255;
      image.data[i++] = 205;
      image.data[i++] = 135;
      image.data[i++] = Math.random() ** 3 * 255 * band * strength;
    }
  }
  ctx.putImageData(image, 0, 0);
}

/** A tuning eye: the dark wedge closes up as the signal gets stronger. */
function MagicEye({ signal, still }: { signal: number; still: boolean }) {
  const wedge = useSpring(6 + (1 - signal) * 64, {
    stiffness: 260,
    damping: 18,
  });
  useEffect(() => {
    const next = 6 + (1 - signal) * 64;
    if (still) wedge.jump(next);
    else wedge.set(next);
  }, [signal, still, wedge]);
  const glow = useMotionTemplate`conic-gradient(from 180deg, #06140C ${wedge}deg, #5DFFA0 calc(${wedge}deg + 5deg) calc(355deg - ${wedge}deg), #06140C calc(360deg - ${wedge}deg))`;

  return (
    <div
      aria-hidden
      className="relative size-14 shrink-0 rounded-full p-1.5"
      style={{
        backgroundImage:
          "linear-gradient(145deg, #F1D9A2, #8A6431 55%, #D9B878)",
        boxShadow:
          "0 1px 0 rgb(255 225 185 / 0.25), 0 2px 5px rgb(0 0 0 / 0.55)",
      }}
    >
      <div className="relative size-full overflow-hidden rounded-full bg-black">
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ backgroundImage: glow }}
        />
        <div
          className="absolute inset-0 rounded-full"
          style={{
            backgroundImage:
              "radial-gradient(circle, #050807 27%, rgb(5 8 7 / 0.25) 31%, transparent 60%, rgb(0 20 10 / 0.75)), linear-gradient(160deg, rgb(255 255 255 / 0.4), transparent 38%)",
          }}
        />
      </div>
    </div>
  );
}

/**
 * Picks an option the way you'd find a station: turn the knob or drag the
 * needle through the static until a name comes in clearly.
 */
export function RadioTuner({
  stations,
  min = 88,
  max = 108,
  defaultStation,
  reach = 1.1,
  unit = "FM",
  presets = true,
  label = "Tuner",
  onStationChange,
  className,
}: RadioTunerProps): React.JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inView = useInView(canvasRef);
  const still = useReducedMotion() ?? false;
  const [frequency, setFrequency] = useState(
    () =>
      (stations.find((s) => s.id === defaultStation) ?? stations[0])
        ?.frequency ?? min,
  );
  // While the needle runs to a station, the ones it passes don't count.
  const [seeking, setSeeking] = useState(false);
  const goal = useRef(frequency);
  const seek = useRef<{ stop: () => void } | null>(null);
  const turn = useRef<number | null>(null);

  const nearest = stations.reduce<RadioStation | null>(
    (best, station) =>
      !best ||
      Math.abs(station.frequency - frequency) <
        Math.abs(best.frequency - frequency)
        ? station
        : best,
    null,
  );
  const distance = nearest ? Math.abs(nearest.frequency - frequency) : Infinity;
  const signal =
    distance <= LOCK
      ? 1
      : Math.max(0, 1 - (distance - LOCK) / Math.max(0.01, reach - LOCK));
  const locked = distance <= LOCK && !seeking ? nearest : null;

  const lockedId = locked?.id ?? null;
  const lastLockedId = useRef(lockedId);
  useEffect(() => {
    if (seeking || lastLockedId.current === lockedId) return;
    lastLockedId.current = lockedId;
    onStationChange?.(locked);
  }, [locked, lockedId, onStationChange, seeking]);

  useEffect(() => () => seek.current?.stop(), []);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const strength = 1 - signal;
    if (strength === 0) {
      ctx.clearRect(0, 0, NOISE_WIDTH, NOISE_HEIGHT);
      return;
    }
    drawStatic(ctx, strength);
    if (still || !inView) return;
    // About 20 frames a second: any faster reads as grey, not as static.
    const timer = setInterval(() => drawStatic(ctx, strength), 50);
    return () => clearInterval(timer);
  }, [inView, signal, still]);

  const position = (value: number): number =>
    ((value - min) / (max - min)) * 100;

  const tune = (value: number): void => {
    seek.current?.stop();
    setSeeking(false);
    goal.current = Math.min(max, Math.max(min, value));
    setFrequency(goal.current);
  };

  /** Runs the needle along the dial, through whatever is in between. */
  const seekTo = (value: number): void => {
    seek.current?.stop();
    goal.current = value;
    if (still || value === frequency) {
      setSeeking(false);
      setFrequency(value);
      return;
    }
    setSeeking(true);
    seek.current = animate(frequency, value, {
      duration: Math.min(1, 0.2 + Math.abs(value - frequency) * 0.07),
      ease: "easeInOut",
      onUpdate: setFrequency,
      onComplete: () => {
        setFrequency(value);
        setSeeking(false);
      },
    });
  };

  const settle = (): void => {
    if (!seeking && nearest && distance <= SNAP) seekTo(nearest.frequency);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ): void => {
    // Arrows seek to the next station; hunting by tenths helps nobody.
    const sorted = [...stations].sort((a, b) => a.frequency - b.frequency);
    let next: RadioStation | undefined;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      next = sorted.find((s) => s.frequency > goal.current + 0.01);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      next = sorted.reverse().find((s) => s.frequency < goal.current - 0.01);
    } else if (event.key === "Home") {
      next = sorted[0];
    } else if (event.key === "End") {
      next = sorted[sorted.length - 1];
    } else {
      return;
    }
    event.preventDefault();
    if (next) seekTo(next.frequency);
  };

  const angleOf = (event: React.PointerEvent<HTMLDivElement>): number => {
    const rect = event.currentTarget.getBoundingClientRect();
    return (
      (Math.atan2(
        event.clientY - rect.top - rect.height / 2,
        event.clientX - rect.left - rect.width / 2,
      ) *
        180) /
      Math.PI
    );
  };

  const handleTurn = (event: React.PointerEvent<HTMLDivElement>): void => {
    if (turn.current === null) return;
    const angle = angleOf(event);
    let delta = angle - turn.current;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    turn.current = angle;
    tune(goal.current + (delta / KNOB_TRAVEL) * (max - min));
  };

  const endTurn = (): void => {
    if (turn.current === null) return;
    turn.current = null;
    settle();
  };

  const ticks = Array.from(
    { length: Math.floor(max) - Math.ceil(min) + 1 },
    (_, i) => Math.ceil(min) + i,
  );
  const labelEvery = Math.max(1, Math.round(ticks.length / 5));
  const follow = still
    ? { duration: 0 }
    : ({ type: "spring", stiffness: 500, damping: 34 } as const);

  return (
    <div
      className={cn("w-full max-w-xl rounded-3xl p-3 sm:p-4", className)}
      style={{
        backgroundColor: "#54301A",
        backgroundImage: WALNUT,
        boxShadow:
          "inset 0 1px 0 rgb(255 215 170 / 0.4), inset 0 -3px 5px rgb(0 0 0 / 0.5), 0 14px 28px rgb(0 0 0 / 0.35)",
      }}
    >
      {/* Brass bezel around the glass */}
      <div
        className="rounded-xl p-1"
        style={{
          backgroundImage:
            "linear-gradient(170deg, #F3DDA9, #9A7038 40%, #6F4C22 60%, #D8B777)",
          boxShadow: "0 1px 0 rgb(255 225 185 / 0.2)",
        }}
      >
        <div
          className="relative overflow-hidden rounded-lg text-amber-100"
          style={{ backgroundColor: "#160A04" }}
        >
          {/* The lamp behind the glass is brighter on a good signal. */}
          <motion.div
            aria-hidden
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: 0.55 + signal * 0.45 }}
            transition={{ duration: still ? 0 : 0.2 }}
            style={{
              backgroundImage:
                "radial-gradient(90% 130% at 50% 108%, #F39A36, #B4561A 32%, #4E200A 68%, #1B0B04)",
            }}
          />

          <div className="relative flex h-32 flex-col items-center justify-center px-6 pt-4 text-center">
            <motion.div
              aria-hidden
              initial={false}
              animate={{
                opacity: signal,
                filter: `blur(${still ? 0 : (1 - signal) * 6}px)`,
              }}
              transition={{ duration: still ? 0 : 0.12 }}
            >
              <p
                className="text-2xl font-semibold tracking-tight text-balance text-amber-50 sm:text-3xl"
                style={{ textShadow: "0 0 18px rgb(255 190 100 / 0.75)" }}
              >
                {nearest?.name}
              </p>
              <p className="mt-1 min-h-5 text-sm text-amber-100">
                {nearest?.detail}
              </p>
            </motion.div>
          </div>

          <div className="relative h-20 px-6">
            <div className="relative h-full">
              <div
                aria-hidden
                className="absolute inset-x-0 top-9 h-px bg-amber-100/50"
              />
              {ticks.map((tick, index) => {
                const major = index % labelEvery === 0;
                return (
                  <div
                    key={tick}
                    aria-hidden
                    className="absolute top-0 flex h-9 -translate-x-1/2 flex-col items-center justify-end"
                    style={{ left: `${position(tick)}%` }}
                  >
                    {major && (
                      <span className="mb-1 text-xs font-semibold text-amber-50 tabular-nums">
                        {tick}
                      </span>
                    )}
                    <span
                      className={cn(
                        "w-px bg-amber-50",
                        major ? "h-3" : "h-1.5 opacity-70",
                      )}
                    />
                  </div>
                );
              })}
              {stations.map((station) => (
                <span
                  key={station.id}
                  aria-hidden
                  className={cn(
                    "absolute top-11.5 size-2 -translate-x-1/2 rounded-full transition-colors",
                    station.id === lockedId ? "bg-white" : "bg-orange-950/60",
                  )}
                  style={{
                    left: `${position(station.frequency)}%`,
                    boxShadow:
                      station.id === lockedId
                        ? "0 0 8px 2px rgb(255 235 190 / 0.9)"
                        : undefined,
                  }}
                />
              ))}
              <input
                type="range"
                min={min}
                max={max}
                step={0.01}
                value={frequency}
                onChange={(event) => tune(Number(event.target.value))}
                onPointerUp={settle}
                onKeyDown={handleKeyDown}
                aria-label={label}
                aria-valuetext={
                  locked
                    ? `${locked.name}, ${frequency.toFixed(1)} ${unit}`
                    : `Static, ${frequency.toFixed(1)} ${unit}`
                }
                className="peer absolute -inset-x-2 inset-y-0 z-10 h-full w-[calc(100%+1rem)] cursor-ew-resize touch-pan-y opacity-0"
              />
              <motion.span
                aria-hidden
                className="absolute -top-2 bottom-2 -ml-0.5 w-1 rounded-full peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white peer-focus-visible:outline-solid"
                initial={false}
                animate={{ left: `${position(frequency)}%` }}
                transition={follow}
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #A3160B, #FF5A41 45%, #A3160B)",
                  boxShadow:
                    "5px 3px 4px rgb(30 8 0 / 0.5), 0 0 6px rgb(255 90 60 / 0.5)",
                }}
              />
            </div>
          </div>

          <canvas
            ref={canvasRef}
            width={NOISE_WIDTH}
            height={NOISE_HEIGHT}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-36 w-full"
            style={{
              imageRendering: "pixelated",
              maskImage: "linear-gradient(#000 60%, transparent)",
            }}
          />
          <p
            aria-hidden
            className="absolute top-3 right-4 text-xs font-medium tabular-nums"
          >
            {frequency.toFixed(1)} {unit}
          </p>
          {/* Reflection and the shadow of the bezel */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-lg"
            style={{
              backgroundImage:
                "linear-gradient(112deg, rgb(255 255 255 / 0.17) 0 24%, transparent 24.3% 31%, rgb(255 255 255 / 0.08) 31.3% 36%, transparent 36.3%)",
              boxShadow:
                "inset 0 4px 10px rgb(0 0 0 / 0.7), inset 0 -1px 2px rgb(255 220 170 / 0.25)",
            }}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4 px-1 sm:gap-6 sm:px-2">
        {/* Speaker cloth */}
        <div
          aria-hidden
          className="h-28 min-w-0 flex-1 rounded-lg"
          style={{
            backgroundImage: CLOTH,
            boxShadow:
              "inset 0 3px 9px rgb(0 0 0 / 0.75), inset 0 0 26px rgb(30 12 0 / 0.55), 0 1px 0 rgb(255 225 185 / 0.25)",
          }}
        />
        <MagicEye signal={signal} still={still} />
        {/* The dial above is the accessible control; this turns the same one. */}
        <div
          aria-hidden
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            turn.current = angleOf(event);
          }}
          onPointerMove={handleTurn}
          onPointerUp={endTurn}
          onPointerCancel={endTurn}
          className="relative size-28 shrink-0 cursor-grab touch-none rounded-full select-none active:cursor-grabbing"
          style={{
            backgroundColor: "#1B110B",
            boxShadow:
              "0 9px 14px rgb(0 0 0 / 0.6), 0 2px 3px rgb(0 0 0 / 0.5), 0 0 0 4px rgb(20 8 0 / 0.35)",
          }}
        >
          <motion.div
            className="absolute inset-0"
            initial={false}
            animate={{ rotate: (position(frequency) / 100) * KNOB_TRAVEL }}
            transition={follow}
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                backgroundImage:
                  "repeating-conic-gradient(#4B3A2C 0 3deg, #120B07 3deg 6deg)",
              }}
            />
          </motion.div>
          {/* Lit from above, so the shine stays put while the knob turns. */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgb(255 230 200 / 0.4), transparent 40%, rgb(0 0 0 / 0.55))",
            }}
          />
          <div
            className="absolute inset-2 rounded-full"
            style={{
              backgroundImage:
                "conic-gradient(from 20deg, #F0DDB2, #A9824A 12%, #E9D09A 25%, #8F6A37 40%, #D8BA7E 52%, #F3E2BA 62%, #97713D 78%, #DEC48D 90%, #F0DDB2)",
              boxShadow:
                "inset 0 1px 1px rgb(255 255 255 / 0.7), inset 0 -2px 4px rgb(60 30 0 / 0.5), 0 2px 4px rgb(0 0 0 / 0.6)",
            }}
          />
          <div
            className="absolute inset-4 rounded-full"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #A78149, #DDBF85 60%, #EFD9A8)",
              boxShadow: "inset 0 2px 4px rgb(60 30 0 / 0.55)",
            }}
          />
          <motion.div
            className="absolute inset-0"
            initial={false}
            animate={{ rotate: (position(frequency) / 100) * KNOB_TRAVEL }}
            transition={follow}
          >
            <span
              className="absolute top-6 left-1/2 -ml-1.5 size-3 rounded-full"
              style={{
                backgroundColor: "#5A3A18",
                boxShadow:
                  "inset 0 1px 2px rgb(0 0 0 / 0.75), 0 1px 0 rgb(255 245 215 / 0.8)",
              }}
            />
          </motion.div>
        </div>
      </div>

      {presets && (
        <div
          className="mt-4 flex gap-1 rounded-lg p-1"
          style={{
            backgroundColor: "#140A05",
            boxShadow:
              "inset 0 2px 5px rgb(0 0 0 / 0.8), 0 1px 0 rgb(255 225 185 / 0.25)",
          }}
        >
          {stations.map((station) => {
            const pressed = station.id === lockedId;
            return (
              <button
                key={station.id}
                type="button"
                aria-label={`${station.name}, ${station.frequency.toFixed(1)} ${unit}`}
                aria-pressed={pressed}
                onClick={() => seekTo(station.frequency)}
                className="h-11 min-w-0 flex-1 rounded-md text-sm font-semibold text-stone-800 tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-amber-300 active:translate-y-0.5"
                style={
                  pressed
                    ? {
                        backgroundImage:
                          "linear-gradient(180deg, #B9AB8C, #D6C9AC)",
                        boxShadow: "inset 0 3px 5px rgb(40 20 0 / 0.45)",
                        transform: "translateY(2px)",
                      }
                    : {
                        backgroundImage:
                          "linear-gradient(180deg, #FBF3DF, #E3D7BB 70%, #CDBF9F)",
                        boxShadow:
                          "inset 0 1px 0 rgb(255 255 255 / 0.9), 0 3px 0 #8E8063",
                      }
                }
              >
                {station.frequency.toFixed(1)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default RadioTuner;
