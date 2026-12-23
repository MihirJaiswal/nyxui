"use client";

/**
 * Playground wrapper for `GlassContainer`.
 *
 * Glass is invisible on the playground's plain background, so this puts the
 * glass tool's scenes behind it and lets you drag the pane over them. The
 * scene is only for the preview and stays out of the copied code.
 */

import { useRef } from "react";
import { motion } from "motion/react";
import {
  GlassContainer,
  type GlassContainerProps,
} from "@/registry/ui/apple-glass-effect";
import {
  type Scene,
  SceneArt,
  SceneText,
} from "@/components/tools/glass/scenes";

type Props = GlassContainerProps & {
  backdrop: Scene;
  width: number;
  height: number;
};

const HEADLINE: Record<Scene, string> = {
  abyss: "Deep Dome",
  spectrum: "Prism Warp",
  caustic: "Clear Crystal",
  frost: "Frost Veil",
};

export default function GlassPlayground({
  backdrop,
  width,
  height,
  children,
  ...props
}: Props): React.ReactElement {
  const stageRef = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={stageRef}
      className="relative flex h-136 w-full items-center justify-center overflow-hidden rounded-xl"
    >
      <SceneArt scene={backdrop} />
      <SceneText scene={backdrop} headline={HEADLINE[backdrop]} />
      <motion.div
        drag
        dragConstraints={stageRef}
        dragElastic={0.1}
        dragMomentum={false}
        className="relative cursor-grab touch-none select-none active:cursor-grabbing"
      >
        <GlassContainer {...props} style={{ width, height }}>
          {children}
        </GlassContainer>
      </motion.div>
    </div>
  );
}
