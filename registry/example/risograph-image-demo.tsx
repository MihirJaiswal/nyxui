"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { RisographImage } from "@/registry/ui/risograph-image";

const PRINTS = [
  { name: "Pink, yellow, blue", inks: ["#FFD400", "#FF4C8B", "#0067B1"] },
  { name: "Orange and teal", inks: ["#FF6C2F", "#00707A"] },
  { name: "Red and black", inks: ["#F0352B", "#1D1D1F"] },
];

export function RisographImageDemo() {
  const [print, setPrint] = useState(PRINTS[0]);

  return (
    <div className="flex w-full flex-col items-center gap-6 px-6 py-12">
      <RisographImage
        src="/assets/images/water-ripple-effect/art.jpg"
        alt="Tokyo Tower at sunset, printed in a few bright inks"
        inks={print.inks}
      />
      <div className="flex gap-3" role="group" aria-label="Inks">
        {PRINTS.map((option) => (
          <button
            key={option.name}
            type="button"
            aria-label={option.name}
            aria-pressed={option === print}
            onClick={() => setPrint(option)}
            className={cn(
              "flex rounded-full p-1.5 outline-none focus-visible:ring-2 focus-visible:ring-ring",
              option === print && "bg-muted",
            )}
          >
            {option.inks.map((ink) => (
              <span
                key={ink}
                className="-mr-1.5 size-6 rounded-full last:mr-0"
                style={{ backgroundColor: ink }}
              />
            ))}
          </button>
        ))}
      </div>
    </div>
  );
}
