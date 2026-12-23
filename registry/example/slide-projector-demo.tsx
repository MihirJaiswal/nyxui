"use client";

import {
  SlideProjector,
  type ProjectorSlide,
} from "@/registry/ui/slide-projector";

const TRIP: ProjectorSlide[] = [
  {
    src: "/assets/images/water-ripple-effect/art.jpg",
    alt: "Tokyo Tower above a wet street at sunset",
    caption: "First night in Tokyo, after the rain",
  },
  {
    src: "/assets/images/apple-glass-effect/img.jpg",
    alt: "Snowy mountain ridge lit orange by the evening sun",
    caption: "The ridge we did not climb",
  },
  {
    src: "/assets/images/glass-generator/frost.avif",
    alt: "Ice crystals covering a window",
    caption: "Why we did not climb it",
  },
  {
    src: "/assets/images/image-scanner/entrance.jpg",
    alt: "Carved double front door between stone columns",
    caption: "Home again",
  },
];

export function SlideProjectorDemo() {
  return (
    <div className="flex w-full items-center justify-center px-4 py-10">
      <SlideProjector slides={TRIP} label="Holiday slides" />
    </div>
  );
}
