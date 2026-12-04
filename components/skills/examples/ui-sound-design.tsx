"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Volume2, VolumeX, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

/* ---------------------------------------------------------------- Sounds */

type SoundName = "toggleOn" | "toggleOff" | "success" | "error";

interface Layer {
  type: OscillatorType;
  from: number;
  to?: number;
  /** Seconds. */
  dur: number;
  gain: number;
  /** Start offset in seconds. */
  at?: number;
}

const SOUNDS: Record<SoundName, readonly Layer[]> = {
  toggleOn: [
    { type: "sine", from: 660, to: 990, dur: 0.09, gain: 0.05 },
    { type: "triangle", from: 1320, to: 1980, dur: 0.07, gain: 0.015 },
  ],
  toggleOff: [
    { type: "sine", from: 990, to: 660, dur: 0.09, gain: 0.05 },
    { type: "triangle", from: 1980, to: 1320, dur: 0.07, gain: 0.015 },
  ],
  success: [
    { type: "sine", from: 523, dur: 0.18, gain: 0.045 },
    { type: "sine", from: 659, dur: 0.18, gain: 0.045, at: 0.08 },
    { type: "sine", from: 784, dur: 0.3, gain: 0.045, at: 0.16 },
  ],
  error: [
    { type: "triangle", from: 440, to: 330, dur: 0.14, gain: 0.05 },
    { type: "triangle", from: 370, to: 280, dur: 0.16, gain: 0.05, at: 0.12 },
  ],
};

const LABEL: Record<SoundName, string> = {
  toggleOn: "toggle on · 660→990 Hz rising",
  toggleOff: "toggle off · 990→660 Hz falling",
  success: "success · C–E–G, 80ms apart",
  error: "error · two falling notes",
};

const THROTTLE_MS: Record<SoundName, number> = {
  toggleOn: 100,
  toggleOff: 100,
  success: 500,
  error: 400,
};

/** One shared engine. Nothing is created until a real click calls unlock(). */
const engine = (() => {
  let ctx: AudioContext | null = null;
  let out: GainNode | null = null;
  const last = new Map<SoundName, number>();

  return {
    async unlock(): Promise<void> {
      if (typeof window === "undefined") return;
      if (!ctx) {
        ctx = new AudioContext();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -18;
        comp.ratio.value = 4;
        out = ctx.createGain();
        out.gain.value = 0.8;
        out.connect(comp).connect(ctx.destination);
      }
      if (ctx.state === "suspended") await ctx.resume();
    },
    play(name: SoundName): void {
      if (!ctx || !out || ctx.state !== "running") return;
      const now = performance.now();
      if (now - (last.get(name) ?? -Infinity) < THROTTLE_MS[name]) return;
      last.set(name, now);
      const jitter = 1 + (Math.random() * 2 - 1) * 0.03;
      for (const l of SOUNDS[name]) {
        const t = ctx.currentTime + (l.at ?? 0);
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = l.type;
        osc.frequency.setValueAtTime(l.from * jitter, t);
        if (l.to)
          osc.frequency.exponentialRampToValueAtTime(l.to * jitter, t + l.dur);
        env.gain.setValueAtTime(0.0001, t);
        env.gain.exponentialRampToValueAtTime(l.gain, t + 0.008);
        env.gain.exponentialRampToValueAtTime(0.0001, t + l.dur);
        osc.connect(env).connect(out);
        osc.start(t);
        osc.stop(t + l.dur + 0.02);
        osc.onended = () => {
          osc.disconnect();
          env.disconnect();
        };
      }
    },
  };
})();

/* ------------------------------------------------------------ Waveforms */

const W = 232;
const H = 44;
const STEPS = 260;

/** Cycles drawn across the scope for a 660 Hz tone; pitch scales from there. */
const VISUAL_CYCLES = 26;

/**
 * Draws each layer as a slowed-down wave stretched to fill the scope: pitch
 * glide sets the period, and the envelope the height. The decay is drawn on a
 * perceptual (dB-like) curve, since the real exponential ramp to 0.0001 would
 * look silent after the first few percent.
 */
function layerPath(l: Layer, span: number): string {
  const start = l.at ?? 0;
  const peak = l.gain / 0.05;
  let phase = 0;
  let d = `M 0 ${H / 2}`;
  for (let i = 1; i <= STEPS; i++) {
    const t = (i / STEPS) * span;
    const u = t - start;
    let y = 0;
    if (u >= 0 && u <= l.dur) {
      const f = l.to ? l.from * Math.pow(l.to / l.from, u / l.dur) : l.from;
      phase += (2 * Math.PI * (f / 660) * VISUAL_CYCLES) / STEPS;
      const attack = 0.06 * l.dur;
      const env =
        u < attack
          ? u / attack
          : Math.pow(1 - (u - attack) / (l.dur - attack), 1.6);
      y = Math.sin(phase) * env * peak;
    }
    d += ` L ${((i / STEPS) * W).toFixed(1)} ${(H / 2 - y * (H / 2 - 3)).toFixed(1)}`;
  }
  return d;
}

/** The sound's full length, with a little tail room. */
function spanOf(name: SoundName): number {
  return Math.max(...SOUNDS[name].map((l) => (l.at ?? 0) + l.dur)) * 1.08;
}

function Scope({
  sound,
  id,
  muted,
  reduce,
}: {
  sound: SoundName | null;
  id: string;
  muted: boolean;
  reduce: boolean;
}): React.ReactElement {
  return (
    <div className="w-72 rounded-xl bg-white/70 px-3 py-2 smooth-shadow-ring-xs dark:bg-neutral-900/70">
      <div className="flex items-center justify-between text-[10px] text-neutral-500 dark:text-neutral-400">
        <span className="font-mono">
          {sound ? LABEL[sound] : "waiting for input"}
        </span>
        <span className="flex items-center gap-1">
          {muted ? (
            <VolumeX className="size-3" />
          ) : (
            <Volume2 className="size-3 text-indigo-500" />
          )}
          {muted ? "visual only" : "audible"}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-1 h-11 w-full overflow-visible"
        aria-hidden
      >
        <line
          x1={0}
          x2={W}
          y1={H / 2}
          y2={H / 2}
          className="stroke-neutral-200 dark:stroke-neutral-800"
        />
        {sound &&
          SOUNDS[sound].map((l, i) => (
            <motion.path
              key={`${id}-${i}`}
              d={layerPath(l, spanOf(sound))}
              fill="none"
              strokeWidth={1.25}
              className="stroke-indigo-500 dark:stroke-indigo-400"
              style={{ opacity: i === 0 ? 1 : 0.55 }}
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, ease: "linear" }}
            />
          ))}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------ Card bits */

function Switch({
  on,
  label,
  onToggle,
  reduce,
}: {
  on: boolean;
  label: string;
  onToggle: () => void;
  reduce: boolean;
}): React.ReactElement {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className={cn(
        "relative flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors duration-150",
        on ? "bg-indigo-500" : "bg-neutral-300 dark:bg-neutral-700",
      )}
    >
      <motion.span
        className="size-4 rounded-full bg-white smooth-shadow-xs"
        initial={false}
        animate={{ x: on ? 16 : 0 }}
        transition={
          !reduce
            ? { type: "spring", stiffness: 600, damping: 34 }
            : { duration: 0 }
        }
      />
    </button>
  );
}

/** Script: digests on, save ok, digests off, save fails. Clicks layer on top. */
const SCRIPT: readonly SoundName[] = [
  "toggleOn",
  "success",
  "toggleOff",
  "error",
];

interface Fired {
  sound: SoundName;
  id: string;
}

function useSettings(tick: number): {
  digests: boolean;
  alerts: boolean;
  fired: Fired;
  flipDigests: () => SoundName;
  flipAlerts: () => SoundName;
  save: () => SoundName;
} {
  const [flip, setFlip] = useState(false);
  const [alerts, setAlerts] = useState(true);
  const [manual, setManual] = useState<(Fired & { tick: number }) | null>(null);
  const step = tick % SCRIPT.length;
  const digests = step < 2 !== flip;
  const fired: Fired =
    manual && manual.tick === tick
      ? manual
      : { sound: SCRIPT[step], id: `s${tick}` };
  const fire = (sound: SoundName): SoundName => {
    setManual({ sound, id: `m${performance.now()}`, tick });
    return sound;
  };

  return {
    digests,
    alerts,
    fired,
    flipDigests: () => {
      setFlip((f) => !f);
      return fire(digests ? "toggleOff" : "toggleOn");
    },
    flipAlerts: () => {
      setAlerts((a) => !a);
      return fire(alerts ? "toggleOff" : "toggleOn");
    },
    save: () => fire("success"),
  };
}

function Row({
  label,
  hint,
  children,
}: {
  label: string;
  hint: string;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <div>
        <p className="text-xs font-medium text-neutral-800 dark:text-neutral-200">
          {label}
        </p>
        <p className="text-[10px] text-neutral-500 dark:text-neutral-400">
          {hint}
        </p>
      </div>
      {children}
    </div>
  );
}

function Shell({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="relative flex size-full flex-col items-center justify-center gap-3 overflow-hidden bg-neutral-50 px-6 dark:bg-neutral-950">
      {children}
    </div>
  );
}

const CARD =
  "w-72 rounded-xl bg-white px-4 py-3 smooth-shadow-ring-sm dark:bg-neutral-900";

/* ----------------------------------------------------------------- After */

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const s = useSettings(tick);
  const reduce = useReducedMotion() ?? false;
  const [soundOn, setSoundOn] = useState(false);
  const status =
    s.fired.sound === "success"
      ? "saved"
      : s.fired.sound === "error"
        ? "failed"
        : null;

  // Only real clicks reach here; autoplay ticks never call play().
  const withSound = (sound: SoundName): void => {
    if (soundOn) engine.play(sound);
  };

  const toggleSound = async (): Promise<void> => {
    const next = !soundOn;
    setSoundOn(next);
    if (next) {
      await engine.unlock();
      engine.play("toggleOn");
    }
  };

  return (
    <Shell>
      <div className={CARD}>
        <div className="flex items-center justify-between pb-1">
          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
            Notifications
          </p>
          <label className="flex items-center gap-1.5 text-[10px] text-neutral-500 dark:text-neutral-400">
            Sound
            <Switch
              on={soundOn}
              label="Interface sound"
              onToggle={() => void toggleSound()}
              reduce={reduce}
            />
          </label>
        </div>
        <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
          <Row label="Email digests" hint="Weekly summary">
            <Switch
              on={s.digests}
              label="Email digests"
              onToggle={() => withSound(s.flipDigests())}
              reduce={reduce}
            />
          </Row>
          <Row label="Desktop alerts" hint="Mentions and replies">
            <Switch
              on={s.alerts}
              label="Desktop alerts"
              onToggle={() => withSound(s.flipAlerts())}
              reduce={reduce}
            />
          </Row>
        </div>
        <motion.button
          type="button"
          onClick={() => withSound(s.save())}
          whileTap={reduce ? undefined : { scale: 0.97 }}
          className={cn(
            "mt-2 flex h-8 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-medium transition-colors duration-150",
            status === "failed"
              ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
              : "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900",
          )}
        >
          {status === "saved" && <Check className="size-3.5" />}
          {status === "failed" && <X className="size-3.5" />}
          <span>
            {status === "saved"
              ? "Saved"
              : status === "failed"
                ? "Couldn’t save — retry"
                : "Save"}
          </span>
        </motion.button>
        {/* Announce only real saves, not the autoplay script. */}
        <span className="sr-only" aria-live="polite">
          {s.fired.id.startsWith("m") && status === "saved" ? "Saved" : ""}
        </span>
      </div>
      <Scope
        sound={s.fired.sound}
        id={s.fired.id}
        muted={!soundOn}
        reduce={reduce}
      />
    </Shell>
  );
}

export const uiSoundDesignExample: SkillExample = {
  After,
  caption:
    "A settings card with sound opt-in. Turn on Sound, then flip a switch or press Save; the scope shows every sound.",
  rules: [
    "Sound is off by default and unlocked by the click that enables it",
    "Rising glide for on and success, falling for off and errors",
    "8ms attack, exponential decay to 0.0001, gain ≤ 0.05 through a compressor",
    "Every sound has a visual twin; autoplay animates, never plays",
  ],
  controls: ["play"],
};
