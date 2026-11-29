"use client";

import { ArrowUpRight, Github, Mail, Twitter } from "lucide-react";
import { MagneticButton } from "@/registry/ui/magnetic-button";

const SOCIALS = [
  { label: "GitHub", icon: Github },
  { label: "Twitter", icon: Twitter },
  { label: "Email", icon: Mail },
];

export const MagneticButtonDemo = () => {
  return (
    <div className="flex min-h-96 w-full flex-col items-center justify-center gap-8 rounded-lg bg-background px-4 py-16">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <MagneticButton
          strength={22}
          className="bg-brand px-7 py-3.5 text-background shadow-lg shadow-brand/25"
        >
          Start a project
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </MagneticButton>

        <MagneticButton
          strength={26}
          innerStrength={0.6}
          className="bg-card px-7 py-3.5 text-foreground smooth-shadow-ring-sm"
        >
          View work
        </MagneticButton>
      </div>

      <div className="flex items-center gap-3">
        {SOCIALS.map(({ label, icon: Icon }) => (
          <MagneticButton
            key={label}
            aria-label={label}
            strength={14}
            innerStrength={1.8}
            className="size-11 bg-card p-0 text-muted-foreground smooth-shadow-ring-sm hover:text-foreground"
          >
            <Icon aria-hidden="true" className="size-4" />
          </MagneticButton>
        ))}
      </div>
    </div>
  );
};

export default MagneticButtonDemo;
