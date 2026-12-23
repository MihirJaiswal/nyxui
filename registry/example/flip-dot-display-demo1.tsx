"use client";

import { useEffect, useState } from "react";
import { FlipDotDisplay } from "@/registry/ui/flip-dot-display";

const readClock = (): string =>
  new Date().toLocaleTimeString("en-GB", { hour12: false });

export function FlipDotDisplayClockDemo() {
  // Empty until mounted: the server's clock is not the visitor's.
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = (): void => setTime(readClock());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex w-full items-center justify-center px-4 py-16">
      <FlipDotDisplay
        frames={time}
        columns={48}
        rows={11}
        sweep={4}
        onColor="#FF6B3D"
        className="max-w-xl"
      />
    </div>
  );
}
