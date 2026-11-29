"use client";
import React, {
  useId,
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
} from "motion/react";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Heart,
  Repeat,
  Repeat1,
  Shuffle,
  Volume2,
  VolumeX,
  List,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  artwork: string;
  duration: number;
  url?: string;
}

export interface MusicPlayerProps {
  currentTrack?: Track;
  queue?: Track[];
  currentIndex?: number;
  className?: string;
  autoPlay?: boolean;
  showEqualizer?: boolean;
  /**
   * Color used for "active" states — the played part of the waveform, the
   * equalizer bars, shuffle/repeat/queue toggles and the active queue row.
   * Left unset, it is taken from the current track's artwork (falling back to
   * the theme's foreground color until the artwork loads, or if it can't be
   * read). Pass a hex/hsl value (e.g. a neon accent) to brand it.
   */
  accentColor?: string;
  onPlayPause?: (isPlaying: boolean) => void;
  onTimeChange?: (time: number) => void;
  onTrackEnd?: () => void;
  onTrackChange?: (track: Track, index: number) => void;
  onVolumeChange?: (volume: number) => void;
}

const defaultTrack: Track = {
  id: "default",
  title: "Sample Track",
  artist: "Sample Artist",
  artwork:
    "https://images.unsplash.com/photo-1760925897293-feeaf8165324?q=80&w=800",
  duration: 180,
};

const morphTransition = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
};

// Only the @keyframes — injected once into <head> below rather than as an
// inline <style> tag, so mounting N players doesn't create N duplicate
// <style> nodes.
const waveKeyframes = `
@keyframes nyxWave0 { 0%,100%{height:4px} 25%{height:14px} 50%{height:8px} 75%{height:12px} }
@keyframes nyxWave1 { 0%,100%{height:14px} 25%{height:8px} 50%{height:12px} 75%{height:4px} }
@keyframes nyxWave2 { 0%,100%{height:8px} 25%{height:12px} 50%{height:4px} 75%{height:14px} }
@keyframes nyxWave3 { 0%,100%{height:12px} 25%{height:4px} 50%{height:14px} 75%{height:8px} }
`;

// Lets the shared-layout play button (and anything else that needs it)
// animate with layoutId/whileTap while still being a real shadcn Button.
const MotionButton = motion.create(Button);

const WaveBars = ({
  playing,
  color = "currentColor",
  height = 14,
}: {
  playing: boolean;
  color?: string;
  height?: number;
}) => (
  <div className="flex items-end gap-0.5" style={{ height }} aria-hidden="true">
    {[0, 1, 2, 3].map((i) => (
      <div
        key={i}
        className="w-0.5 rounded-sm"
        style={{
          backgroundColor: color,
          height,
          animation: `nyxWave${i} 1s ease-in-out infinite`,
          animationDelay: `${i * 0.2}s`,
          animationPlayState: playing ? "running" : "paused",
        }}
      />
    ))}
  </div>
);

const formatTime = (s: number) => {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec < 10 ? "0" + sec : sec}`;
};

/** The cover slides out the way you skipped, and the next slides in behind it. */
const coverSlide = {
  enter: (d: number) => ({ x: `${d * 100}%`, opacity: 0.4 }),
  center: { x: "0%", opacity: 1 },
  exit: (d: number) => ({ x: `${d * -100}%`, opacity: 0.4 }),
};
const coverSlideTransition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1] as const,
};
// The audio fades out before a track change and back in after it (seconds).
const FADE_OUT = 0.28;
const FADE_IN = 0.38;

type RGB = [number, number, number];

/**
 * Web Audio can only read a cross-origin file the server allows with CORS;
 * routed through an AudioContext without it, the track goes silent. So the
 * audio-reactive parts (live bars, glow, crossfades) only switch on for
 * same-origin audio. Anything else plays exactly as a plain <audio> would.
 */
const isSameOrigin = (url: string) => {
  try {
    return new URL(url, window.location.href).origin === window.location.origin;
  } catch {
    return false;
  }
};

const peakCache = new Map<string, Promise<number[]>>();

/**
 * The track's waveform: the file is fetched and decoded once, split into
 * `bins` slices, and each slice's loudest sample kept (0 to 1). Resolves to
 * [] if the file can't be fetched or decoded, which draws a flat waveform.
 */
function loadPeaks(url: string, bins = 96): Promise<number[]> {
  const key = `${url}#${bins}`;
  let p = peakCache.get(key);
  if (!p) {
    p = fetch(url)
      .then((r) => r.arrayBuffer())
      .then((buf) => new OfflineAudioContext(1, 1, 44100).decodeAudioData(buf))
      .then((audio) => {
        const data = audio.getChannelData(0);
        const step = Math.floor(data.length / bins);
        const peaks: number[] = [];
        for (let i = 0; i < bins; i++) {
          let max = 0;
          for (let j = i * step; j < (i + 1) * step; j += 16)
            max = Math.max(max, Math.abs(data[j]));
          peaks.push(max);
        }
        const top = Math.max(...peaks) || 1;
        return peaks.map((v) => v / top);
      })
      .catch(() => []);
    peakCache.set(key, p);
  }
  return p;
}

const colourCache = new Map<string, Promise<RGB | null>>();

/**
 * The artwork's dominant colour. The image is shrunk to 24×24, its pixels
 * sorted into twelve hue buckets weighted by how vivid they are (greys and
 * near-black or near-white count for nothing), and the heaviest bucket's
 * average lifted until it reads on a dark card. Resolves to null if the image
 * has no vivid colour or can't be read (e.g. a remote image without CORS).
 */
function colourOf(src: string): Promise<RGB | null> {
  let p = colourCache.get(src);
  if (!p) {
    p = new Promise<RGB | null>((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const c = document.createElement("canvas");
          c.width = c.height = 24;
          const ctx = c.getContext("2d", { willReadFrequently: true });
          if (!ctx) return resolve(null);
          ctx.drawImage(img, 0, 0, 24, 24);
          const px = ctx.getImageData(0, 0, 24, 24).data;
          const buckets = Array.from({ length: 12 }, () => ({
            w: 0,
            r: 0,
            g: 0,
            b: 0,
          }));
          for (let i = 0; i < px.length; i += 4) {
            const [r, g, b] = [px[i], px[i + 1], px[i + 2]];
            const max = Math.max(r, g, b);
            const min = Math.min(r, g, b);
            const sat = max ? (max - min) / max : 0;
            const val = max / 255;
            const w = val > 0.12 && val < 0.97 ? sat * sat * val : 0;
            if (!w) continue;
            const d = max - min || 1;
            const h =
              max === r
                ? ((g - b) / d) % 6
                : max === g
                  ? (b - r) / d + 2
                  : (r - g) / d + 4;
            const k =
              buckets[Math.floor((((h * 60 + 360) % 360) / 360) * 12) % 12];
            k.w += w;
            k.r += r * w;
            k.g += g * w;
            k.b += b * w;
          }
          const best = buckets.reduce((a, b) => (b.w > a.w ? b : a));
          if (!best.w) return resolve(null);
          let rgb: RGB = [best.r / best.w, best.g / best.w, best.b / best.w];
          const lum =
            (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
          if (lum < 0.45) {
            const f = 0.45 / Math.max(lum, 0.05);
            rgb = rgb.map((v) => Math.min(255, v * f)) as RGB;
          }
          resolve(rgb.map(Math.round) as RGB);
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
    colourCache.set(src, p);
  }
  return p;
}

/**
 * Bars that move with the music: each frame reads the analyser's frequency
 * bins, groups them on a log scale (so the bass doesn't take every bar), and
 * eases each bar towards its new height, quickly up and slowly down.
 */
const Spectrum = ({
  analyser,
  playing,
  bars = 4,
  height = 12,
  color,
  className = "w-[14px]",
}: {
  analyser: AnalyserNode;
  playing: boolean;
  bars?: number;
  height?: number;
  color: string;
  className?: string;
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    // A canvas can't paint with a CSS variable, so read the resolved colour
    // back from the canvas element's own `color`.
    const fill = getComputedStyle(canvas).color;
    const dpr = window.devicePixelRatio || 1;
    const levels = new Float32Array(bars);
    const data = new Uint8Array(analyser.frequencyBinCount);
    let raf = 0;
    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      // Not laid out yet: try again next frame.
      if (w < bars * 2 || h <= 0) {
        raf = requestAnimationFrame(draw);
        return;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (playing) analyser.getByteFrequencyData(data);
      const gap = bars > 6 ? 2 : 1.5;
      const bw = (w - gap * (bars - 1)) / bars;
      for (let i = 0; i < bars; i++) {
        let target = 0.12;
        if (playing) {
          const n = data.length * 0.7;
          const a = Math.floor(Math.pow(n, i / bars));
          const b = Math.max(a + 1, Math.floor(Math.pow(n, (i + 1) / bars)));
          let sum = 0;
          for (let j = a; j < b; j++) sum += data[j];
          target = Math.max(0.12, sum / (b - a) / 255);
        }
        levels[i] += (target - levels[i]) * (target > levels[i] ? 0.5 : 0.12);
        const bh = Math.max(2, levels[i] * h);
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.roundRect(
          i * (bw + gap),
          h - bh,
          bw,
          bh,
          Math.max(0, Math.min(1.5, bw / 2)),
        );
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [analyser, playing, bars, color]);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn("block", className)}
      style={{ height, color }}
    />
  );
};

/** Live bars when the audio can be read, the animated CSS bars otherwise. */
const Equalizer = ({
  analyser,
  playing,
  color,
  height,
}: {
  analyser: AnalyserNode | null;
  playing: boolean;
  color: string;
  height: number;
}) =>
  analyser ? (
    <Spectrum
      analyser={analyser}
      playing={playing}
      height={height}
      color={color}
    />
  ) : (
    <WaveBars playing={playing} color={color} height={height} />
  );

/**
 * The track's waveform as the seek bar: the played part in the accent, drag
 * anywhere to seek. Before the waveform loads (or in simulated mode) it shows
 * a flat row of bars.
 */
const Waveform = ({
  peaks,
  progress,
  color,
  height = 26,
  onSeek,
  onScrub,
  valueMax,
  valueNow,
  valueText,
}: {
  peaks: number[];
  progress: number;
  color: string;
  height?: number;
  onSeek: (p: number) => void;
  onScrub: (p: number | null) => void;
  valueMax: number;
  valueNow: number;
  valueText: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const at = (x: number) => {
    const r = ref.current!.getBoundingClientRect();
    return Math.max(0, Math.min(1, (x - r.left) / r.width));
  };
  const n = peaks.length || 96;
  return (
    // ←/→ seeking comes from the player's own keyboard shortcuts.
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label="Seek"
      aria-valuemin={0}
      aria-valuemax={valueMax}
      aria-valuenow={valueNow}
      aria-valuetext={valueText}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        onSeek(at(e.clientX));
      }}
      onPointerMove={(e) => {
        onScrub(at(e.clientX));
        if (dragging.current) onSeek(at(e.clientX));
      }}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      onPointerLeave={() => !dragging.current && onScrub(null)}
      className="relative flex w-full cursor-pointer touch-none items-center gap-[2px] outline-none"
      style={{ height }}
    >
      {Array.from({ length: n }, (_, i) => {
        const v = peaks.length ? peaks[i] : 0.12;
        const played = (i + 0.5) / n <= progress;
        return (
          <span
            key={i}
            className="flex-1 rounded-full transition-[height] duration-300"
            style={{
              height: `${Math.max(10, v * 100)}%`,
              backgroundColor: played
                ? color
                : "color-mix(in oklab, var(--foreground) 16%, transparent)",
            }}
          />
        );
      })}
    </div>
  );
};

/** The bass right now: the lowest eight frequency bands, averaged, 0 to 1. */
const readBass = (analyser: AnalyserNode, data: Uint8Array<ArrayBuffer>) => {
  analyser.getByteFrequencyData(data);
  let sum = 0;
  for (let i = 0; i < 8; i++) sum += data[i];
  return sum / 8 / 255;
};

/**
 * A glow in the cover's colour that only shows while music plays, and moves
 * with its beat. Loudness alone won't do: a bass-heavy track is loud all the
 * time, and the glow would sit at full. So it keeps a slow running average of
 * the bass and reacts to how far each moment rises above it, the hits. The
 * level rises fast and falls slowly; paused, it fades away and stops drawing.
 */
const MusicGlow = ({
  analyser,
  playing,
  rgb,
}: {
  analyser: AnalyserNode | null;
  playing: boolean;
  rgb: RGB | null;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const level = useRef(0);
  const average = useRef(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || !rgb || !analyser) return;
    const data = new Uint8Array(analyser.frequencyBinCount);
    let raf = 0;
    const draw = () => {
      let target = 0;
      if (playing) {
        const bass = readBass(analyser, data);
        average.current += (bass - average.current) * 0.02;
        const hit = Math.max(0, Math.min(1, (bass - average.current) * 5));
        target = 0.3 + 0.7 * hit; // a low glow while playing, swelling on each hit
      }
      level.current +=
        (target - level.current) * (target > level.current ? 0.3 : 0.06);
      const v = level.current;
      el.style.opacity = String(Math.min(0.7, v));
      el.style.background = `radial-gradient(${60 + v * 20}% ${30 + v * 18}% at 50% 100%, rgb(${rgb.join(" ")} / ${0.08 + v * 0.18}), transparent 75%)`;
      // Keep drawing while playing, or until the glow has faded out.
      if (playing || v > 0.005) raf = requestAnimationFrame(draw);
      else el.style.opacity = "0";
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [analyser, playing, rgb]);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ opacity: 0 }}
    />
  );
};

const LIKE_BURST_PAIRS = 7;
const LIKE_BURST_COLORS = [
  "#f43f5e",
  "#fb7185",
  "#f59e0b",
  "#a78bfa",
  "#38bdf8",
  "#34d399",
  "#f472b6",
];

/**
 * A heart that celebrates being liked: it pops in from small on a bouncy
 * spring, a ring expands behind it and thins out, and seven pairs of dots fly
 * out in a circle. Unliking just eases it back. The burst only plays on the
 * change to liked, never on mount, and never under reduced motion.
 */
const LikeHeart = ({ liked, size = 14 }: { liked: boolean; size?: number }) => {
  const reduce = useReducedMotion();
  const [burst, setBurst] = useState(0);
  const was = useRef(liked);
  useEffect(() => {
    if (liked && !was.current && !reduce) setBurst((b) => b + 1);
    was.current = liked;
  }, [liked, reduce]);

  return (
    <span
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {/* Its own presence: the heart sits under the player's AnimatePresence
          with initial={false}, which Motion passes down to anything that
          mounts inside it later, so the burst would start at its end and never
          be seen. A fresh AnimatePresence here resets that. */}
      <AnimatePresence>
        {burst > 0 && (
          <span
            key={burst}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {/* the ring */}
            <motion.span
              className="absolute rounded-full border-solid"
              style={{
                width: size * 2,
                height: size * 2,
                borderColor: "#f43f5e",
              }}
              initial={{ scale: 0.2, opacity: 1, borderWidth: size * 0.5 }}
              animate={{ scale: 1.4, opacity: 0, borderWidth: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* the dots: a big one and a small one at each angle */}
            {Array.from({ length: LIKE_BURST_PAIRS }, (_, i) => {
              const a = (i / LIKE_BURST_PAIRS) * Math.PI * 2 - Math.PI / 2;
              return [0, 1].map((k) => {
                const angle = a + (k ? 0.32 : 0);
                const r = size * (k ? 1.35 : 1.6);
                const d = Math.max(2, size * (k ? 0.2 : 0.28));
                return (
                  <motion.span
                    key={`${i}-${k}`}
                    className="absolute rounded-full"
                    style={{
                      width: d,
                      height: d,
                      background:
                        LIKE_BURST_COLORS[
                          (i + k * 3) % LIKE_BURST_COLORS.length
                        ],
                    }}
                    initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                    animate={{
                      x: Math.cos(angle) * r,
                      y: Math.sin(angle) * r,
                      scale: [0, 1, 0.4],
                      opacity: [1, 1, 0],
                    }}
                    transition={{
                      duration: 0.65,
                      delay: 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                );
              });
            })}
          </span>
        )}
      </AnimatePresence>
      {/* The heart, in a presence of its own: popLayout lifts the old heart
          out of the layout the moment it's swapped, so two never sit side by
          side. */}
      <AnimatePresence mode="popLayout">
        <motion.span
          key={liked ? `on-${burst}` : "off"}
          className="relative block"
          initial={liked && !reduce ? { scale: 0.2 } : { scale: 0.85 }}
          animate={{ scale: 1 }}
          transition={
            liked
              ? { type: "spring", stiffness: 520, damping: 11, delay: 0.08 }
              : { duration: 0.18 }
          }
        >
          <Heart
            className={
              liked ? "fill-rose-500 text-rose-500" : "text-foreground"
            }
            style={{ width: size, height: size }}
          />
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

export const MusicPlayer = ({
  currentTrack,
  queue = [],
  currentIndex = 0,
  className = "",
  autoPlay = false,
  showEqualizer = true,
  accentColor,
  onPlayPause,
  onTimeChange,
  onTrackEnd,
  onTrackChange,
  onVolumeChange,
}: MusicPlayerProps) => {
  const uid = useId();
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(75);
  const [isMuted, setIsMuted] = useState(false);
  const [liked, setLiked] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState<"off" | "all" | "one">("off");
  const [mounted, setMounted] = useState(false);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const [hoverTime, setHoverTime] = useState<number | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(currentIndex);
  // The audio graph, the waveform, the cover's colour and which way we skipped.
  const graphRef = useRef<{
    el: HTMLAudioElement;
    ctx: AudioContext;
    gain: GainNode;
  } | null>(null);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [peaks, setPeaks] = useState<number[]>([]);
  const [coverRgb, setCoverRgb] = useState<RGB | null>(null);
  const [direction, setDirection] = useState(1);
  // The current state's height, so the player's own height can ease between
  // the pill and the card.
  const shellRef = useRef<HTMLDivElement>(null);
  const [shellHeight, setShellHeight] = useState<number | "auto">("auto");
  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setShellHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [isCollapsed, mounted]);
  const volumeRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const simTimeRef = useRef(0);
  const isDraggingVolumeRef = useRef(false);
  const isHoveringVolumeRef = useRef(false);

  const track =
    queue.length > 0
      ? (queue[activeIndex] ?? currentTrack ?? defaultTrack)
      : (currentTrack ?? defaultTrack);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Inject the waveform keyframes once globally, regardless of how many
  // <MusicPlayer /> instances end up on the page.
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.getElementById("nyx-music-player-keyframes")) return;
    const style = document.createElement("style");
    style.id = "nyx-music-player-keyframes";
    style.textContent = waveKeyframes;
    document.head.appendChild(style);
  }, []);

  // The waveform and the cover's colour for the current track.
  useEffect(() => {
    let live = true;
    if (track.url && isSameOrigin(track.url))
      loadPeaks(track.url).then((p) => live && setPeaks(p));
    else setPeaks([]);
    colourOf(track.artwork).then((c) => live && setCoverRgb(c));
    return () => {
      live = false;
    };
  }, [track.url, track.artwork]);

  // element → gain (for fades) → analyser → speakers, built on the first play,
  // since browsers only start audio after a gesture. Same-origin audio only:
  // see isSameOrigin.
  const ensureGraph = useCallback(() => {
    const el = audioRef.current;
    if (!el || !el.currentSrc || !isSameOrigin(el.currentSrc)) return null;
    if (graphRef.current?.el === el) return graphRef.current;
    // The <audio> element was replaced (a track without a url came between):
    // drop the old graph and build one for the new element.
    graphRef.current?.ctx.close().catch(() => {});
    try {
      const ctx = new AudioContext();
      const source = ctx.createMediaElementSource(el);
      const gain = ctx.createGain();
      const an = ctx.createAnalyser();
      an.fftSize = 256;
      an.smoothingTimeConstant = 0.78;
      source.connect(gain).connect(an).connect(ctx.destination);
      graphRef.current = { el, ctx, gain };
      setAnalyser(an);
    } catch {
      graphRef.current = null;
      setAnalyser(null);
    }
    return graphRef.current;
  }, []);

  // Close the audio graph with the player.
  useEffect(
    () => () => {
      graphRef.current?.ctx.close().catch(() => {});
    },
    [],
  );

  const fadeTo = (value: number, seconds: number) => {
    const g = graphRef.current;
    if (!g) return;
    const now = g.ctx.currentTime;
    g.gain.gain.cancelScheduledValues(now);
    g.gain.gain.setValueAtTime(g.gain.gain.value, now);
    g.gain.gain.linearRampToValueAtTime(value, now + seconds);
  };

  const hasAudio = !!track.url;
  const audioUrl = track.url;

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (audio && track.url) {
      if (audio.paused) {
        const g = ensureGraph();
        if (g?.ctx.state === "suspended") g.ctx.resume();
        audio.play().catch(() => {});
        setIsPlaying(true);
        onPlayPause?.(true);
      } else {
        audio.pause();
        setIsPlaying(false);
        onPlayPause?.(false);
      }
    } else {
      setIsPlaying((p) => {
        onPlayPause?.(!p);
        return !p;
      });
    }
  }, [onPlayPause, track.url, ensureGraph]);

  const resetTime = useCallback(() => {
    simTimeRef.current = 0;
    setCurrentTime(0);
  }, []);

  const handleTrackEnd = useCallback(() => {
    if (repeatMode === "one") {
      const audio = audioRef.current;
      if (audio && track.url) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      }
      resetTime();
      return;
    }
    if (repeatMode === "all" || activeIndex < queue.length - 1) {
      const next = activeIndex + 1 >= queue.length ? 0 : activeIndex + 1;
      setDirection(1);
      setActiveIndex(next);
      resetTime();
      onTrackChange?.(queue[next], next);
    } else {
      setIsPlaying(false);
    }
    onTrackEnd?.();
  }, [
    repeatMode,
    activeIndex,
    queue,
    track.url,
    onTrackChange,
    onTrackEnd,
    resetTime,
  ]);

  // Sync real audio element events when url-based playback is used
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;

    const onTimeUpdate = () => {
      // Keep simTimeRef paired with currentTime everywhere — future logic
      // must never read one while the other is stale.
      simTimeRef.current = audio.currentTime;
      setCurrentTime(audio.currentTime);
      onTimeChange?.(audio.currentTime);
    };
    const onEnded = () => handleTrackEnd();
    const onLoadedMetadata = () => {
      if (isPlaying) audio.play().catch(() => {});
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
    };
  }, [audioUrl, isPlaying, onTimeChange, handleTrackEnd]);

  // Sync volume to audio element
  useEffect(() => {
    if (audioRef.current && audioUrl) {
      const ev = isMuted ? 0 : volume;
      audioRef.current.volume = ev / 100;
      audioRef.current.muted = isMuted;
    }
  }, [volume, isMuted, audioUrl]);

  // Reset time when track changes
  useEffect(() => {
    if (audioRef.current && audioUrl) {
      audioRef.current.currentTime = 0;
    }
    if (!audioUrl) {
      resetTime();
    }
  }, [audioUrl, resetTime]);

  // Keyboard shortcuts — only active while the player itself has focus, so
  // the page can still scroll and text fields can still receive keys.
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        (target instanceof HTMLElement && target.isContentEditable)
      )
        return;
      const container = containerRef.current;
      if (
        !container ||
        !(target instanceof Node) ||
        !(container === target || container.contains(target))
      )
        return;
      switch (e.code) {
        case "Space":
          e.preventDefault();
          togglePlay();
          break;
        case "ArrowLeft":
          e.preventDefault();
          setCurrentTime((p) => {
            const t = Math.max(0, p - 10);
            simTimeRef.current = t;
            if (audioRef.current && track.url) audioRef.current.currentTime = t;
            return t;
          });
          break;
        case "ArrowRight":
          e.preventDefault();
          setCurrentTime((p) => {
            const t = Math.min(track.duration, p + 10);
            simTimeRef.current = t;
            if (audioRef.current && track.url) audioRef.current.currentTime = t;
            return t;
          });
          break;
        case "ArrowUp":
          e.preventDefault();
          setVolume((p) => Math.min(100, p + 10));
          break;
        case "ArrowDown":
          e.preventDefault();
          setVolume((p) => Math.max(0, p - 10));
          break;
      }
    };
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [track.duration, track.url, togglePlay]);

  // Time progression (only for simulated playback — real audio uses timeupdate event)
  useEffect(() => {
    if (!isPlaying || hasAudio) return;
    const interval = setInterval(() => {
      // Side effects (callbacks + track-end handling) stay outside the state
      // updater — updaters must be pure and StrictMode would double-run them.
      const next = simTimeRef.current + 1;
      if (simTimeRef.current >= track.duration) {
        handleTrackEnd();
        return;
      }
      simTimeRef.current = next;
      setCurrentTime(next);
      onTimeChange?.(next);
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, hasAudio, track.duration, onTimeChange, handleTrackEnd]);

  const seekFraction = (pct: number) => {
    const t = Math.floor(track.duration * pct);
    simTimeRef.current = t;
    setCurrentTime(t);
    if (audioRef.current && track.url) audioRef.current.currentTime = t;
    onTimeChange?.(t);
  };

  const toggleMute = () => {
    setIsMuted((m) => {
      onVolumeChange?.(m ? volume : 0);
      return !m;
    });
  };

  const seekVolumeFromClientY = useCallback(
    (clientY: number) => {
      if (!volumeRef.current) return;
      const { top, height } = volumeRef.current.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, 1 - (clientY - top) / height));
      const v = Math.round(pct * 100);
      setVolume(v);
      setIsMuted(v === 0);
      onVolumeChange?.(v);
    },
    [onVolumeChange],
  );

  const handleVolumePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingVolumeRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    seekVolumeFromClientY(e.clientY);
  };

  const handleVolumePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingVolumeRef.current) seekVolumeFromClientY(e.clientY);
  };

  const handleVolumePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingVolumeRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  // The volume popover closes by itself 2.5s after it was last touched, never
  // mid-drag or while the pointer is on it. (The Popover already closes on a
  // click outside and on Escape.)
  useEffect(() => {
    if (!showVolumeSlider) return;
    let timer = 0;
    const arm = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (isDraggingVolumeRef.current || isHoveringVolumeRef.current) arm();
        else setShowVolumeSlider(false);
      }, 2500);
    };
    arm();
    return () => window.clearTimeout(timer);
    // re-armed whenever the volume or mute changes, so using it keeps it open
  }, [showVolumeSlider, volume, isMuted]);

  // Collapsing the player closes it too.
  useEffect(() => {
    if (isCollapsed) setShowVolumeSlider(false);
  }, [isCollapsed]);

  const toggleRepeat = () => {
    const modes: ("off" | "all" | "one")[] = ["off", "all", "one"];
    setRepeatMode(modes[(modes.indexOf(repeatMode) + 1) % modes.length]);
  };

  /** Fade out, swap the source while it's silent, fade back in. */
  const changeTrack = (next: number, dir: number) => {
    setDirection(dir);
    const swap = () => {
      setActiveIndex(next);
      resetTime();
      onTrackChange?.(queue[next], next);
    };
    const audio = audioRef.current;
    if (graphRef.current && audio && !audio.paused) {
      fadeTo(0, FADE_OUT);
      window.setTimeout(() => {
        swap();
        fadeTo(1, FADE_IN);
      }, FADE_OUT * 1000);
    } else swap();
  };

  const skipTrack = (dir: "next" | "prev") => {
    if (!queue.length) return;
    let next: number;
    if (isShuffled && queue.length > 1) {
      // Exclude the current track so shuffle can't immediately repeat it.
      const candidates = queue
        .map((_, i) => i)
        .filter((i) => i !== activeIndex);
      next = candidates[Math.floor(Math.random() * candidates.length)];
    } else if (dir === "next") {
      next = (activeIndex + 1) % queue.length;
    } else {
      next = activeIndex === 0 ? queue.length - 1 : activeIndex - 1;
    }
    changeTrack(next, dir === "next" ? 1 : -1);
  };

  const selectFromQueue = (_t: Track, i: number) => {
    changeTrack(i, i >= activeIndex ? 1 : -1);
    setShowQueue(false);
  };

  const progress = useMemo(
    () => (track.duration ? (currentTime / track.duration) * 100 : 0),
    [currentTime, track.duration],
  );

  if (!mounted) return null;

  const effectiveVolume = isMuted ? 0 : volume;
  const accent =
    accentColor ??
    (coverRgb ? `rgb(${coverRgb.join(" ")})` : "var(--foreground)");
  const repeatLabel =
    repeatMode === "one"
      ? "Repeat one"
      : repeatMode === "all"
        ? "Repeat all"
        : "Repeat off";

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Music player"
      tabIndex={0}
      className={cn("relative w-full max-w-[20rem] mx-auto", className)}
    >
      {track.url && (
        <audio
          ref={audioRef}
          src={track.url}
          preload="metadata"
          className="hidden"
        />
      )}

      <MotionConfig transition={morphTransition}>
        <motion.div
          className="relative"
          initial={false}
          animate={{ height: shellHeight }}
          transition={morphTransition}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {isCollapsed ? (
              /* ===== Collapsed: compact pill bar ===== */
              <motion.div
                key="collapsed"
                ref={shellRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
                className="rounded-2xl bg-card ring-1 ring-border backdrop-blur-2xl"
              >
                <div className="flex items-center gap-3 p-2.5">
                  {/* Thumbnail — morphs into artwork (wrapper fixes img layoutId distortion) */}
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setIsCollapsed(false)}
                    aria-label="Expand player"
                    className="relative h-12 w-12 flex-shrink-0"
                  >
                    {/* The radius lives on the morphing element as a style,
                        so Motion animates it instead of stretching it. */}
                    <motion.div
                      layoutId={`artwork-${uid}`}
                      transition={morphTransition}
                      className="absolute inset-0 overflow-hidden ring-1 ring-border"
                      style={{ borderRadius: 8 }}
                    >
                      <AnimatePresence initial={false} custom={direction}>
                        <motion.img
                          key={track.id}
                          src={track.artwork}
                          alt={track.title}
                          custom={direction}
                          variants={coverSlide}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={coverSlideTransition}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </AnimatePresence>
                    </motion.div>
                  </motion.button>

                  {/* Title + artist — morphs into track info */}
                  <motion.button
                    layoutId={`track-info-${uid}`}
                    layout="position"
                    transition={morphTransition}
                    onClick={() => setIsCollapsed(false)}
                    aria-label="Expand player"
                    className="flex min-w-0 flex-1 flex-col text-left"
                  >
                    <span className="flex items-center gap-2 truncate text-sm font-semibold text-foreground">
                      <span className="truncate">{track.title}</span>
                      {isPlaying && showEqualizer && (
                        <span className="flex-shrink-0">
                          <Equalizer
                            analyser={analyser}
                            playing={isPlaying}
                            color={accent}
                            height={10}
                          />
                        </span>
                      )}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {track.artist}
                    </span>
                  </motion.button>

                  {/* Mini progress */}
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="text-[10px] tabular-nums text-muted-foreground/60">
                      {formatTime(currentTime)}
                    </span>
                    <div className="h-1 w-12 overflow-hidden rounded-full bg-muted-foreground/15">
                      <div
                        className="h-full rounded-full bg-foreground"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Play/pause — morphs into dock play button */}
                  <MotionButton
                    layoutId={`play-btn-${uid}`}
                    transition={morphTransition}
                    whileTap={{ scale: 0.9 }}
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause" : "Play"}
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 flex-shrink-0 rounded-full bg-primary-foreground text-primary ring-1 ring-border hover:bg-primary-foreground/90"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-primary" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4 fill-primary" />
                    )}
                  </MotionButton>

                  {/* Expand */}
                  <MotionButton
                    whileTap={{ scale: 0.9 }}
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsCollapsed(false)}
                    aria-label="Expand player"
                    className="h-8 w-8 flex-shrink-0 rounded-full text-muted-foreground hover:bg-muted-foreground/10 hover:text-foreground"
                  >
                    <ChevronUp className="h-4 w-4" />
                  </MotionButton>
                </div>
              </motion.div>
            ) : (
              /* ===== Expanded: immersive card ===== */
              <motion.div
                key="expanded"
                ref={shellRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
              >
                <div className="relative overflow-hidden rounded-[2rem] bg-card p-3 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] ring-1 ring-border">
                  {/* The cover's colour, glowing with the music while it plays. */}
                  <MusicGlow
                    analyser={analyser}
                    playing={isPlaying}
                    rgb={coverRgb}
                  />
                  {/* ===== Artwork — image appears fully ===== */}
                  <div
                    className="relative aspect-square w-full overflow-hidden rounded-[1.5rem]"
                    style={{
                      boxShadow:
                        "rgba(255, 255, 255, 0.1) 0px 0px 0.1px 0px inset, rgba(255, 255, 255, 0.11) 0px 1px 1px 0px inset, rgb(0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.31) 0px 1px 2px 0px",
                    }}
                  >
                    <motion.div
                      layoutId={`artwork-${uid}`}
                      transition={morphTransition}
                      className="absolute inset-0 overflow-hidden"
                      style={{ borderRadius: 24 }}
                    >
                      <AnimatePresence initial={false} custom={direction}>
                        <motion.img
                          key={track.id}
                          src={track.artwork}
                          alt={`${track.title} by ${track.artist}`}
                          custom={direction}
                          variants={coverSlide}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={coverSlideTransition}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </AnimatePresence>
                    </motion.div>

                    {/* Bottom scrim for text legibility */}
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent" />

                    {/* Top bar: collapse + volume */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <MotionButton
                        whileTap={{ scale: 0.9 }}
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsCollapsed(true)}
                        aria-label="Collapse player"
                        className="h-8 w-8 rounded-full bg-white/10 text-white backdrop-blur-md ring-1 ring-white/20 hover:bg-white/20"
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </MotionButton>

                      {/* Volume trigger + popover */}
                      <Popover
                        open={showVolumeSlider}
                        onOpenChange={setShowVolumeSlider}
                      >
                        <PopoverTrigger asChild>
                          <Button
                            onPointerEnter={() =>
                              (isHoveringVolumeRef.current = true)
                            }
                            onPointerLeave={() =>
                              (isHoveringVolumeRef.current = false)
                            }
                            variant="ghost"
                            size="icon"
                            aria-label="Adjust volume"
                            className="h-8 w-8 rounded-full bg-white/10 text-white backdrop-blur-md ring-1 ring-white/20 hover:bg-white/20"
                          >
                            {effectiveVolume === 0 ? (
                              <VolumeX className="h-4 w-4" />
                            ) : (
                              <Volume2 className="h-4 w-4" />
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent
                          side="bottom"
                          align="end"
                          className="z-40 w-auto rounded-2xl border-border bg-primary/40 p-3 backdrop-blur-2xl"
                          onPointerEnter={() =>
                            (isHoveringVolumeRef.current = true)
                          }
                          onPointerLeave={() =>
                            (isHoveringVolumeRef.current = false)
                          }
                        >
                          <div className="flex flex-col items-center gap-2">
                            <span className="text-xs tabular-nums text-background">
                              {effectiveVolume}
                            </span>
                            <div
                              ref={volumeRef}
                              role="slider"
                              tabIndex={0}
                              aria-label="Volume"
                              aria-orientation="vertical"
                              aria-valuemin={0}
                              aria-valuemax={100}
                              aria-valuenow={effectiveVolume}
                              onPointerDown={handleVolumePointerDown}
                              onPointerMove={handleVolumePointerMove}
                              onPointerUp={handleVolumePointerUp}
                              // a drag ends however the pointer goes (a cancelled
                              // touch, a lost capture), so the popover can't be
                              // left thinking it's still being dragged
                              onPointerCancel={() =>
                                (isDraggingVolumeRef.current = false)
                              }
                              onLostPointerCapture={() =>
                                (isDraggingVolumeRef.current = false)
                              }
                              className="relative h-24 w-2 cursor-pointer touch-none rounded-full bg-background/20"
                            >
                              <div
                                className="absolute bottom-0 w-full rounded-full bg-background"
                                style={{ height: `${effectiveVolume}%` }}
                              />
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={toggleMute}
                              aria-label={isMuted ? "Unmute" : "Mute"}
                              className="h-6 w-6 text-background hover:bg-white/10"
                            >
                              {effectiveVolume === 0 ? (
                                <VolumeX className="h-3.5 w-3.5" />
                              ) : (
                                <Volume2 className="h-3.5 w-3.5" />
                              )}
                            </Button>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>

                    {/* Track info — overlaid on cover */}
                    <motion.div
                      layoutId={`track-info-${uid}`}
                      layout="position"
                      transition={morphTransition}
                      aria-live="polite"
                      aria-atomic="true"
                      className="absolute bottom-4 left-4 right-4"
                    >
                      <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-white drop-shadow-lg">
                        <span className="truncate">{track.title}</span>
                        {isPlaying && showEqualizer && (
                          <span className="flex-shrink-0">
                            <Equalizer
                              analyser={analyser}
                              playing={isPlaying}
                              color={accent}
                              height={12}
                            />
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-sm text-white/70 drop-shadow-md">
                        {track.album
                          ? `${track.artist} • ${track.album}`
                          : track.artist}
                      </p>
                    </motion.div>
                  </div>

                  {/* ===== Bottom section: seek + controls ===== */}
                  <div className="rounded-[1.5rem] bg-muted/30 pt-3 pb-1 px-3">
                    {/* Seek bar as divider */}
                    <div className="relative">
                      <Waveform
                        peaks={peaks}
                        progress={progress / 100}
                        color={accent}
                        onSeek={seekFraction}
                        onScrub={(p) =>
                          setHoverTime(
                            p === null ? null : Math.floor(track.duration * p),
                          )
                        }
                        valueMax={Math.round(track.duration)}
                        valueNow={Math.round(currentTime)}
                        valueText={`${formatTime(currentTime)} of ${formatTime(track.duration)}`}
                      />
                      {hoverTime !== null && (
                        <div
                          className="pointer-events-none absolute -top-7 rounded-md bg-primary px-1.5 py-0.5 text-[10px] text-primary-foreground ring-1 ring-border"
                          style={{
                            left: `${(hoverTime / track.duration) * 100}%`,
                            transform: "translateX(-50%)",
                          }}
                        >
                          {formatTime(hoverTime)}
                        </div>
                      )}
                    </div>
                    {/* Time labels */}
                    <div className="mt-1.5 flex justify-between text-[10px] font-medium tabular-nums text-muted-foreground/60">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(track.duration)}</span>
                    </div>

                    {/* Controls dock */}
                    <div className="mt-2 flex items-center justify-center gap-3">
                      {/* Like */}
                      <MotionButton
                        whileTap={{ scale: 0.8 }}
                        variant="ghost"
                        size="icon"
                        onClick={() => setLiked(!liked)}
                        aria-label={
                          liked
                            ? "Remove from Liked Songs"
                            : "Add to Liked Songs"
                        }
                        aria-pressed={liked}
                        className="h-10 w-10 flex-shrink-0 rounded-full bg-muted/40 text-foreground backdrop-blur-2xl ring-1 ring-border hover:bg-muted/60"
                      >
                        <LikeHeart liked={liked} size={14} />
                      </MotionButton>

                      {/* Glass control dock */}
                      <div className="flex items-center gap-0.5 rounded-full bg-muted/40 p-1 backdrop-blur-2xl ring-1 ring-border">
                        <MotionButton
                          whileTap={{ scale: 0.85 }}
                          variant="ghost"
                          size="icon"
                          onClick={() => setIsShuffled(!isShuffled)}
                          aria-label="Toggle shuffle"
                          aria-pressed={isShuffled}
                          style={isShuffled ? { color: accent } : undefined}
                          className="h-7 w-7 rounded-full text-muted-foreground hover:bg-transparent hover:text-foreground"
                        >
                          <Shuffle className="h-3 w-3" />
                        </MotionButton>
                        <MotionButton
                          whileTap={{ scale: 0.85 }}
                          variant="ghost"
                          size="icon"
                          onClick={() => skipTrack("prev")}
                          disabled={queue.length === 0}
                          aria-label="Previous track"
                          className="h-8 w-8 rounded-full text-foreground hover:bg-muted-foreground/10"
                        >
                          <SkipBack className="h-3.5 w-3.5 fill-current" />
                        </MotionButton>

                        {/* Play/pause — morphs from collapsed play button */}
                        <MotionButton
                          layoutId={`play-btn-${uid}`}
                          transition={morphTransition}
                          whileTap={{ scale: 0.9 }}
                          onClick={togglePlay}
                          aria-label={isPlaying ? "Pause" : "Play"}
                          variant="ghost"
                          size="icon"
                          className="h-10 w-10 rounded-full text-primary bg-background ring-1 ring-border"
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {isPlaying ? (
                              <motion.span
                                key="pause"
                                initial={{ scale: 0.4, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.4, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                              >
                                <Pause className="h-3.5 w-3.5 fill-primary" />
                              </motion.span>
                            ) : (
                              <motion.span
                                key="play"
                                initial={{ scale: 0.4, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.4, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                              >
                                <Play className="ml-0.5 h-3.5 w-3.5 fill-primary" />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </MotionButton>

                        <MotionButton
                          whileTap={{ scale: 0.85 }}
                          variant="ghost"
                          size="icon"
                          onClick={() => skipTrack("next")}
                          disabled={queue.length === 0}
                          aria-label="Next track"
                          className="h-8 w-8 rounded-full text-foreground hover:bg-muted-foreground/10"
                        >
                          <SkipForward className="h-3.5 w-3.5 fill-current" />
                        </MotionButton>
                        <MotionButton
                          whileTap={{ scale: 0.85 }}
                          variant="ghost"
                          size="icon"
                          onClick={toggleRepeat}
                          aria-label={repeatLabel}
                          style={
                            repeatMode !== "off" ? { color: accent } : undefined
                          }
                          className="h-7 w-7 rounded-full text-muted-foreground hover:bg-transparent hover:text-foreground"
                        >
                          {repeatMode === "one" ? (
                            <Repeat1 className="h-3 w-3" />
                          ) : (
                            <Repeat className="h-3 w-3" />
                          )}
                        </MotionButton>
                      </div>

                      {/* Queue toggle */}
                      <MotionButton
                        whileTap={{ scale: 0.9 }}
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowQueue(!showQueue)}
                        disabled={queue.length === 0}
                        aria-label={showQueue ? "Hide queue" : "Show queue"}
                        aria-pressed={showQueue}
                        aria-expanded={showQueue}
                        style={showQueue ? { color: accent } : undefined}
                        className="h-10 w-10 flex-shrink-0 rounded-full bg-muted/40 text-foreground backdrop-blur-2xl ring-1 ring-border hover:bg-muted/60"
                      >
                        <List className="h-3.5 w-3.5" />
                      </MotionButton>
                    </div>
                  </div>
                </div>

                {/* Queue panel */}
                <AnimatePresence>
                  {showQueue && queue.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, y: -8, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="mt-3 overflow-hidden rounded-3xl border border-border bg-card/80 backdrop-blur-2xl"
                    >
                      <div className="p-5">
                        <div className="mb-3 flex items-center justify-between">
                          <p className="text-sm font-semibold text-foreground">
                            Up Next · {queue.length}
                          </p>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setShowQueue(false)}
                            aria-label="Close queue"
                            className="h-7 w-7 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <ScrollArea className="max-h-64 pr-1">
                          <div className="space-y-1">
                            {queue.map((qt, index) => {
                              const active = index === activeIndex;
                              return (
                                <motion.button
                                  key={qt.id}
                                  onClick={() => selectFromQueue(qt, index)}
                                  whileTap={{ scale: 0.98 }}
                                  aria-current={active ? "true" : undefined}
                                  aria-label={`Play ${qt.title} by ${qt.artist}`}
                                  className={cn(
                                    "flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-muted/50",
                                    active && "bg-muted",
                                  )}
                                >
                                  <div className="relative h-11 w-11 flex-shrink-0 overflow-hidden rounded-lg">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={qt.artwork}
                                      alt=""
                                      className="h-full w-full object-cover"
                                    />
                                    {active && isPlaying && showEqualizer && (
                                      <div className="absolute inset-0 flex items-end justify-center bg-primary/50 pb-1.5">
                                        <Equalizer
                                          analyser={analyser}
                                          playing={isPlaying}
                                          color={accent}
                                          height={12}
                                        />
                                      </div>
                                    )}
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p
                                      className="truncate text-sm"
                                      style={{
                                        color: active ? accent : undefined,
                                      }}
                                    >
                                      <span
                                        className={cn(
                                          !active && "text-muted-foreground",
                                        )}
                                      >
                                        {qt.title}
                                      </span>
                                    </p>
                                    <p className="truncate text-xs text-muted-foreground/60">
                                      {qt.artist}
                                    </p>
                                  </div>
                                  <span className="flex-shrink-0 text-xs tabular-nums text-muted-foreground/60">
                                    {formatTime(qt.duration)}
                                  </span>
                                </motion.button>
                              );
                            })}
                          </div>
                        </ScrollArea>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </MotionConfig>
    </div>
  );
};

export default MusicPlayer;
