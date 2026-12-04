"use client";

import { useState } from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";
import {
  Bell,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  GitPullRequest,
  MessageCircle,
  Package,
  type LucideIcon,
} from "lucide-react";
import type { ExamplePaneProps, SkillExample } from "./types";

interface Note {
  id: string;
  Icon: LucideIcon;
  title: string;
  body: string;
  time: string;
}

const NOTES: readonly Note[] = [
  {
    id: "pr",
    Icon: GitPullRequest,
    title: "Review requested",
    body: "Refactor the stack pose helper",
    time: "now",
  },
  {
    id: "msg",
    Icon: MessageCircle,
    title: "New comment",
    body: "Looks great, ship it after QA",
    time: "2m",
  },
  {
    id: "cal",
    Icon: CalendarClock,
    title: "Standup in 10 min",
    body: "Design sync, room 4",
    time: "8m",
  },
  {
    id: "pkg",
    Icon: Package,
    title: "Release published",
    body: "v2.4.0 is live on the registry",
    time: "21m",
  },
  {
    id: "bell",
    Icon: Bell,
    title: "Usage alert",
    body: "Build minutes at 80% this month",
    time: "1h",
  },
];

const COUNT = NOTES.length;

/** Signed distance from the active card, wrapped into [-count/2, count/2). */
function depthOf(index: number, active: number): number {
  let d = (((index - active) % COUNT) + COUNT) % COUNT;
  if (d >= COUNT / 2) d -= COUNT;
  return d;
}

interface Pose {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  opacity: number;
  brightness: number;
  zIndex: number;
}

/** Every card's pose comes from its depth alone. */
function poseFor(d: number): Pose {
  if (d === -1) {
    // Just left the front: flies off down and to the left, still on top.
    return {
      x: -90,
      y: 56,
      scale: 0.96,
      rotate: -8,
      opacity: 0,
      brightness: 1,
      zIndex: 50,
    };
  }
  if (d < -1) {
    // Parked invisibly at the back, so it fades in where it belongs.
    return {
      x: 0,
      y: -30,
      scale: 0.82,
      rotate: 0,
      opacity: 0,
      brightness: 0.76,
      zIndex: 0,
    };
  }
  return {
    x: 0,
    y: -d * 10,
    scale: 1 - d * 0.06,
    rotate: 0,
    opacity: 1,
    brightness: 1 - d * 0.08,
    zIndex: 40 - d,
  };
}

function NoteCard({ note }: { note: Note }): React.ReactElement {
  const { Icon } = note;
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 smooth-shadow-ring-md smooth-ring-black/10 dark:bg-neutral-900 dark:smooth-ring-white/12">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-[13px] font-medium text-neutral-900 dark:text-neutral-100">
            {note.title}
          </p>
          <span className="shrink-0 text-[11px] text-neutral-400 dark:text-neutral-500">
            {note.time}
          </span>
        </div>
        <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
          {note.body}
        </p>
      </div>
    </div>
  );
}

const STAGE =
  "relative flex size-full flex-col items-center justify-center gap-8 overflow-hidden bg-neutral-50 dark:bg-neutral-950";

/* ---------------------------------------------------------------- Before */

function Before({ tick }: ExamplePaneProps): React.ReactElement {
  const active = tick % COUNT;
  return (
    <div className={STAGE}>
      <div className="relative h-16 w-72">
        {NOTES.map((note, i) => (
          <div
            key={note.id}
            className="absolute inset-x-0 top-0"
            style={{
              zIndex: i === active ? 10 : i,
              transform: `translate(${i * 3}px, ${i * 3}px)`,
            }}
          >
            <NoteCard note={note} />
          </div>
        ))}
      </div>
      <p className="text-xs text-neutral-400 dark:text-neutral-500">
        {active + 1} / {COUNT}
      </p>
    </div>
  );
}

/* ----------------------------------------------------------------- After */

const SPRING: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 30,
  mass: 0.9,
};

function After({ tick }: ExamplePaneProps): React.ReactElement {
  const reduce = useReducedMotion();
  const [offset, setOffset] = useState(0);
  const active = (((tick + offset) % COUNT) + COUNT) % COUNT;
  const transition: Transition = reduce ? { duration: 0 } : SPRING;
  // Announce only user-initiated moves; autoplay ticks stay silent.
  const [announcement, setAnnouncement] = useState("");
  const step = (delta: number): void => {
    setOffset((o) => o + delta);
    const next = (((active + delta) % COUNT) + COUNT) % COUNT;
    setAnnouncement(`${NOTES[next].title}, ${next + 1} of ${COUNT}`);
  };

  return (
    <div className={STAGE}>
      <ul aria-label="Notifications" className="relative h-16 w-72">
        {NOTES.map((note, i) => {
          const d = depthOf(i, active);
          const p = poseFor(d);
          const front = d === 0;
          return (
            <motion.li
              key={note.id}
              aria-hidden={!front}
              inert={!front}
              className="absolute inset-x-0 top-0 origin-top"
              style={{ zIndex: p.zIndex }}
              initial={false}
              animate={{
                x: p.x,
                y: p.y,
                scale: p.scale,
                rotate: p.rotate,
                opacity: p.opacity,
                filter: `brightness(${p.brightness})`,
              }}
              transition={transition}
            >
              <NoteCard note={note} />
            </motion.li>
          );
        })}
      </ul>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Previous notification"
          onClick={() => step(-1)}
          className="flex size-7 items-center justify-center rounded-full bg-white text-neutral-600 smooth-shadow-ring-xs smooth-ring-black/10 hover:text-neutral-900 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          <ChevronLeft className="size-3.5" />
        </button>
        <p className="w-12 text-center text-xs text-neutral-500 tabular-nums dark:text-neutral-400">
          {active + 1} / {COUNT}
        </p>
        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>
        <button
          type="button"
          aria-label="Next notification"
          onClick={() => step(1)}
          className="flex size-7 items-center justify-center rounded-full bg-white text-neutral-600 smooth-shadow-ring-xs smooth-ring-black/10 hover:text-neutral-900 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          <ChevronRight className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

export const cardStacksAndFansExample: SkillExample = {
  Before,
  After,
  caption: "A notification deck cycling on each tick. Same cards, same order.",
  rules: [
    "Every pose derived from depth = index − active",
    "Depth cues stacked: −10px peek, −0.06 scale, −8% brightness",
    "Top-centre origin; z-index from depth, leaving card stays on top",
    "A list with prev/next buttons, hidden cards inert, clicks announced",
  ],
  controls: ["play"],
};
