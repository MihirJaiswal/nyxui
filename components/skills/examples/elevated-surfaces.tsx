"use client";

import { motion, useReducedMotion } from "motion/react";
import { Link2, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExamplePaneProps, SkillExample } from "./types";

const MEMBERS = [
  {
    name: "Ava Chen",
    role: "Owner",
    initials: "AC",
    tone: "bg-amber-200 text-amber-900",
  },
  {
    name: "Leo Park",
    role: "Editor",
    initials: "LP",
    tone: "bg-sky-200 text-sky-900",
  },
  {
    name: "Mia Ross",
    role: "Viewer",
    initials: "MR",
    tone: "bg-emerald-200 text-emerald-900",
  },
] as const;

function SharePopover({ zoomed }: { zoomed: boolean }): React.ReactElement {
  const reduce = useReducedMotion();

  return (
    <div className="flex size-full items-center justify-center overflow-hidden bg-neutral-100 p-6">
      <motion.div
        animate={{ scale: zoomed ? 3.2 : 1 }}
        transition={
          reduce
            ? { duration: 0 }
            : { type: "spring", stiffness: 220, damping: 28 }
        }
        style={{ transformOrigin: "100% 40%" }}
        className="w-64 rounded-xl bg-white p-4 text-neutral-900 smooth-shadow-ring-lg smooth-ring-black/10"
      >
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Share project</p>
          <Lock className="size-3.5 text-neutral-400" />
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-neutral-100 px-2.5 py-2 text-xs text-neutral-500">
          <Link2 className="size-3.5" />
          <span className="truncate">nyxui.com/p/launch-site</span>
        </div>
        <ul className="mt-3 flex flex-col gap-2.5">
          {MEMBERS.map((m) => (
            <li key={m.name} className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex size-6 items-center justify-center rounded-full text-[10px] font-medium",
                  m.tone,
                )}
              >
                {m.initials}
              </span>
              <span className="flex-1 text-xs">{m.name}</span>
              <span className="text-xs text-neutral-500">{m.role}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

function After({ zoomed }: ExamplePaneProps): React.ReactElement {
  return <SharePopover zoomed={zoomed} />;
}

export const elevatedSurfacesExample: SkillExample = {
  After,
  caption:
    "A share popover. Zoom into the right edge: one hairline that melts into the shadow.",
  rules: [
    "No border paired with a shadow on the same element",
    "Hairline ring baked into a layered shadow",
    "Shadow size matched to z-order (popover = lg)",
  ],
  controls: ["zoom"],
};
