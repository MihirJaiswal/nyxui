"use client";

import { useRef, useState } from "react";
import { Music2, Pause, Play } from "lucide-react";
import {
  AudioWaveform,
  type AudioWaveformHandle,
} from "@/registry/ui/audio-waveform";

const DEMO_SRC = "/assets/audio/song.mp3";

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

export const AudioWaveformDemo = () => {
  const handle = useRef<AudioWaveformHandle>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState({ current: 0, duration: 0 });

  return (
    <div className="flex min-h-80 w-full items-center justify-center rounded-lg bg-background p-6">
      <div className="w-full max-w-md rounded-3xl bg-card p-5 smooth-shadow-ring-lg">
        <div className="flex items-center gap-4">
          {/* Cover art */}
          <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-orange-400 to-brand text-white">
            <Music2 aria-hidden="true" className="size-6" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">
              Study Session
            </p>
            <p className="truncate text-xs text-muted-foreground">
              Lofi Collective · Late Nights
            </p>
          </div>

          <button
            type="button"
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => handle.current?.toggle()}
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105 active:scale-95"
          >
            {playing ? (
              <Pause aria-hidden="true" className="size-4 fill-current" />
            ) : (
              <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
            )}
          </button>
        </div>

        <AudioWaveform
          src={DEMO_SRC}
          ref={handle}
          barCount={64}
          gap={2}
          minHeight={3}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onProgress={(current, duration) => setTime({ current, duration })}
          className="mt-5 h-14 text-brand"
        />

        <div className="mt-2 flex justify-between font-mono text-[10px] text-muted-foreground tabular-nums">
          <span>{formatTime(time.current)}</span>
          <span>{formatTime(time.duration)}</span>
        </div>
      </div>
    </div>
  );
};

export default AudioWaveformDemo;
