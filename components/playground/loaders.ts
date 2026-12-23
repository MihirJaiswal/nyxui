import type {
  ComponentDefinition,
  PlaygroundComponent,
} from "@/types/playground";

/**
 * Code loaders for the playground's live preview.
 *
 * Kept apart from ./registry on purpose: the registry is imported by server
 * components (the home page), and Next.js ships every client component
 * reachable from a server page, even through import(). Import this file
 * only from client code that renders a component.
 */

type ComponentModule = Record<string, unknown>;

const componentLoaders: Record<string, () => Promise<ComponentModule>> = {
  "cyberpunk-card": () => import("@/registry/ui/cyberpunk-card"),
  "animated-code-block": () => import("@/registry/ui/animated-code-block"),
  keyboard: () => import("@/registry/ui/keyboard"),
  "3d-layered-card": () => import("@/registry/ui/3d-layered-card"),
  "lamp-heading": () => import("@/registry/ui/lamp-heading"),
  "morphing-blob": () => import("@/registry/ui/morphing-blob"),
  "github-repo-card": () => import("@/registry/ui/github-repo-card"),
  "glow-card": () => import("@/registry/ui/glow-card"),
  "music-player": () => import("@/registry/ui/music-player"),
  "grainy-background": () =>
    import("@/registry/ui/grainy-background").then((m) => ({
      default: m.GrainyBackground,
    })),
  "water-ripple-effect": () => import("@/registry/ui/water-ripple-effect"),
  "custom-cursor": () => import("@/registry/ui/custom-cursor"),
  "apple-glass-effect": () =>
    import("@/components/playground/wrappers/apple-glass-effect"),
  "bubble-background": () => import("@/registry/ui/bubble-background"),
  // Uses a playground wrapper — motion/react's `useInView` returns stale
  // `false` under the preview's Suspense boundary, so the real component
  // never reaches "visible". See the wrapper file for details.
  "animated-text": () =>
    import("@/components/playground/wrappers/animated-text"),
  "glitch-button": () => import("@/registry/ui/glitch-button"),
  "dynamic-ripple": () => import("@/registry/ui/dynamic-ripple"),
  terminal: () => import("@/registry/ui/terminal"),
  "matrix-code-rain": () => import("@/registry/ui/matrix-code-rain"),
  "image-scanner": () => import("@/registry/ui/image-scanner"),
  marquee: () => import("@/registry/ui/marquee"),
  "image-comparison": () => import("@/registry/ui/image-comparison"),
  "ms-paint": () => import("@/registry/ui/ms-paint"),
  "reveal-card": () => import("@/registry/ui/reveal-card"),
  scribble: () => import("@/registry/ui/scribble"),
  "pop-text": () => import("@/registry/ui/pop-text"),
  "halo-ring": () => import("@/registry/ui/halo-ring"),
  "flip-text": () => import("@/registry/ui/flip-text"),
  "shuffle-loader": () => import("@/registry/ui/shuffle-loader"),
  "shining-card": () => import("@/registry/ui/shining-card"),
  "typing-words": () => import("@/registry/ui/typing-words"),
  // Uses a playground wrapper — the real component's intrinsic width is 0
  // in shrink-to-fit flex containers and the props panel can only pass
  // string identifiers for icons. See the wrapper file for details.
  "logo-cycle": () => import("@/components/playground/wrappers/logo-cycle"),
  "liquid-metal-button": () => import("@/registry/ui/liquid-metal-button"),
  "ascii-text": () => import("@/registry/ui/ascii-text"),
  // Wrappers supply what the props panel can't serialise (data, render
  // functions, a sized stage). See each file's header comment.
  "audio-waveform": () =>
    import("@/components/playground/wrappers/audio-waveform"),
  "card-stack": () => import("@/components/playground/wrappers/card-stack"),
  "ripple-pond": () => import("@/components/playground/wrappers/ripple-pond"),
  "scroll-image-trail": () =>
    import("@/components/playground/wrappers/scroll-image-trail"),
  "encrypt-text": () => import("@/registry/ui/encrypt-text"),
  "magnetic-button": () => import("@/registry/ui/magnetic-button"),
  "orbit-loader": () => import("@/registry/ui/orbit-loader"),
  "confidence-text": () => import("@/registry/ui/confidence-text"),
  "contact-sheet": () => import("@/registry/ui/contact-sheet"),
  "evidence-board": () =>
    import("@/components/playground/wrappers/evidence-board"),
  "flip-dot-display": () => import("@/registry/ui/flip-dot-display"),
  "lenticular-card": () =>
    import("@/components/playground/wrappers/lenticular-card"),
  "radio-tuner": () => import("@/registry/ui/radio-tuner"),
  "risograph-image": () => import("@/registry/ui/risograph-image"),
  "sand-garden": () => import("@/registry/ui/sand-garden"),
  "slide-projector": () => import("@/registry/ui/slide-projector"),
  stitch: () => import("@/registry/ui/stitch"),
  "thermal-receipt": () =>
    import("@/components/playground/wrappers/thermal-receipt"),
  "zipper-reveal": () =>
    import("@/components/playground/wrappers/zipper-reveal"),
};

/** Whether the playground can render `slug` live. */
export function hasPlaygroundLoader(slug: string | undefined): boolean {
  return slug !== undefined && slug in componentLoaders;
}

/** Loads a registry component's module and picks the export to render. */
export async function loadPlaygroundComponent(
  component: ComponentDefinition,
): Promise<{ default: PlaygroundComponent }> {
  const loader = componentLoaders[component.slug ?? ""];
  if (!loader) {
    throw new Error(`No playground loader for "${component.slug}"`);
  }
  const mod = await loader();
  const candidate =
    component.importType === "default"
      ? mod.default
      : (mod[component.exportName ?? component.component] ?? mod.default);
  return { default: candidate as PlaygroundComponent };
}
