"use client";

import { cn } from "@/lib/utils";
import {
  GlassContainer,
  type GlassLook,
} from "@/registry/ui/apple-glass-effect";
import { motion } from "motion/react";
import Image from "next/image";
import React, { useRef, useState } from "react";

const LOOKS: { value: GlassLook; label: string }[] = [
  { value: "dome", label: "Dome" },
  { value: "prism", label: "Prism" },
  { value: "crystal", label: "Crystal" },
  { value: "frost", label: "Frost" },
];

export const GlassExamples = (): React.JSX.Element => {
  const [look, setLook] = useState<GlassLook>("crystal");
  const sceneRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={sceneRef}
      className="relative flex h-136 w-full flex-col items-center overflow-hidden rounded-xl"
    >
      <Image
        src="/assets/images/apple-glass-effect/img.jpg"
        alt=""
        fill
        priority
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="object-cover"
      />

      {/* A lock screen clock: refraction shows best over large type. */}
      <div className="relative mt-14 text-center text-white select-none">
        <p className="text-lg font-medium">Tuesday 9 June</p>
        <p className="text-9xl leading-none font-semibold tracking-tighter tabular-nums">
          9:41
        </p>
      </div>

      <motion.div
        drag
        dragConstraints={sceneRef}
        dragElastic={0.1}
        dragMomentum={false}
        className="absolute top-22 left-1/2 -ml-28 cursor-grab touch-none active:cursor-grabbing"
      >
        <GlassContainer
          look={look}
          className="flex h-50 w-56 items-end justify-center rounded-4xl p-5"
        >
          <span className="text-sm font-medium select-none">Drag me</span>
        </GlassContainer>
      </motion.div>

      <GlassContainer
        look="frost"
        role="group"
        aria-label="Glass look"
        className="absolute bottom-6 flex rounded-full p-1.5"
      >
        {LOOKS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={look === value}
            onClick={() => setLook(value)}
            className={cn(
              "h-9 rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none",
              look === value ? "bg-white/25" : "hover:bg-white/10",
            )}
          >
            {label}
          </button>
        ))}
      </GlassContainer>
    </div>
  );
};
