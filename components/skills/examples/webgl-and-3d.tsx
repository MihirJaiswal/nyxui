"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const SIZE = 88;
const HALF = SIZE / 2;

/** Face transforms for a CSS cube, keyed by side. */
const FACES = {
  front: `rotateY(0deg) translateZ(${HALF}px)`,
  back: `rotateY(180deg) translateZ(${HALF}px)`,
  right: `rotateY(90deg) translateZ(${HALF}px)`,
  left: `rotateY(-90deg) translateZ(${HALF}px)`,
  top: `rotateX(90deg) translateZ(${HALF}px)`,
  bottom: `rotateX(-90deg) translateZ(${HALF}px)`,
} as const;

type Face = keyof typeof FACES;

/** Key light from the top-left: top brightest, left/front mid, right/back darkest. */
const LIT: Record<Face, string> = {
  top: "linear-gradient(135deg, #c7d2fe 0%, #a5b4fc 100%)",
  front:
    "radial-gradient(120% 90% at 25% 20%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 55%), linear-gradient(180deg, #818cf8 0%, #6366f1 100%)",
  left: "linear-gradient(180deg, #818cf8 0%, #6366f1 100%)",
  right: "linear-gradient(180deg, #4f46e5 0%, #3730a3 100%)",
  back: "linear-gradient(180deg, #4338ca 0%, #312e81 100%)",
  bottom: "#312e81",
};

function Cube({
  lit,
  className,
}: {
  lit: boolean;
  className?: string;
}): React.ReactElement {
  return (
    <div
      className={cn("relative", className)}
      style={{ width: SIZE, height: SIZE, transformStyle: "preserve-3d" }}
    >
      {(Object.keys(FACES) as Face[]).map((face) => (
        <div
          key={face}
          className={cn(
            "absolute inset-0",
            lit
              ? "rounded-[6px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]"
              : "border-2 border-indigo-800 bg-indigo-500",
          )}
          style={{
            transform: FACES[face],
            background: lit ? LIT[face] : undefined,
            backfaceVisibility: "hidden",
          }}
        />
      ))}
    </div>
  );
}

function ProductCopy(): React.ReactElement {
  return (
    <div className="text-center">
      <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
        Mono Cube
      </p>
      <p className="text-xs text-neutral-500 tabular-nums dark:text-neutral-400">
        Desk speaker · $249
      </p>
    </div>
  );
}

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const loading = tick % 5 === 0;

  return (
    <div className="relative flex size-full flex-col items-center justify-center gap-4 overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      {loading ? (
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          Loading 3D…
        </p>
      ) : (
        <div
          className="flex h-44 w-44 items-center justify-center"
          style={{ perspective: 400 }}
        >
          <div
            style={{
              transformStyle: "preserve-3d",
              transform: "rotateX(-20deg)",
            }}
          >
            <motion.div
              animate={{ rotateY: 360, rotateX: 360 }}
              transition={{ duration: 1.4, ease: "linear", repeat: Infinity }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Cube lit={false} />
            </motion.div>
          </div>
        </div>
      )}
      <ProductCopy />
    </div>
  );
}

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();
  const live = !reduce && tick % 5 !== 0;
  // Idle loops run only while the scene is live; otherwise settle to rest so
  // nothing keeps animating behind opacity 0.
  const idle = live
    ? ({ duration: 6, ease: "easeInOut", repeat: Infinity } as const)
    : ({ duration: 0.6, ease: "easeOut" } as const);

  return (
    <div className="relative flex size-full flex-col items-center justify-center gap-4 overflow-hidden bg-neutral-50 dark:bg-neutral-950">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-2/3 rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/15"
      />

      {/* Reserved box: poster and scene share exact size and framing. */}
      <div
        role="img"
        aria-label="Mono Cube speaker, indigo, three-quarter view"
        className="relative h-44 w-44"
      >
        {/* Poster: the scene's first frame. Cross-fades with the scene, no backdrop. */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ perspective: 600 }}
          initial={false}
          animate={{ opacity: live ? 0 : 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <ContactShadow />
          <div
            style={{
              transformStyle: "preserve-3d",
              transform: "rotateX(-22deg) rotateY(-32deg)",
            }}
          >
            <Cube lit />
          </div>
        </motion.div>

        {/* Scene: fades in over the poster once ready; idles slowly. */}
        <motion.div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center"
          style={{ perspective: 600 }}
          initial={false}
          animate={{ opacity: live ? 1 : 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="absolute inset-0"
            animate={
              live
                ? { scaleX: [1, 0.9, 1], opacity: [1, 0.75, 1] }
                : { scaleX: 1, opacity: 1 }
            }
            transition={idle}
          >
            <ContactShadow />
          </motion.div>
          <div
            style={{
              transformStyle: "preserve-3d",
              transform: "rotateX(-22deg)",
            }}
          >
            <motion.div
              style={{ transformStyle: "preserve-3d", rotateY: -32 }}
              animate={
                live
                  ? { y: [0, -5, 0], rotateY: [-32, -22, -32] }
                  : { y: 0, rotateY: -32 }
              }
              transition={idle}
            >
              <Cube lit />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <ProductCopy />

      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white px-2 py-0.5 font-mono text-[10px] text-neutral-500 smooth-shadow-ring-xs smooth-ring-black/10 dark:bg-neutral-900 dark:text-neutral-400 dark:smooth-ring-white/10">
        <span
          className={cn(
            "size-1.5 rounded-full transition-colors duration-300",
            live ? "bg-emerald-500" : "bg-neutral-400",
          )}
        />
        {live ? "scene · demand" : "poster · 42KB"}
      </span>
    </div>
  );
}

function ContactShadow(): React.ReactElement {
  return (
    <div
      aria-hidden
      className="absolute top-[78%] left-1/2 h-4 w-28 -translate-x-1/2 rounded-full bg-indigo-950/30 blur-md dark:bg-black/60"
    />
  );
}

export const webglAnd3dExample: SkillExample = {
  Before,
  After,
  caption:
    "A 3D product hero, faked in CSS. Watch the load hand-off and the idle motion.",
  rules: [
    "Poster at exact framing, never a “Loading 3D” placeholder",
    "Reserved box, so the canvas mounting shifts nothing",
    "Idle motion slow and small, not an endless fast spin",
    "Key light plus contact shadow instead of flat faces",
  ],
  controls: ["play"],
};
