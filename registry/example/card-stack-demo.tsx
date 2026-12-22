"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { CardStack, type SwipeDirection } from "@/registry/ui/card-stack";

interface Paint {
  name: string;
  hex: string;
  /** Text colour that stays readable on `hex`. */
  ink: string;
}

const PAINTS: Paint[] = [
  { name: "Blood Orange", hex: "#FF5A2B", ink: "#2B0A00" },
  { name: "Wet Fern", hex: "#1F7A54", ink: "#F0FFF7" },
  { name: "Pool Tile", hex: "#5CC8E8", ink: "#04242E" },
  { name: "Egg Yolk", hex: "#FFC22E", ink: "#2E1F00" },
  { name: "Night Bus", hex: "#3B3FD8", ink: "#F2F2FF" },
  { name: "Bubblegum", hex: "#FF9EC4", ink: "#3A0A1E" },
];

/** How much white goes into each of the lighter bands above the full colour. */
const TINTS = [72, 48, 24];

const paintKey = (paint: Paint) => paint.hex;

function PaintCard({ paint }: { paint: Paint }) {
  return (
    <div
      className="flex h-full flex-col overflow-hidden rounded-2xl"
      style={{ backgroundColor: paint.hex, color: paint.ink }}
    >
      {TINTS.map((white) => (
        <div
          key={white}
          className="h-10 shrink-0"
          style={{
            backgroundColor: `color-mix(in oklab, ${paint.hex}, white ${white}%)`,
          }}
        />
      ))}
      <div className="flex flex-1 flex-col justify-end p-5">
        <p className="text-3xl leading-none font-semibold tracking-tight text-balance">
          {paint.name}
        </p>
        <p className="mt-3 font-mono text-sm">{paint.hex}</p>
      </div>
    </div>
  );
}

/** Swipe right to keep a colour, left to skip it. Kept ones build a palette. */
export const CardStackDemo = () => {
  const [round, setRound] = useState(0);
  const [kept, setKept] = useState<Paint[]>([]);
  const [done, setDone] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleSwipe = (paint: Paint, direction: SwipeDirection) => {
    if (direction === "right") setKept((prev) => [...prev, paint]);
  };

  const restart = () => {
    setKept([]);
    setDone(false);
    setRound((r) => r + 1);
  };

  return (
    <div className="flex min-h-128 w-full flex-col items-center justify-center overflow-hidden p-6">
      <div className="relative h-80 w-60">
        <CardStack
          key={round}
          items={PAINTS}
          getKey={paintKey}
          renderCard={(paint) => <PaintCard paint={paint} />}
          onSwipe={handleSwipe}
          onEmpty={() => setDone(true)}
        />
        {done && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center"
          >
            <p className="text-lg font-medium text-balance text-foreground">
              {kept.length === 0
                ? "You skipped every colour"
                : `You kept ${kept.length} of ${PAINTS.length} colours`}
            </p>
            <button
              type="button"
              onClick={restart}
              className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-95"
            >
              Start again
            </button>
          </motion.div>
        )}
      </div>

      {/* The palette so far: each kept colour pushes in from the right. */}
      <div
        role="img"
        aria-label={
          kept.length === 0
            ? "Palette is empty"
            : `Palette: ${kept.map((paint) => paint.name).join(", ")}`
        }
        className="mt-14 flex h-10 w-60 overflow-hidden rounded-xl bg-foreground/10"
      >
        {kept.map((paint) => (
          <motion.div
            key={paint.hex}
            initial={reduceMotion ? false : { flexGrow: 0 }}
            animate={{ flexGrow: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="h-full basis-0"
            style={{ backgroundColor: paint.hex }}
          />
        ))}
      </div>

      <div
        className={cn(
          "mt-3 flex w-60 justify-between text-sm text-muted-foreground",
          done && "invisible",
        )}
      >
        <span className="flex items-center gap-1.5">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Skip
        </span>
        <span className="flex items-center gap-1.5">
          Keep
          <ArrowRight aria-hidden="true" className="size-4" />
        </span>
      </div>
    </div>
  );
};

export default CardStackDemo;
