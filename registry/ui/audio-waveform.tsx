"use client";

import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  forwardRef,
} from "react";
import { cn } from "@/lib/utils";

export interface AudioWaveformHandle {
  play: () => Promise<void>;
  pause: () => void;
  toggle: () => Promise<void>;
  seek: (seconds: number) => void;
}

export interface AudioWaveformProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "onPlay" | "onPause" | "onProgress"
  > {
  /** URL of the audio source. If omitted, only the idle baseline renders and the ref methods are no-ops. */
  src?: string;
  /** Number of frequency bars to draw. Default `48`. */
  barCount?: number;
  /** Gap between bars in pixels. Default `3`. */
  gap?: number;
  /** Minimum bar height in pixels. Default `2`. */
  minHeight?: number;
  /** Multiplier on the normalised amplitude. Default `1`. */
  sensitivity?: number;
  /** Fill colour for bars. Any valid CSS colour. Default `currentColor`. */
  color?: string;
  /** Render mode — mirrored bars or a continuous waveform line. Default `"bars"`. */
  mode?: "bars" | "wave";
  /** Called when playback starts. */
  onPlay?: () => void;
  /** Called when playback pauses or ends. */
  onPause?: () => void;
  /** Called every animation frame with the current RMS amplitude (0–1). */
  onFrame?: (amplitude: number) => void;
  /**
   * Colour bars that have already played at full strength and the rest
   * dimmed, like a scrubber. Bars mode only. Default `true`.
   */
  showProgress?: boolean;
  /** Click or drag across the waveform to seek. Default `true`. */
  seekable?: boolean;
  /** Called as playback advances, with the current time and duration in seconds. */
  onProgress?: (currentTime: number, duration: number) => void;
}

/**
 * A live frequency/time-domain visualiser for an HTML audio source. At
 * rest it shows a waveform silhouette that doubles as a scrubber; while
 * playing, rounded bars follow the spectrum with a fast attack and slow
 * release so they breathe instead of flicker.
 *
 * Lazily constructs a shared `AudioContext` on first play — browsers
 * block it until a user gesture, so playback must be triggered from
 * a click or similar event. Supports both discrete mirrored bars and
 * a continuous waveform line.
 */
export const AudioWaveform = forwardRef<
  AudioWaveformHandle,
  AudioWaveformProps
>(function AudioWaveform(
  {
    src,
    barCount = 48,
    gap = 3,
    minHeight = 2,
    sensitivity = 1,
    color = "currentColor",
    mode = "bars",
    onPlay,
    onPause,
    onFrame,
    showProgress = true,
    seekable = true,
    onProgress,
    className,
    ...rest
  },
  ref,
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const dataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const timeDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const [playing, setPlaying] = useState(false);

  // Callbacks live in refs so inline handlers from the parent don't tear
  // down and rebuild the render loop on every render.
  const onFrameRef = useRef(onFrame);
  const onPlayRef = useRef(onPlay);
  const onPauseRef = useRef(onPause);
  const onProgressRef = useRef(onProgress);
  useEffect(() => {
    onProgressRef.current = onProgress;
    onFrameRef.current = onFrame;
    onPlayRef.current = onPlay;
    onPauseRef.current = onPause;
  });

  const ensureGraph = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!ctxRef.current) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AC();
      const source = ctx.createMediaElementSource(audio);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      ctxRef.current = ctx;
      analyserRef.current = analyser;
      sourceRef.current = source;
      dataRef.current = new Uint8Array(analyser.frequencyBinCount);
      timeDataRef.current = new Uint8Array(analyser.fftSize);
    }
    if (ctxRef.current.state === "suspended") {
      await ctxRef.current.resume();
    }
  }, []);

  // Browsers cap the number of live AudioContexts per page, so release
  // ours when the component goes away.
  useEffect(() => {
    return () => {
      sourceRef.current?.disconnect();
      analyserRef.current?.disconnect();
      void ctxRef.current?.close();
      ctxRef.current = null;
      analyserRef.current = null;
      sourceRef.current = null;
    };
  }, []);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    await ensureGraph();
    await audio.play();
  }, [ensureGraph]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) await play();
    else pause();
  }, [play, pause]);

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (audio) audio.currentTime = seconds;
  }, []);

  useImperativeHandle(ref, () => ({ play, pause, toggle, seek }), [
    play,
    pause,
    toggle,
    seek,
  ]);

  // While playing, redraw every frame; while idle, redraw only when
  // something changes (resize, seek) instead of spinning a loop.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;
    const audio = audioRef.current;

    let w = 0;
    let h = 0;
    let fill = "#ffffff";
    let raf = 0;
    // Smoothed per-bar levels: rise instantly, fall slowly.
    const levels = new Float32Array(barCount);
    const rest = restingShape(barCount);

    // Canvas can't resolve `currentColor` or CSS tokens like `text-brand`,
    // so read the element's computed colour on setup and resize rather
    // than forcing a style recalc every frame.
    const resolveColor = () => {
      fill =
        color === "currentColor"
          ? getComputedStyle(canvas).color || "#ffffff"
          : color;
    };

    const progress = () => {
      if (!audio || !showProgress) return null;
      const d = audio.duration;
      return Number.isFinite(d) && d > 0 ? audio.currentTime / d : null;
    };

    const drawBars = (height: (i: number) => number, idle: boolean) => {
      const slot = (w + gap) / barCount;
      const barW = Math.max(1, slot - gap);
      const radius = Math.min(barW / 2, 3);
      const p = progress();
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = fill;
      for (let i = 0; i < barCount; i++) {
        const bh = Math.max(minHeight, Math.min(h, height(i) * h));
        // With a known duration, played bars are solid and the rest dim;
        // without one, idle bars are dim and live bars solid.
        const played = p === null ? !idle : (i + 0.5) / barCount <= p;
        ctx2d.globalAlpha = played ? 1 : 0.28;
        ctx2d.beginPath();
        ctx2d.roundRect(i * slot, (h - bh) / 2, barW, bh, radius);
        ctx2d.fill();
      }
      ctx2d.globalAlpha = 1;
    };

    const drawIdle = () => {
      if (mode === "bars") {
        drawBars((i) => rest[i] * 0.85, true);
        return;
      }
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = fill;
      ctx2d.globalAlpha = 0.3;
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(0, h / 2);
      ctx2d.lineTo(w, h / 2);
      ctx2d.stroke();
      ctx2d.globalAlpha = 1;
    };

    const drawActive = () => {
      const analyser = analyserRef.current;
      const freq = dataRef.current;
      const time = timeDataRef.current;
      if (!analyser || !freq || !time) return;
      analyser.getByteFrequencyData(freq);
      analyser.getByteTimeDomainData(time);

      let sum = 0;
      for (let i = 0; i < freq.length; i++) sum += freq[i];
      onFrameRef.current?.(sum / (freq.length * 255));

      if (mode === "bars") {
        // The top quarter of the spectrum is near-silent for most music,
        // so spread the bars across the lower 75% of bins. Each bar takes
        // the peak of its slice, so any barCount maps cleanly.
        const usable = Math.floor(freq.length * 0.75);
        for (let i = 0; i < barCount; i++) {
          const from = Math.floor((i * usable) / barCount);
          const to = Math.max(
            from + 1,
            Math.floor(((i + 1) * usable) / barCount),
          );
          let peak = 0;
          for (let j = from; j < to; j++) if (freq[j] > peak) peak = freq[j];
          const target = Math.min(1, (peak / 255) * sensitivity);
          levels[i] =
            target > levels[i] ? target : levels[i] * 0.88 + target * 0.12;
        }
        // Keep a ghost of the silhouette under the live levels so quiet
        // passages never collapse into a flat line.
        drawBars((i) => Math.max(levels[i], rest[i] * 0.22), false);
      } else {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = fill;
        ctx2d.lineWidth = 1.75;
        ctx2d.lineJoin = "round";
        ctx2d.beginPath();
        const step = w / (time.length - 1);
        for (let i = 0; i < time.length; i++) {
          const v = (time[i] - 128) / 128;
          const y = h / 2 + v * (h / 2) * sensitivity;
          if (i === 0) ctx2d.moveTo(0, y);
          else ctx2d.lineTo(i * step, y);
        }
        ctx2d.stroke();
      }
    };

    const loop = () => {
      drawActive();
      raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      resolveColor();
      if (!playing) drawIdle();
    };

    const onTime = () => {
      if (audio)
        onProgressRef.current?.(audio.currentTime, audio.duration || 0);
      if (!playing) drawIdle();
    };

    const seekTo = (event: PointerEvent) => {
      if (!audio || !Number.isFinite(audio.duration)) return;
      const rect = canvas.getBoundingClientRect();
      const f = Math.min(
        1,
        Math.max(0, (event.clientX - rect.left) / rect.width),
      );
      audio.currentTime = f * audio.duration;
    };
    const onDown = (event: PointerEvent) => {
      canvas.setPointerCapture(event.pointerId);
      seekTo(event);
    };
    const onMove = (event: PointerEvent) => {
      if (canvas.hasPointerCapture(event.pointerId)) seekTo(event);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (playing) raf = requestAnimationFrame(loop);
    audio?.addEventListener("timeupdate", onTime);
    audio?.addEventListener("seeked", onTime);
    audio?.addEventListener("loadedmetadata", onTime);
    // A server-rendered <audio> can load its metadata before this runs, in
    // which case the event above has already fired.
    if (audio && audio.readyState >= HTMLMediaElement.HAVE_METADATA) onTime();
    if (seekable && audio) {
      canvas.addEventListener("pointerdown", onDown);
      canvas.addEventListener("pointermove", onMove);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      audio?.removeEventListener("timeupdate", onTime);
      audio?.removeEventListener("seeked", onTime);
      audio?.removeEventListener("loadedmetadata", onTime);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
    };
  }, [
    playing,
    mode,
    barCount,
    gap,
    minHeight,
    sensitivity,
    color,
    showProgress,
    seekable,
    src,
  ]);

  // Mirror the <audio> element's play state onto React state so idle vs
  // active rendering is controlled in one place.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onPlayEvt = () => {
      setPlaying(true);
      onPlayRef.current?.();
    };
    const onPauseEvt = () => {
      setPlaying(false);
      onPauseRef.current?.();
    };
    audio.addEventListener("play", onPlayEvt);
    audio.addEventListener("pause", onPauseEvt);
    audio.addEventListener("ended", onPauseEvt);
    return () => {
      audio.removeEventListener("play", onPlayEvt);
      audio.removeEventListener("pause", onPauseEvt);
      audio.removeEventListener("ended", onPauseEvt);
    };
  }, [src]);

  return (
    <div className={cn("relative h-24 w-full", className)} {...rest}>
      <canvas
        ref={canvasRef}
        className={cn(
          "block h-full w-full touch-none",
          seekable && src && "cursor-pointer",
        )}
      />
      {src && (
        <audio
          ref={audioRef}
          src={src}
          crossOrigin="anonymous"
          preload="metadata"
          className="hidden"
        />
      )}
    </div>
  );
});

/**
 * A deterministic, organic-looking silhouette for the resting state:
 * layered sines give phrase-like swells without randomness, so server and
 * client renders agree and the shape doesn't jump between mounts.
 */
function restingShape(count: number): Float32Array {
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const t = i / Math.max(1, count - 1);
    const swell = 0.55 + 0.45 * Math.sin(t * Math.PI * 1.15 + 0.4);
    const detail =
      0.5 +
      0.3 * Math.sin(i * 1.7) +
      0.2 * Math.sin(i * 0.61 + 1.3) * Math.cos(i * 2.3);
    out[i] = Math.min(1, Math.max(0.12, swell * detail));
  }
  return out;
}

export default AudioWaveform;
