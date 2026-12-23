"use client";

import {
  ContactSheet,
  type ContactSheetFrame,
} from "@/registry/ui/contact-sheet";

const ROLL: ContactSheetFrame[] = [
  {
    src: "/assets/images/apple-glass-effect/img.jpg",
    alt: "Snowy mountain ridge in evening light",
  },
  {
    src: "/assets/images/water-ripple-effect/art.jpg",
    alt: "Tokyo Tower above a wet street",
  },
  {
    src: "/assets/images/image-scanner/entrance.jpg",
    alt: "Carved double front door between stone columns",
  },
  {
    src: "/assets/images/image-scanner/parking.png",
    alt: "Empty underground car park",
  },
  {
    src: "/assets/images/glass-generator/frost.avif",
    alt: "Ice crystals on a window",
  },
  {
    src: "/assets/images/image-scanner/reception.png",
    alt: "Bright office reception with ring lamps",
  },
];

export function ContactSheetDemo() {
  return (
    <div className="flex w-full items-center justify-center px-4 py-12">
      <ContactSheet frames={ROLL} defaultPicked={[1]} />
    </div>
  );
}
