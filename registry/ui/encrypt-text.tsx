"use client";

import {
  createElement,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ElementType,
} from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface EncryptTextHandle {
  /** Replay the scramble from the start. */
  play: () => void;
}

export interface EncryptTextProps {
  /** The final text to settle on. */
  text: string;
  /**
   * Character pool to sample from while scrambling. Defaults to a mix of
   * letters, digits, and common symbols for a cryptographic feel.
   */
  chars?: string;
  /** Milliseconds between scramble frames. Default `55`. */
  tickMs?: number;
  /**
   * Seconds each character is held in a random state before locking.
   * Higher = each letter cycles longer before settling. Default `0.9`.
   */
  revealSeconds?: number;
  /**
   * When to run the scramble.
   *   - `"mount"`: play once as the component mounts (default).
   *   - `"hover"`: replay on hover or keyboard focus of the element.
   *   - `"inView"`: play the first time the element scrolls into view.
   *   - `"manual"`: never auto-play — call `.play()` through a ref.
   */
  trigger?: "mount" | "hover" | "inView" | "manual";
  /** Delay before the first play, in ms. */
  startDelay?: number;
  /** Which element to render. Default `"span"`. */
  as?: ElementType;
  className?: string;
  /**
   * Classes for the characters that are still scrambling, so the settled
   * text reads clearly against the noise. Default `"opacity-40"`.
   */
  scrambleClassName?: string;
}

const DEFAULT_POOL =
  "!@#$%^&*()_+-={}[]<>?/|\\ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

/**
 * Letters scramble through a pool of random characters before settling on
 * the target text, one character at a time. Spaces and other whitespace are
 * held constant so word boundaries stay legible mid-scramble. Screen readers
 * get the final text only, and the scramble is skipped entirely when the
 * user prefers reduced motion.
 */
export const EncryptText = forwardRef<EncryptTextHandle, EncryptTextProps>(
  function EncryptText(
    {
      text,
      chars = DEFAULT_POOL,
      tickMs = 55,
      revealSeconds = 0.9,
      trigger = "mount",
      startDelay = 0,
      as,
      className,
      scrambleClassName = "opacity-40",
    },
    ref,
  ) {
    const tag: ElementType = as ?? "span";
    const [display, setDisplay] = useState(text);
    // Characters settle left-to-right, so the settled part is always a
    // prefix — tracking its length is enough to style the two halves.
    const [settledCount, setSettledCount] = useState(Infinity);
    const rootRef = useRef<HTMLElement>(null);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const reduceMotion = useReducedMotion();

    const stop = useCallback(() => {
      if (timer.current !== null) clearTimeout(timer.current);
      timer.current = null;
    }, []);

    const play = useCallback(() => {
      // Clear anything running so a replay doesn't fight itself.
      stop();
      if (reduceMotion) {
        setDisplay(text);
        setSettledCount(Infinity);
        return;
      }

      const pool = chars.length > 0 ? chars : DEFAULT_POOL;
      const letters = [...text];
      let start = 0;

      const tick = () => {
        if (start === 0) start = Date.now();
        const elapsed = (Date.now() - start) / 1000;
        // Each character settles at a time proportional to its index, so
        // the reveal fans out left-to-right.
        const settled = Math.min(
          letters.length,
          Math.floor((elapsed / revealSeconds) * letters.length),
        );
        const next = letters.map((char, i) => {
          if (i < settled || char.trim() === "") return char; // whitespace: never scramble.
          return pool.charAt(Math.floor(Math.random() * pool.length));
        });

        if (settled >= letters.length) {
          timer.current = null;
          setDisplay(text);
          setSettledCount(Infinity);
          return;
        }
        setDisplay(next.join(""));
        setSettledCount(settled);
        timer.current = setTimeout(tick, tickMs);
      };

      timer.current = setTimeout(tick, startDelay);
    }, [chars, text, revealSeconds, tickMs, startDelay, reduceMotion, stop]);

    useImperativeHandle(ref, () => ({ play }), [play]);

    // Settle on the new target whenever it changes, and always clean up.
    useEffect(() => {
      setDisplay(text);
      setSettledCount(Infinity);
      return stop;
    }, [text, stop]);

    // Mount trigger.
    useEffect(() => {
      if (trigger === "mount") play();
      return stop;
    }, [trigger, play, stop]);

    // InView trigger — plays once, the first time it scrolls into view.
    useEffect(() => {
      if (trigger !== "inView") return;
      const node = rootRef.current;
      if (!node || typeof IntersectionObserver === "undefined") return;
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            play();
            observer.disconnect();
          }
        },
        { threshold: 0.3 },
      );
      observer.observe(node);
      return () => observer.disconnect();
    }, [trigger, play]);

    const replay = trigger === "hover" ? () => play() : undefined;
    // Split by code point so emoji and astral characters stay whole.
    const glyphs = Array.from(display);

    return createElement(
      tag,
      {
        ref: rootRef,
        className: cn("inline-block", className),
        onMouseEnter: replay,
        onFocus: replay,
      },
      <span className="sr-only">{text}</span>,
      <span aria-hidden="true">
        {settledCount === Infinity ? (
          display
        ) : (
          <>
            {glyphs.slice(0, settledCount).join("")}
            <span className={scrambleClassName}>
              {glyphs.slice(settledCount).join("")}
            </span>
          </>
        )}
      </span>,
    );
  },
);

export default EncryptText;
