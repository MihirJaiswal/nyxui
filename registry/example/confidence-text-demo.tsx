"use client";

import {
  ConfidenceText,
  type ConfidenceToken,
} from "@/registry/ui/confidence-text";

const LETTER: ConfidenceToken[] = [
  { text: "Dear Margaret, we reached the" },
  {
    text: " harbour",
    confidence: 0.52,
    alternatives: [
      { text: "harvest", confidence: 0.31 },
      { text: "hamlet", confidence: 0.12 },
    ],
  },
  { text: " at dusk, and Thomas has already made friends with the" },
  {
    text: " baker's",
    confidence: 0.71,
    alternatives: [{ text: "banker's", confidence: 0.24 }],
  },
  { text: " dog. The room is small but" },
  {
    text: " warm",
    confidence: 0.38,
    alternatives: [
      { text: "worn", confidence: 0.35 },
      { text: "wormy", confidence: 0.14 },
    ],
  },
  { text: ". Send my" },
  {
    text: " boots",
    confidence: 0.44,
    alternatives: [
      { text: "books", confidence: 0.42 },
      { text: "best", confidence: 0.08 },
    ],
  },
  { text: " when you can." },
];

export function ConfidenceTextDemo() {
  return (
    <div className="flex w-full items-center justify-center px-6 py-20">
      <figure className="max-w-xl">
        <ConfidenceText
          tokens={LETTER}
          className="font-serif text-2xl leading-loose text-pretty"
        />
        <figcaption className="mt-6 text-sm text-muted-foreground">
          Read from a handwritten letter. Pick an underlined word to correct it.
        </figcaption>
      </figure>
    </div>
  );
}
