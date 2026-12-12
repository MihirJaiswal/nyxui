import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { JSX } from "react";
import { NextjsIcon } from "@/components/global/icons/NextjsIcon";
import { ReactIcon } from "@/components/global/icons/ReactIcon";
import { TypescriptIcon } from "@/components/global/icons/TypescriptIcon";
import { TailwindcssIcon } from "@/components/global/icons/TailwindcssIcon";
import { MotionIcon } from "@/components/global/icons/MotionIcon";
import { ShadcnIcon } from "@/components/global/icons/ShadcnIcon";

type TechComponentType = {
  name: string;
  icon: JSX.Element;
};

/** Technologies with a logo; template pages list theirs by these keys. */
export type TechKey =
  | "nextjs"
  | "react"
  | "typescript"
  | "tailwindcss"
  | "motion"
  | "shadcn";

export const techComponents: Record<TechKey, TechComponentType> = {
  nextjs: {
    name: "Next.js",
    icon: <NextjsIcon className="size-8 bg-white rounded p-1" />,
  },
  react: {
    name: "React",
    icon: <ReactIcon className="size-8" />,
  },
  typescript: {
    name: "TypeScript",
    icon: <TypescriptIcon className="size-8" />,
  },
  tailwindcss: {
    name: "Tailwind CSS",
    icon: <TailwindcssIcon className="size-8" />,
  },
  motion: {
    name: "Motion",
    icon: <MotionIcon className="size-8" />,
  },
  shadcn: {
    name: "shadcn",
    icon: <ShadcnIcon className="size-8 bg-white rounded p-1" />,
  },
};

export default function TechStack({
  technologies,
  className,
}: {
  technologies: TechKey[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-row gap-6 mt-8 pb-10", className)}>
      {technologies.map((tech) => (
        <Tooltip key={tech}>
          <TooltipTrigger>{techComponents[tech].icon}</TooltipTrigger>
          <TooltipContent>
            <p>{techComponents[tech].name}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
