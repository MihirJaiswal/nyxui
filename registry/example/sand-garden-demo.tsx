"use client";

import { useRef } from "react";
import { SandGarden, type SandGardenHandle } from "@/registry/ui/sand-garden";

export function SandGardenDemo() {
  const garden = useRef<SandGardenHandle>(null);

  return (
    <div className="flex w-full flex-col items-center gap-5 px-4 py-10">
      <SandGarden ref={garden} />
      <button
        type="button"
        onClick={() => garden.current?.smooth()}
        className="rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
      >
        Smooth the sand
      </button>
    </div>
  );
}
