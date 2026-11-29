"use client";

/**
 * Playground wrapper for `AudioWaveform`.
 *
 * The real component is driven through a ref (`play` / `toggle`), so on its
 * own the preview would only ever show the idle silhouette. This adds the
 * play button a consumer would build, and keeps every visual prop editable.
 */

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import {
  AudioWaveform,
  type AudioWaveformHandle,
  type AudioWaveformProps,
} from "@/registry/ui/audio-waveform";

export default function AudioWaveformPlayground(props: AudioWaveformProps) {
  const handle = useRef<AudioWaveformHandle>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <div className="flex w-[min(28rem,90vw)] items-center gap-4 rounded-2xl bg-card p-4 smooth-shadow-ring-md">
      <button
        type="button"
        aria-label={playing ? "Pause" : "Play"}
        onClick={() => handle.current?.toggle()}
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105 active:scale-95"
      >
        {playing ? (
          <Pause aria-hidden="true" className="size-4 fill-current" />
        ) : (
          <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
        )}
      </button>
      <AudioWaveform
        ref={handle}
        {...props}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`h-12 flex-1 text-brand ${props.className ?? ""}`}
      />
    </div>
  );
}
