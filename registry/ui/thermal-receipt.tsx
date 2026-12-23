"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface ReceiptLine {
  label: string;
  value?: string;
  /** Print larger and bolder, for totals. */
  strong?: boolean;
}

export interface ThermalReceiptProps {
  /** Printed large at the top, usually the shop's name. */
  title: string;
  /** Small print under the title, such as an address or date. */
  subtitle?: string;
  /** Lines to print. `"rule"` prints a dashed line. */
  lines: (ReceiptLine | "rule")[];
  /** Message at the bottom. */
  footer?: string;
  /** Prints a decorative barcode with this text under it. */
  code?: string;
  /** Milliseconds between one line and the next. Default `130`. */
  speed?: number;
  /** Called once the last line is out. */
  onPrinted?: () => void;
  /** Called when the receipt is torn off. */
  onTear?: () => void;
  className?: string;
}

/** How far the paper has to be pulled before it rips, in pixels. */
const TEAR_DISTANCE = 56;
const TEETH = 28;

/** Zigzag along the bottom, where the last customer's receipt was torn. */
const TORN_EDGE = `polygon(0 0, 100% 0, ${Array.from(
  { length: TEETH * 2 + 1 },
  (_, i) =>
    `${(100 - (i / (TEETH * 2)) * 100).toFixed(2)}% ${i % 2 ? "100%" : "calc(100% - 7px)"}`,
).join(", ")})`;

function Barcode({ code }: { code: string }) {
  const bars: { x: number; width: number }[] = [];
  let x = 0;
  for (const char of `*${code}*`) {
    const bits = char.charCodeAt(0);
    for (let i = 0; i < 4; i++) {
      const width = 1 + ((bits >> i) & 1) * 1.5;
      bars.push({ x, width });
      x += width + 1 + ((bits >> (i + 2)) & 1);
    }
  }
  return (
    <svg
      viewBox={`0 0 ${x} 30`}
      preserveAspectRatio="none"
      className="h-10 w-full"
      aria-hidden
    >
      {bars.map((bar) => (
        <rect key={bar.x} x={bar.x} width={bar.width} height="30" />
      ))}
    </svg>
  );
}

/** Straight along the top, saw teeth along the bottom. */
const CUTTER_TEETH = `polygon(0 0, 100% 0, ${Array.from(
  { length: 89 },
  (_, i) => `${(100 - (i / 88) * 100).toFixed(2)}% ${i % 2 ? 100 : 60}%`,
).join(", ")})`;

/** The front of the printer. The paper is drawn between its two layers. */
function PrinterMouth({ printing }: { printing: boolean }): React.JSX.Element {
  return (
    <>
      <div
        aria-hidden
        className="relative h-14 w-full rounded-xl"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #57575C, #3A3A3E 12%, #2B2B2E 60%, #1D1D1F)",
          boxShadow:
            "inset 0 1px 0 rgb(255 255 255 / 0.22), inset 0 -1px 0 rgb(0 0 0 / 0.6), 0 6px 14px rgb(0 0 0 / 0.3)",
        }}
      >
        <span
          className={cn(
            "absolute top-2 right-4 size-1.5 rounded-full transition-colors",
            printing ? "bg-green-400" : "bg-green-900",
          )}
        />
        {/* The opening: deep black, with light catching its lower lip. */}
        <div
          className="absolute inset-x-2 top-5 h-4 rounded-sm bg-black"
          style={{
            boxShadow:
              "0 1px 0 rgb(255 255 255 / 0.28), 0 -1px 0 rgb(0 0 0 / 0.7), 0 0 0 2px rgb(0 0 0 / 0.25)",
          }}
        />
      </div>
      {/* Steel cutter along the top of the opening, in front of the paper. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-2.5 top-5 z-10 h-2.5"
        style={{ filter: "drop-shadow(0 2px 1.5px rgb(0 0 0 / 0.55))" }}
      >
        <div
          className="size-full"
          style={{
            backgroundImage:
              "linear-gradient(180deg, #6F7277, #D5D8DC 35%, #8B8F95 60%, #C3C6CB)",
            clipPath: CUTTER_TEETH,
          }}
        />
      </div>
    </>
  );
}

/**
 * Prints a receipt out of a slot, one line at a time. Pull it down, or press
 * the button, to tear it off. Change the `key` to print another.
 */
export function ThermalReceipt({
  title,
  subtitle,
  lines,
  footer,
  code,
  speed = 130,
  onPrinted,
  onTear,
  className,
}: ThermalReceiptProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const [fed, setFed] = useState(0);
  const [torn, setTorn] = useState(false);
  const onPrintedRef = useRef(onPrinted);

  // The header, footer and code feed through as a few lines each.
  const total = lines.length + 3 + (footer ? 2 : 0) + (code ? 4 : 0);
  const printed = fed >= total;

  useEffect(() => {
    onPrintedRef.current = onPrinted;
  }, [onPrinted]);

  useEffect(() => {
    if (!inView || printed) return;
    if (reduceMotion || speed <= 0) {
      setFed(total);
      return;
    }
    const timer = setTimeout(() => setFed((n) => n + 1), speed);
    return () => clearTimeout(timer);
  }, [fed, inView, printed, reduceMotion, speed, total]);

  useEffect(() => {
    if (printed) onPrintedRef.current?.();
  }, [printed]);

  const tear = (): void => {
    if (!printed || torn) return;
    setTorn(true);
    onTear?.();
  };

  const handleDragEnd = (_event: unknown, info: PanInfo): void => {
    if (info.offset.y > TEAR_DISTANCE || info.velocity.y > 700) tear();
  };

  return (
    <div
      ref={ref}
      className={cn("relative flex w-72 flex-col items-center", className)}
    >
      <PrinterMouth printing={inView && !printed} />

      {/* Cuts the paper off inside the mouth but lets it fall freely below. */}
      <div
        className="relative -mt-7 w-full px-4"
        style={{ clipPath: "inset(0 -100vmax -100vmax -100vmax)" }}
      >
        <AnimatePresence>
          {!torn && (
            <motion.div
              key="paper"
              initial={{ y: "-100%" }}
              animate={{ y: `${-(1 - Math.min(1, fed / total)) * 100}%` }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : {
                      y: 260,
                      rotate: 9,
                      opacity: 0,
                      transition: { duration: 0.6, ease: [0.4, 0, 0.9, 0.6] },
                    }
              }
              transition={{ duration: reduceMotion ? 0 : 0.09, ease: "linear" }}
              className="drop-shadow-lg"
            >
              <motion.div
                drag={printed && !reduceMotion ? "y" : false}
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.5 }}
                onDragEnd={handleDragEnd}
                className={cn(
                  "relative select-none",
                  printed && "cursor-grab active:cursor-grabbing",
                )}
              >
                {/* More of the roll, seen when the paper is pulled. */}
                <motion.div
                  aria-hidden
                  exit={{ opacity: 0, transition: { duration: 0 } }}
                  className="absolute inset-x-0 -top-40 h-41 bg-stone-50"
                />
                <div
                  className="relative bg-stone-50 px-5 pt-10 pb-7 font-mono text-xs leading-5 text-neutral-800"
                  style={{ clipPath: TORN_EDGE }}
                >
                  <p className="text-center text-lg leading-6 font-bold">
                    {title}
                  </p>
                  {subtitle && (
                    <p className="mt-1 text-center whitespace-pre-line">
                      {subtitle}
                    </p>
                  )}
                  <ul className="mt-4">
                    {lines.map((line, index) =>
                      line === "rule" ? (
                        <li
                          key={index}
                          aria-hidden
                          className="my-2 border-t border-dashed border-neutral-500"
                        />
                      ) : (
                        <li
                          key={index}
                          className={cn(
                            "flex justify-between gap-4",
                            line.strong && "text-base leading-7 font-bold",
                          )}
                        >
                          <span>{line.label}</span>
                          {line.value && (
                            <span className="shrink-0 tabular-nums">
                              {line.value}
                            </span>
                          )}
                        </li>
                      ),
                    )}
                  </ul>
                  {footer && (
                    <p className="mt-4 text-center whitespace-pre-line">
                      {footer}
                    </p>
                  )}
                  {code && (
                    <div className="mt-4 text-center">
                      <Barcode code={code} />
                      <p className="mt-1">{code}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* The paper is still in shadow as it leaves the mouth. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-4 top-0 h-3 bg-linear-to-b from-black/80 to-transparent"
        />
      </div>

      <button
        type="button"
        onClick={tear}
        disabled={!printed || torn}
        className="mt-5 rounded-full px-4 py-2 text-sm font-medium text-foreground transition-opacity hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-0"
      >
        Tear off
      </button>
    </div>
  );
}

export default ThermalReceipt;
