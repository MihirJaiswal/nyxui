"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProjectorSlide {
  src: string;
  alt: string;
  caption?: string;
}

export interface SlideProjectorProps {
  slides: ProjectorSlide[];
  /** Slide shown first, by index. Default `0`. */
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Names the slideshow for screen readers. Default `"Slides"`. */
  label?: string;
  className?: string;
}

/** Slots in the tray. It grows if there are more slides than this. */
const SLOTS = 32;
/** Seconds the shutter stays shut while the tray turns. */
const SHUTTER = 0.46;

/** Dust in the beam: across, up, size, seconds. Fixed, so it can prerender. */
const DUST = [
  [38, 22, 3, 9],
  [61, 34, 2, 12],
  [45, 48, 2, 8],
  [56, 62, 3, 11],
  [33, 66, 2, 13],
  [68, 74, 3, 10],
  [50, 82, 2, 9],
  [27, 88, 2, 12],
] as const;

/** Sizes are in cqw, a hundredth of the room's width, so it all scales. */
const cq = (value: number): string => `${value}cqw`;

const TRAY = 27;

function Tray({
  slides,
  index,
  still,
}: {
  slides: ProjectorSlide[];
  index: number;
  still: boolean;
}) {
  const slots = Math.max(SLOTS, slides.length);
  const notch = 360 / slots;

  return (
    <div
      className="absolute transform-3d"
      style={{
        width: cq(TRAY),
        height: cq(TRAY),
        left: cq(50 - TRAY / 2),
        top: cq(70 - TRAY / 2),
        transform: "rotateX(66deg)",
      }}
    >
      {/* The drum, built up from thin rings. */}
      {Array.from({ length: 7 }, (_, i) => (
        <div
          key={i}
          className="absolute inset-0 rounded-full"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #0E0D0C, #3A3632 30%, #4A4540 50%, #2A2724 72%, #0B0A09)",
            transform: `translateZ(${cq(i * 0.4)})`,
          }}
        />
      ))}
      <motion.div
        className="absolute inset-0 transform-3d"
        initial={false}
        animate={{ rotate: -index * notch }}
        transition={
          still
            ? { duration: 0 }
            : { type: "spring", stiffness: 420, damping: 24, delay: 0.14 }
        }
        style={{ z: cq(2.8) }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            backgroundImage: `radial-gradient(circle, #1C1A18 0 24%, #57514A 24.5% 26%, #211F1C 27% 41%, transparent 41.5%), repeating-conic-gradient(from ${-notch * 0.18}deg, #050404 0 ${notch * 0.36}deg, #3B3732 ${notch * 0.36}deg ${notch}deg)`,
            boxShadow: `inset 0 0 0 ${cq(0.35)} #4B463F`,
          }}
        />
        {/* Something off centre on the hub, so the turn can be seen. */}
        <div
          className="absolute rounded-full bg-stone-400"
          style={{ width: "4%", height: "4%", left: "48%", top: "31%" }}
        />
        {slides.map((slide, i) => (
          <div
            key={`${i}-${slide.src}`}
            className="absolute top-1/2 left-1/2 origin-top-left transform-3d"
            style={{
              width: cq(4.6),
              height: cq(4.2),
              // The gate faces the screen, at the back of the tray.
              transform: `rotate(${i * notch - 90}deg) translateX(${cq(8)}) rotateX(90deg)`,
            }}
          >
            <motion.div
              className="absolute inset-0 rounded-xs bg-stone-100"
              initial={false}
              animate={{ y: i === index ? "-78%" : "-14%" }}
              transition={
                still
                  ? { duration: 0 }
                  : {
                      duration: 0.13,
                      ease: "easeInOut",
                      delay: i === index ? SHUTTER - 0.1 : 0,
                    }
              }
              style={{ padding: "18% 14%" }}
            >
              <div
                className="size-full bg-cover bg-center"
                style={{ backgroundImage: `url("${slide.src}")` }}
              />
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * A slideshow in a dark room. Change slides and the shutter closes, the tray
 * turns a notch, the next slide drops in, and the lens hunts for focus.
 */
export function SlideProjector({
  slides,
  defaultIndex = 0,
  onIndexChange,
  label = "Slides",
  className,
}: SlideProjectorProps): React.JSX.Element | null {
  const count = slides.length;
  const [index, setIndex] = useState(
    Math.min(Math.max(0, defaultIndex), Math.max(0, count - 1)),
  );
  // The first slide is already up, so nothing should animate on load.
  const [changes, setChanges] = useState(0);
  const roomRef = useRef<HTMLDivElement>(null);
  const inView = useInView(roomRef);
  const still = useReducedMotion() ?? false;

  const safeIndex = Math.min(index, Math.max(0, count - 1));
  const upcoming = count ? slides[(safeIndex + 1) % count].src : undefined;
  useEffect(() => {
    if (upcoming) new Image().src = upcoming;
  }, [upcoming]);

  if (!count) return null;
  const slide = slides[safeIndex];

  const go = (by: 1 | -1): void => {
    const next = (safeIndex + by + count) % count;
    if (next === safeIndex) return;
    setIndex(next);
    setChanges(changes + 1);
    onIndexChange?.(next);
  };

  const handleKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    go(event.key === "ArrowRight" ? 1 : -1);
  };

  /** Light that goes out with the shutter and comes back with the slide. */
  const lamp = {
    initial: changes ? { opacity: 0 } : false,
    animate: { opacity: 1 },
    transition: {
      duration: still ? 0 : 0.07,
      delay: still ? 0 : SHUTTER,
    },
  } as const;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className={cn("w-full max-w-2xl", className)}
    >
      <div
        ref={roomRef}
        className="@container relative w-full overflow-hidden rounded-2xl"
        style={{
          aspectRatio: "100 / 84",
          backgroundImage:
            "radial-gradient(ellipse at 50% 38%, #2A221D, #171210 70%, #0F0B09)",
        }}
      >
        {/* The picture's colours on the wall around the screen. */}
        <motion.div
          key={`glow-${changes}`}
          aria-hidden
          className="absolute"
          style={{
            left: cq(7),
            right: cq(7),
            top: cq(0),
            height: cq(60),
          }}
          {...lamp}
        >
          <div
            className="size-full bg-cover bg-center opacity-80"
            style={{
              backgroundImage: `url("${slide.src}")`,
              filter: `blur(${cq(5)}) saturate(1.5)`,
            }}
          />
        </motion.div>

        {/* Pull-down screen */}
        <div
          className="absolute"
          style={{ left: cq(12), top: cq(5), width: cq(76), height: cq(50.6) }}
        >
          <div
            aria-hidden
            className="absolute rounded-full"
            style={{
              left: cq(-1.6),
              right: cq(-1.6),
              top: cq(-1.6),
              height: cq(2.2),
              backgroundImage:
                "linear-gradient(180deg, #55504A, #2A2724 45%, #121110)",
            }}
          />
          <div
            className="relative size-full overflow-hidden bg-stone-800"
            style={{ boxShadow: `0 0 0 ${cq(0.7)} #0A0908` }}
          >
            <motion.div
              key={`slide-${changes}`}
              className="absolute inset-0"
              {...lamp}
            >
              <motion.div
                className="size-full"
                initial={
                  changes && !still
                    ? { filter: "blur(10px)", y: "-5%", scale: 1.03 }
                    : false
                }
                animate={
                  changes && !still
                    ? {
                        filter: [
                          "blur(10px)",
                          "blur(10px)",
                          "blur(0px)",
                          "blur(4px)",
                          "blur(0px)",
                        ],
                        y: ["-5%", "0.8%", "0%", "0%", "0%"],
                        scale: [1.03, 1.03, 1, 1.01, 1],
                      }
                    : { filter: "blur(0px)", y: "0%", scale: 1 }
                }
                transition={{
                  duration: still ? 0 : 1.2,
                  times: changes && !still ? [0, 0.12, 0.5, 0.7, 1] : undefined,
                  delay: still ? 0 : SHUTTER,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.src}
                  alt={slide.alt}
                  draggable={false}
                  className="size-full object-cover"
                />
              </motion.div>
              {/* Brighter where the lamp points, dimmer at the corners. */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 50% 52%, rgb(255 238 200 / 0.2), transparent 45%, rgb(20 8 0 / 0.5))",
                }}
              />
            </motion.div>
          </div>
          <div
            aria-hidden
            className="absolute rounded-b-full bg-stone-800"
            style={{
              left: "50%",
              top: `calc(100% + ${cq(0.7)})`,
              width: cq(5),
              height: cq(1.1),
              marginLeft: cq(-2.5),
            }}
          />
        </div>

        {/* Beam, from the lens to the edges of the screen */}
        <motion.div
          key={`beam-${changes}`}
          aria-hidden
          className="pointer-events-none absolute inset-0 mix-blend-screen"
          style={{ filter: `blur(${cq(0.45)})` }}
          {...lamp}
        >
          <div
            className="absolute inset-x-0 top-0"
            style={{
              height: cq(66),
              clipPath: `polygon(${cq(12)} ${cq(5)}, ${cq(88)} ${cq(5)}, ${cq(88)} ${cq(55.6)}, ${cq(52)} 100%, ${cq(48)} 100%, ${cq(12)} ${cq(55.6)})`,
              backgroundImage:
                "linear-gradient(0deg, rgb(255 236 200 / 0.7), rgb(255 236 200 / 0.2) 10%, rgb(255 236 200 / 0.07) 20%, rgb(255 236 200 / 0.02) 60%)",
            }}
          >
            {DUST.map(([x, y, size, seconds], i) => (
              <motion.span
                key={i}
                className="absolute rounded-full bg-amber-50"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: size,
                  height: size,
                  opacity: 0.35,
                }}
                animate={
                  inView && !still
                    ? {
                        x: [0, 14, -8, 0],
                        y: [0, -16, -26, 0],
                        opacity: [0.15, 0.6, 0.25, 0.15],
                      }
                    : { x: 0, y: 0, opacity: 0.35 }
                }
                transition={
                  inView && !still
                    ? { duration: seconds, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0 }
                }
              />
            ))}
          </div>
        </motion.div>

        {/* Projector, seen from behind */}
        <div aria-hidden className="absolute inset-0">
          <div
            className="absolute inset-x-0 bottom-0 rounded-b-2xl"
            style={{
              height: cq(6),
              backgroundImage: "linear-gradient(180deg, #2C1D13, #120B07)",
              boxShadow: "inset 0 1px 0 rgb(255 220 180 / 0.16)",
            }}
          />
          <div
            className="absolute"
            style={{
              left: cq(31),
              width: cq(38),
              top: cq(69),
              height: cq(12.4),
              borderRadius: `${cq(1.6)} ${cq(1.6)} ${cq(0.9)} ${cq(0.9)}`,
              backgroundImage:
                "linear-gradient(180deg, #6B655D, #45403A 14%, #322E2A 70%, #1B1917)",
              boxShadow: `inset 0 ${cq(0.15)} 0 rgb(255 240 215 / 0.3), 0 ${cq(1)} ${cq(2)} rgb(0 0 0 / 0.7)`,
            }}
          >
            {/* Vents, with the lamp showing through */}
            <div
              className="absolute overflow-hidden"
              style={{
                left: "8%",
                width: "42%",
                bottom: "14%",
                height: "30%",
                borderRadius: cq(0.5),
                backgroundImage: `repeating-linear-gradient(90deg, #0B0A09 0 ${cq(0.7)}, #4A453F ${cq(0.7)} ${cq(1.2)}), linear-gradient(#000, #000)`,
              }}
            >
              <motion.div
                key={`vent-${changes}`}
                className="size-full"
                {...lamp}
              >
                <div
                  className="size-full mix-blend-screen"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse at 60% 40%, rgb(255 150 50 / 0.55), transparent 70%)",
                  }}
                />
              </motion.div>
            </div>
            {/* Forward and reverse keys on the case, and a pilot light */}
            <div
              className="absolute flex items-center"
              style={{ right: "5%", bottom: "13%", gap: cq(0.9) }}
            >
              <span
                className="rounded-full bg-orange-400"
                style={{
                  width: cq(0.9),
                  height: cq(0.9),
                  boxShadow: `0 0 ${cq(1.2)} rgb(255 150 50 / 0.9)`,
                }}
              />
              {/* Shortcuts for the pointer. The buttons below do the same. */}
              {([-1, 1] as const).map((by) => (
                <button
                  key={by}
                  type="button"
                  tabIndex={-1}
                  onClick={() => go(by)}
                  className="flex cursor-pointer items-center justify-center rounded-xs text-stone-700 active:translate-y-px"
                  style={{
                    width: cq(4.6),
                    height: cq(3.6),
                    backgroundImage:
                      "linear-gradient(180deg, #E9E2D5, #B5AD9E)",
                    boxShadow: `0 ${cq(0.3)} 0 #6E675B`,
                  }}
                >
                  {by < 0 ? (
                    <ChevronLeft style={{ width: cq(2.4), height: cq(2.4) }} />
                  ) : (
                    <ChevronRight style={{ width: cq(2.4), height: cq(2.4) }} />
                  )}
                </button>
              ))}
            </div>
          </div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{ perspective: cq(120), perspectiveOrigin: "50% 60%" }}
          >
            <Tray slides={slides} index={safeIndex} still={still} />
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-4">
        <p className="min-w-0 text-sm text-pretty" aria-live="polite">
          <span className="text-muted-foreground tabular-nums">
            {safeIndex + 1} of {count}
          </span>
          {slide.caption && <span className="ml-3">{slide.caption}</span>}
        </p>
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => go(-1)}
            className="flex size-11 items-center justify-center rounded-full outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => go(1)}
            className="flex size-11 items-center justify-center rounded-full outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}

export default SlideProjector;
