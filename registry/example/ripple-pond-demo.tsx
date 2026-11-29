"use client";

import { RipplePond } from "@/registry/ui/ripple-pond";

export const RipplePondDemo = () => {
  return (
    <div className="relative h-112 w-full overflow-hidden rounded-lg bg-background">
      <RipplePond rain className="h-full w-full rounded-none" />
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
        <p className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Still waters
        </p>
        <p className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
          click · drag · hover
        </p>
      </div>
    </div>
  );
};

export default RipplePondDemo;
