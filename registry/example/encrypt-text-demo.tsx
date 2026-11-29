"use client";

import { useRef, useState } from "react";
import {
  EncryptText,
  type EncryptTextHandle,
} from "@/registry/ui/encrypt-text";

const PHRASES = [
  "DESIGN SHARP · SHIP FAST",
  "LESS CODE · MORE IMPACT",
  "UI THAT FEEL ALIVE",
];

const LINKS = ["Work", "Studio", "Journal", "Contact"];

export const EncryptTextDemo = () => {
  const [index, setIndex] = useState(0);
  const status = useRef<EncryptTextHandle>(null);

  return (
    <div className="flex min-h-96 w-full items-center justify-center rounded-lg bg-background px-4 py-12">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-card smooth-shadow-ring-lg">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-border/60 px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-foreground/15" />
            <span className="size-2.5 rounded-full bg-foreground/15" />
            <span className="size-2.5 rounded-full bg-foreground/15" />
          </div>
          <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
            transmission.log
          </span>
        </div>

        <div className="flex flex-col gap-8 p-6 sm:p-8">
          {/* Mount trigger — keyed so each cycle remounts and re-scrambles. */}
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] tracking-widest text-brand uppercase">
              ● incoming
            </span>
            <EncryptText
              key={index}
              as="h3"
              text={PHRASES[index]}
              revealSeconds={1.2}
              scrambleClassName="text-brand opacity-70"
              className="font-mono text-lg font-medium tracking-[0.14em] text-foreground sm:text-2xl"
            />
          </div>

          {/* Hover trigger on a nav. */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Demo">
            {LINKS.map((link) => (
              <a
                key={link}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="font-mono text-xs tracking-widest text-muted-foreground uppercase outline-none transition-colors hover:text-foreground focus-visible:text-foreground"
              >
                <EncryptText text={link} trigger="hover" revealSeconds={0.4} />
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-between gap-4 border-t border-border/60 pt-5">
            <EncryptText
              ref={status}
              text={`PACKET ${String(index + 1).padStart(2, "0")} / ${String(PHRASES.length).padStart(2, "0")} — VERIFIED`}
              trigger="manual"
              className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase"
            />
            <button
              type="button"
              onClick={() => {
                setIndex((n) => (n + 1) % PHRASES.length);
                // Wait a tick so the status line has its new text.
                setTimeout(() => status.current?.play(), 0);
              }}
              className="shrink-0 rounded-full bg-foreground px-4 py-2 font-mono text-[10px] tracking-widest text-background uppercase transition-transform hover:scale-105 active:scale-95"
            >
              Decrypt next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EncryptTextDemo;
