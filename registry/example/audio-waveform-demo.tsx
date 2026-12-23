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

interface TapeKeyProps {
  label: string;
  onClick: () => void;
  /** Any CSS colour. The highlights and side wall are mixed from it. */
  color: string;
  /** Stays down, like a tape deck key while the tape runs. */
  latched?: boolean;
  className?: string;
  children: React.ReactNode;
}

/** A low key set flush in the case. Pressing it turns its shading inward. */
const TapeKey = ({
  label,
  onClick,
  color,
  latched = false,
  className,
  children,
}: TapeKeyProps) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className={cn(
      "group relative shrink-0 rounded-full p-0.75 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 focus-visible:outline-solid",
      className,
    )}
    style={{
      // The groove around the key, with light catching its lower edge.
      backgroundImage: "linear-gradient(180deg, #8C8C8C, #B4B4B4)",
      boxShadow:
        "inset 0 1px 2px rgb(0 0 0 / 0.4), 0 1px 0 rgb(255 255 255 / 0.85)",
    }}
  >
    <span
      className="relative flex size-full items-center justify-center rounded-full"
      style={{
        backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${color}, white 22%), ${color} 50%, color-mix(in srgb, ${color}, black 9%))`,
        boxShadow:
          "inset 0 1px 1px rgb(255 255 255 / 0.65), inset 0 -2px 3px rgb(0 0 0 / 0.1), 0 1px 2px rgb(0 0 0 / 0.35), 0 3px 6px rgb(0 0 0 / 0.16)",
      }}
    >
      {/* The same cap pushed in: shaded from above, no highlight. */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 rounded-full transition-opacity duration-100 group-active:opacity-100 motion-reduce:transition-none",
          latched ? "opacity-100" : "opacity-0",
        )}
        style={{
          backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${color}, black 16%), color-mix(in srgb, ${color}, black 4%))`,
          boxShadow:
            "inset 0 3px 6px rgb(0 0 0 / 0.3), inset 0 -1px 0 rgb(255 255 255 / 0.25)",
        }}
      />
      <span className="relative transition-transform duration-100 group-active:scale-95 motion-reduce:transition-none">
        {children}
      </span>
    </span>
  </button>
);

/** Cut into the cap: dark inside the top edge, light on the bottom one. */
const ENGRAVED = "drop-shadow(0 1px 0 rgb(255 255 255 / 0.9))";
/** Raised paint on the coloured key. */
const PRINTED = "drop-shadow(0 1px 1px rgb(0 0 0 / 0.25))";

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
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-neutral-50",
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
          <TapeKey
            label={`Back ${SKIP_SECONDS} seconds`}
            onClick={() => skip(-SKIP_SECONDS)}
            color="#EDEDEA"
            className="size-12"
          >
            <RotateCcw
              aria-hidden="true"
              className="size-4 text-neutral-700"
              strokeWidth={2.5}
              style={{ filter: ENGRAVED }}
            />
          </TapeKey>
          <TapeKey
            label={playing ? "Pause" : "Play"}
            onClick={() => handle.current?.toggle()}
            color="var(--color-brand)"
            latched={playing}
            className="size-15"
          >
            {playing ? (
              <Pause
                aria-hidden="true"
                className="size-5 fill-current text-white"
                style={{ filter: PRINTED }}
              />
            ) : (
              <Play
                aria-hidden="true"
                className="ml-0.5 size-5 fill-current text-white"
                style={{ filter: PRINTED }}
              />
            )}
          </TapeKey>
          <TapeKey
            label={`Forward ${SKIP_SECONDS} seconds`}
            onClick={() => skip(SKIP_SECONDS)}
            color="#EDEDEA"
            className="size-12"
          >
            <RotateCw
              aria-hidden="true"
              className="size-4 text-neutral-700"
              strokeWidth={2.5}
              style={{ filter: ENGRAVED }}
            />
          </TapeKey>
        </div>
      </div>
    </div>
  );
};

export default AudioWaveformDemo;
