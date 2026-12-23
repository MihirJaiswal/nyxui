"use client";

import { EvidenceBoard, type EvidenceItem } from "@/registry/ui/evidence-board";

function Note({ children, color }: { children: string; color: string }) {
  return (
    <p
      className="w-24 px-2 pt-5 pb-3 text-xs leading-4 font-medium text-stone-900 sm:w-36 sm:px-3 sm:pt-6 sm:pb-4 sm:text-sm sm:leading-5"
      style={{ backgroundColor: color }}
    >
      {children}
    </p>
  );
}

function Snapshot({
  caption,
  children,
}: {
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <div className="w-24 bg-stone-50 p-2 pt-4 text-center text-xs font-medium text-stone-900 sm:w-36">
      <svg viewBox="0 0 120 90" className="mb-2 block w-full" aria-hidden>
        {children}
      </svg>
      {caption}
    </div>
  );
}

const ITEMS: EvidenceItem[] = [
  {
    id: "cake",
    label: "Photo of the cake with a slice missing",
    x: 46,
    y: 10,
    rotate: -3,
    content: (
      <Snapshot caption="The cake">
        <rect width="120" height="90" fill="#8FB8C9" />
        <rect y="66" width="120" height="24" fill="#5B4636" />
        <path d="M26 38H94V66H26Z" fill="#F4D9A8" />
        <path
          d="M26 38Q60 26 94 38V46Q86 54 78 46T62 46T46 46T26 46Z"
          fill="#E4577A"
        />
        <path d="M66 30L94 38V66H66Z" fill="#8FB8C9" />
        <path d="M66 32V66L80 66V36Z" fill="#C98F55" />
      </Snapshot>
    ),
  },
  {
    id: "cat",
    label: "Photo of Biscuit the cat",
    x: 16,
    y: 34,
    rotate: 5,
    content: (
      <Snapshot caption="Biscuit">
        <rect width="120" height="90" fill="#E9B44C" />
        <path d="M34 90V44L38 20L52 32H68L82 20L86 44V90Z" fill="#3A3238" />
        <circle cx="50" cy="50" r="5" fill="#D8F06A" />
        <circle cx="70" cy="50" r="5" fill="#D8F06A" />
        <path d="M56 60H64L60 65Z" fill="#F08A9B" />
        <circle cx="66" cy="70" r="3.500" fill="#E4577A" />
      </Snapshot>
    ),
  },
  {
    id: "alibi",
    label: "Note: says she was asleep all afternoon",
    x: 14,
    y: 72,
    rotate: -4,
    content: <Note color="#FFE66D">Claims she was asleep all afternoon</Note>,
  },
  {
    id: "frosting",
    label: "Note: pink frosting on whiskers",
    x: 52,
    y: 58,
    rotate: 3,
    content: <Note color="#FFB3C1">Pink frosting on whiskers???</Note>,
  },
  {
    id: "dad",
    label: "Note: Dad was near the kitchen twice",
    x: 82,
    y: 26,
    rotate: 6,
    content: <Note color="#BDE0FE">Dad near the kitchen. Twice.</Note>,
  },
  {
    id: "fork",
    label: "Note: one fork missing from the drawer",
    x: 83,
    y: 66,
    rotate: -5,
    content: (
      <Note color="#FFE66D">One fork missing. Cats do not use forks.</Note>
    ),
  },
];

export function EvidenceBoardDemo() {
  return (
    <div className="flex w-full items-center justify-center px-4 py-10">
      <EvidenceBoard
        label="Who ate the cake?"
        className="max-sm:aspect-3/4"
        items={ITEMS}
        strings={[
          ["cake", "cat"],
          ["cat", "alibi"],
          ["cat", "frosting"],
          ["cake", "dad"],
          ["dad", "fork"],
        ]}
      />
    </div>
  );
}
