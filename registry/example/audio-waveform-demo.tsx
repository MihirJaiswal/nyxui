"use client";

import { useRef, useState } from "react";
import { Pause, Play, RotateCcw, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AudioWaveform,
  type AudioWaveformHandle,
  type AudioWaveformProps,
} from "@/registry/ui/audio-waveform";

const DEMO_SRC = "/assets/audio/song.mp3";
const SKIP_SECONDS = 10;
const METER_STEPS = 8;

type Mode = NonNullable<AudioWaveformProps["mode"]>;

const MODES: ReadonlyArray<{ value: Mode; label: string }> = [
  { value: "bars", label: "Bars" },
  { value: "wave", label: "Wave" },
];

const formatTime = (seconds: number): string => {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
};

const keyClass =
  "flex items-center justify-center rounded-full outline-none transition-transform active:translate-y-px active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

/** A pocket tape player: the waveform is its screen, the keys drive it. */
export const AudioWaveformDemo = () => {
  const handle = useRef<AudioWaveformHandle>(null);
  const meter = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState<Mode>("bars");
  const [time, setTime] = useState({ current: 0, duration: 0 });

  // Runs every frame, so it writes to the DOM instead of setting state.
  const setLevel = (amplitude: number) => {
    const lit = Math.round(Math.min(1, amplitude * 1.8) * METER_STEPS);
    Array.from(meter.current?.children ?? []).forEach((step, i) => {
      (step as HTMLElement).style.opacity = i < lit ? "1" : "0.2";
    });
  };

  const skip = (seconds: number) => {
    const target = Math.max(0, time.current + seconds);
    handle.current?.seek(Math.min(target, time.duration));
  };

  return (
    <div className="flex min-h-112 w-full items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-4xl bg-linear-to-b from-neutral-100 to-neutral-300 p-3 text-neutral-900 smooth-shadow-ring-xl">
        {/* Screen */}
        <div className="rounded-3xl bg-neutral-950 p-5 text-neutral-50">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Demo tape</p>
            <div ref={meter} aria-hidden="true" className="flex gap-1">
              {Array.from({ length: METER_STEPS }, (_, i) => (
                <span
                  key={i}
                  style={{ opacity: 0.2 }}
                  className={cn(
                    "h-3 w-1 rounded-full",
                    i < METER_STEPS - 2 ? "bg-neutral-50" : "bg-brand",
                  )}
                />
              ))}
            </div>
          </div>

          <AudioWaveform
            ref={handle}
            src={DEMO_SRC}
            mode={mode}
            barCount={56}
            gap={3}
            minHeight={3}
            onPlay={() => setPlaying(true)}
            onPause={() => {
              setPlaying(false);
              setLevel(0);
            }}
            onFrame={setLevel}
            onProgress={(current, duration) => setTime({ current, duration })}
            className="my-5 h-28"
          />

          <div className="flex items-center justify-between">
            <p className="font-mono text-sm tabular-nums">
              {formatTime(time.current)}
              <span className="text-neutral-400">
                {" / "}
                {formatTime(time.duration)}
              </span>
            </p>
            <div
              role="group"
              aria-label="Display mode"
              className="flex rounded-full bg-neutral-800 p-0.5"
            >
              {MODES.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={mode === value}
                  onClick={() => setMode(value)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors outline-none focus-visible:outline-2 focus-visible:outline-neutral-50",
                    mode === value
                      ? "bg-neutral-50 text-neutral-950"
                      : "text-neutral-400 hover:text-neutral-50",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Speaker and keys */}
        <div className="flex items-center gap-3 px-3 pt-4 pb-2">
          <div
            aria-hidden="true"
            className="mr-3 h-12 flex-1"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgb(0 0 0 / 0.55) 1.5px, transparent 2px)",
              backgroundSize: "8px 8px",
              backgroundRepeat: "round",
            }}
          />
          <button
            type="button"
            aria-label={`Back ${SKIP_SECONDS} seconds`}
            onClick={() => skip(-SKIP_SECONDS)}
            className={cn(keyClass, "size-11 bg-neutral-50 smooth-shadow-md")}
          >
            <RotateCcw aria-hidden="true" className="size-4" />
          </button>
          <button
            type="button"
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => handle.current?.toggle()}
            className={cn(
              keyClass,
              "size-14 bg-brand text-white smooth-shadow-md",
            )}
          >
            {playing ? (
              <Pause aria-hidden="true" className="size-5 fill-current" />
            ) : (
              <Play aria-hidden="true" className="ml-0.5 size-5 fill-current" />
            )}
          </button>
          <button
            type="button"
            aria-label={`Forward ${SKIP_SECONDS} seconds`}
            onClick={() => skip(SKIP_SECONDS)}
            className={cn(keyClass, "size-11 bg-neutral-50 smooth-shadow-md")}
          >
            <RotateCw aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AudioWaveformDemo;
