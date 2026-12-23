"use client";

import { RadioTuner, type RadioStation } from "@/registry/ui/radio-tuner";

const STATIONS: RadioStation[] = [
  {
    id: "tide",
    name: "Tide Tables",
    frequency: 90.3,
    detail: "Shipping forecasts and slow piano",
  },
  {
    id: "corner",
    name: "Corner Shop Soul",
    frequency: 94.7,
    detail: "Deep cuts until the milk arrives",
  },
  {
    id: "static",
    name: "Radio Nowhere",
    frequency: 99.1,
    detail: "Somebody is reading out numbers",
  },
  {
    id: "bus",
    name: "Night Bus",
    frequency: 104.5,
    detail: "Garage and house, last stop first",
  },
];

export function RadioTunerDemo() {
  return (
    <div className="flex w-full items-center justify-center px-4 py-16">
      <RadioTuner
        stations={STATIONS}
        defaultStation="corner"
        label="Choose a station"
      />
    </div>
  );
}
