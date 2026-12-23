"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Stitch, type StitchShape } from "@/registry/ui/stitch";

const CAMP_PATCH: StitchShape[] = [
  {
    d: "M100 8A92 92 0 1 1 99.9 8Z",
    color: "#F2A65A",
    angle: 0,
  },
  {
    d: "M132 44A21 21 0 1 1 131.9 44Z",
    color: "#FFF1CF",
    angle: 45,
  },
  {
    d: "M12 128L62 62L92 102L118 74L188 130A92 92 0 0 1 12 128Z",
    color: "#2F5D73",
    angle: 62,
  },
  {
    d: "M62 62L78 83L69 90L61 82L52 90L46 83Z",
    color: "#FFF1CF",
    angle: 20,
  },
  {
    d: "M10 122Q58 112 100 132T190 122A92 92 0 0 1 10 122Z",
    color: "#1F7A54",
    angle: -18,
  },
  {
    d: "M100 112L136 168H64Z",
    color: "#E2452F",
    angle: 78,
  },
  { d: "M100 128L114 168H86Z", color: "#4A1420", angle: 0 },
  {
    d: "M100 8A92 92 0 1 1 99.9 8Z",
    color: "#4A1420",
    type: "satin",
    width: 11,
  },
];

export function StitchDemo() {
  const [run, setRun] = useState(0);

  return (
    <div className="flex w-full flex-col items-center gap-8 px-6 py-14">
      <Stitch
        key={run}
        shapes={CAMP_PATCH}
        label="Embroidered camp patch with a red tent below snowy mountains"
        duration={7}
      />
      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
      >
        <RotateCcw className="size-4" aria-hidden />
        Sew again
      </button>
    </div>
  );
}
