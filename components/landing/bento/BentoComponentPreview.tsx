"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "motion/react";
import { useIsMobile } from "@/hooks/use-media-query";
import { useT } from "@/components/i18n/I18nProvider";

export type BentoComponentName =
  | "Custom Pointer"
  | "Glitch Button"
  | "Image Ripple"
  | "Keyboard"
  | "Terminal";

const CustomPointerPreview = dynamic(
  () =>
    import("@/components/landing/bento/CustomPointer").then(
      (module) => module.CustomPointer,
    ),
  { ssr: false },
);

const ImageRipplePreview = dynamic(
  () => import("@/components/landing/bento/ImageRipple"),
  { ssr: false },
);

const InteractiveKeyboard = dynamic(() => import("@/registry/ui/keyboard"), {
  ssr: false,
});

const InteractiveTerminal = dynamic(() => import("@/registry/ui/terminal"), {
  ssr: false,
});

const GlitchButton = dynamic(
  () =>
    import("@/registry/ui/glitch-button").then((module) => module.GlitchButton),
  { ssr: false },
);

interface BentoComponentPreviewProps {
  name: BentoComponentName;
}

/**
 * Mounts a preview only once its cell is about to scroll into view. The bento
 * grid sits below the fold, and mounting at hydration made every visitor
 * download three.js (the ripple), the keyboard and the terminal straight
 * away, competing with the hero.
 */
export function BentoComponentPreview({
  name,
}: BentoComponentPreviewProps): React.ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "300px 0px" });
  if (!near) {
    return <div ref={ref} aria-hidden="true" className="absolute inset-4" />;
  }
  return <BentoPreviewContent name={name} />;
}

function BentoPreviewContent({
  name,
}: BentoComponentPreviewProps): React.ReactElement {
  const isMobile = useIsMobile();
  const t = useT();
  if (name === "Image Ripple") {
    return (
      <div className="absolute inset-4 flex items-center justify-center overflow-hidden rounded-2xl">
        <div className="origin-center">
          <ImageRipplePreview />
        </div>
      </div>
    );
  }

  if (name === "Custom Pointer") {
    return (
      <div className="absolute inset-4 overflow-hidden rounded-2xl">
        <CustomPointerPreview />
      </div>
    );
  }

  if (name === "Keyboard") {
    return (
      <div className="absolute inset-4 flex items-center justify-center overflow-hidden rounded-2xl">
        <div className="w-max origin-center scale-38 sm:scale-52 md:scale-70 lg:scale-48 xl:scale-50">
          <InteractiveKeyboard
            layout={isMobile ? "compact" : "standard"}
            showFunctionKeys
            showNavigationCluster
            allowPhysicalKeyboard
            rotateX={0}
            className="p-0"
          />
        </div>
      </div>
    );
  }

  if (name === "Terminal") {
    return (
      <div className="absolute inset-4 flex items-center justify-center overflow-hidden rounded-2xl p-4">
        <div className="w-full origin-center scale-60 sm:scale-55 md:scale-60 lg:scale-90 grid lg:block items-center justify-center">
          <InteractiveTerminal
            command="npx shadcn add @nyxui/keyboard"
            steps={[...t.landing.bento.terminal.steps]}
            finalMessage={t.landing.bento.terminal.finalMessage}
            autoExecute
            repeat
            repeatDelay={4200}
            stepDelay={650}
            typingDelay={28}
            title="nyx install"
            variant="retro"
            className="w-113 lg:w-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-4 flex items-center justify-center overflow-hidden rounded-2xl p-6">
      <GlitchButton
        glitchAlways
        className="rounded-xl bg-neutral-900 px-6 py-4 text-lg sm:text-2xl md:text-3xl border"
        bgClassName="bg-neutral-900"
        textClassName="text-white"
      >
        {t.landing.bento.glitchButton}
      </GlitchButton>
    </div>
  );
}
