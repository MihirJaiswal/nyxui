"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useReducedMotion, type Transition } from "motion/react";

/** The five numbers that decide how an interface moves. */
export interface MotionTheme {
  /** Roughly how long one movement takes, in seconds. */
  duration: number;
  /** Overshoot, from `0` (none) to `0.8` (very springy). */
  bounce: number;
  /** Delay between siblings that animate in sequence, in seconds. */
  stagger: number;
  /** Multiplier on how far things travel. `1` keeps the component's own distance. */
  travel: number;
  /** Curve for movements that leave the screen, where a spring makes no sense. */
  ease: readonly [number, number, number, number];
}

export const motionThemes = {
  calm: {
    duration: 0.6,
    bounce: 0,
    stagger: 0.045,
    travel: 0.6,
    ease: [0.4, 0, 0.2, 1],
  },
  snappy: {
    duration: 0.22,
    bounce: 0.1,
    stagger: 0.015,
    travel: 0.8,
    ease: [0.2, 0, 0, 1],
  },
  playful: {
    duration: 0.45,
    bounce: 0.55,
    stagger: 0.04,
    travel: 1.4,
    ease: [0.3, 0, 0.4, 1],
  },
  cinematic: {
    duration: 1,
    bounce: 0,
    stagger: 0.07,
    travel: 1.3,
    ease: [0.16, 1, 0.3, 1],
  },
} as const satisfies Record<string, MotionTheme>;

export type MotionThemeName = keyof typeof motionThemes;

export interface SpringPhysics {
  stiffness: number;
  damping: number;
}

/** A theme turned into values components can hand straight to Motion. */
export interface ResolvedMotionTheme {
  duration: number;
  stagger: number;
  travel: number;
  /** Raw spring numbers, for `useSpring` and `dragTransition`. */
  physics: SpringPhysics;
  /** For anything arriving or moving. Carries the theme's bounce. */
  spring: Transition;
  /** For anything closing or collapsing. Never overshoots. */
  settle: Transition;
  /** For anything leaving the screen. */
  exit: Transition;
}

/** Converts duration and bounce to a unit-mass spring. */
function toPhysics(duration: number, bounce: number): SpringPhysics {
  const frequency = (2 * Math.PI) / (Math.max(duration, 0.05) * 1.2);
  const dampingRatio = 1 - Math.min(Math.max(bounce, 0), 0.9);
  return {
    stiffness: Math.round(frequency ** 2),
    damping: Math.round(2 * dampingRatio * frequency * 10) / 10,
  };
}

export function resolveMotionTheme(
  theme: MotionTheme,
  reduceMotion = false,
): ResolvedMotionTheme {
  if (reduceMotion) {
    const still: Transition = { duration: 0 };
    return {
      duration: 0,
      stagger: 0,
      // Left alone so the server and the browser render the same start state.
      travel: theme.travel,
      // Springs can't take zero time, so this is as short as they get.
      physics: toPhysics(0.05, 0),
      spring: still,
      settle: still,
      exit: still,
    };
  }
  const physics = toPhysics(theme.duration, theme.bounce);
  const [x1, y1, x2, y2] = theme.ease;
  return {
    duration: theme.duration,
    stagger: theme.stagger,
    travel: theme.travel,
    physics,
    spring: { type: "spring", ...physics },
    settle: { type: "spring", ...toPhysics(theme.duration, 0) },
    exit: { duration: theme.duration, ease: [x1, y1, x2, y2] },
  };
}

const MotionThemeContext = createContext<ResolvedMotionTheme | null>(null);

export interface MotionThemeProviderProps {
  /**
   * A built-in theme name, or your own numbers. `null` gives the components
   * inside their original timing back.
   */
  theme: MotionThemeName | MotionTheme | null;
  children: ReactNode;
}

/**
 * Gives every Nyx UI component inside it the same way of moving. A prop set
 * on a component still wins over the theme, and people who ask for reduced
 * motion get instant changes.
 */
export function MotionThemeProvider({
  theme,
  children,
}: MotionThemeProviderProps): React.ReactElement {
  const reduceMotion = useReducedMotion() ?? false;
  const value = useMemo(
    () =>
      theme === null
        ? null
        : resolveMotionTheme(
            typeof theme === "string" ? motionThemes[theme] : theme,
            reduceMotion,
          ),
    [theme, reduceMotion],
  );
  return (
    <MotionThemeContext.Provider value={value}>
      {children}
    </MotionThemeContext.Provider>
  );
}

/** The theme in effect, or `null` when components should use their own timing. */
export function useMotionTheme(): ResolvedMotionTheme | null {
  return useContext(MotionThemeContext);
}
