"use client";

import {
  FlipDotDisplay,
  type FlipDotFrame,
} from "@/registry/ui/flip-dot-display";

const BUS: FlipDotFrame = {
  label: "A bus",
  pixels: [
    ".######################.",
    "########################",
    "##....##....##....##...#",
    "##....##....##....##...#",
    "##....##....##....##...#",
    "########################",
    "########################",
    "########################",
    "####..##########..######",
    "###....########....####.",
    "....##..........##......",
    "....##..........##......",
  ],
};

const FRAMES: FlipDotFrame[] = [
  "42 Harbour\nvia Market",
  BUS,
  "Next stop\nMill Lane",
  "Mind\nthe step",
];

export function FlipDotDisplayDemo() {
  return (
    <div className="flex w-full items-center justify-center px-4 py-16">
      <FlipDotDisplay frames={FRAMES} columns={64} rows={17} />
    </div>
  );
}
