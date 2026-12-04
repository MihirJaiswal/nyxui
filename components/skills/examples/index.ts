import type { SkillExample } from "./types";
import { asciiCreaturesExample } from "./ascii-creatures";
import { neoBrutalismExample } from "./neo-brutalism";
import { skeuomorphismExample } from "./skeuomorphism";
import { claymorphismExample } from "./claymorphism";
import { neumorphismExample } from "./neumorphism";
import { glassmorphismExample } from "./glassmorphism";
import { imageTreatmentExample } from "./image-treatment";
import { gesturePhysicsExample } from "./gesture-physics";
import { lightboxAndDialogsExample } from "./lightbox-and-dialogs";
import { ambientIdleLifeExample } from "./ambient-idle-life";
import { animationPerformanceExample } from "./animation-performance";
import { menuOverlaysExample } from "./menu-overlays";
import { siteHeadersExample } from "./site-headers";
import { showcaseGalleriesExample } from "./showcase-galleries";
import { siteFootersExample } from "./site-footers";
import { bentoGridsExample } from "./bento-grids";
import { ditherAndPixelEffectsExample } from "./dither-and-pixel-effects";
import { uiSoundDesignExample } from "./ui-sound-design";
import { borderGlowCardsExample } from "./border-glow-cards";
import { productUiMockupsExample } from "./product-ui-mockups";
import { scriptedDemosExample } from "./scripted-demos";
import { animatedBeamsExample } from "./animated-beams";
import { cardStacksAndFansExample } from "./card-stacks-and-fans";
import { textAnimationExample } from "./text-animation";
import { accessibleComponentsExample } from "./accessible-components";
import { colorSystemsExample } from "./color-systems";
import { customCursorsExample } from "./custom-cursors";
import { darkModePolishExample } from "./dark-mode-polish";
import { designTokensExample } from "./design-tokens";
import { dataTablesExample } from "./data-tables";
import { elevatedSurfacesExample } from "./elevated-surfaces";
import { formsAndInputsExample } from "./forms-and-inputs";
import { gradientsAndTextureExample } from "./gradients-and-texture";
import { introLoadersExample } from "./intro-loaders";
import { isometricFiguresExample } from "./isometric-figures";
import { landingPageCompositionExample } from "./landing-page-composition";
import { loadingAndEmptyStatesExample } from "./loading-and-empty-states";
import { marqueesAndCarouselsExample } from "./marquees-and-carousels";
import { microInteractionsExample } from "./micro-interactions";
import { motionDesignExample } from "./motion-design";
import { pageTransitionsExample } from "./page-transitions";
import { parallaxDepthExample } from "./parallax-depth";
import { schematicPatternsExample } from "./schematic-patterns";
import { scrollAnimationsExample } from "./scroll-animations";
import { shaderHeroEffectsExample } from "./shader-hero-effects";
import { smoothScrollExample } from "./smooth-scroll";
import { spacingAndLayoutExample } from "./spacing-and-layout";
import { textRevealsExample } from "./text-reveals";
import { typographySystemExample } from "./typography-system";
import { uiReviewExample } from "./ui-review";
import { webglAnd3dExample } from "./webgl-and-3d";

/** Live before/after demo for each skill, keyed by skill slug. */
export const skillExamples: Record<string, SkillExample> = {
  "ascii-creatures": asciiCreaturesExample,
  "neo-brutalism": neoBrutalismExample,
  skeuomorphism: skeuomorphismExample,
  claymorphism: claymorphismExample,
  neumorphism: neumorphismExample,
  glassmorphism: glassmorphismExample,
  "image-treatment": imageTreatmentExample,
  "gesture-physics": gesturePhysicsExample,
  "lightbox-and-dialogs": lightboxAndDialogsExample,
  "ambient-idle-life": ambientIdleLifeExample,
  "animation-performance": animationPerformanceExample,
  "menu-overlays": menuOverlaysExample,
  "site-headers": siteHeadersExample,
  "showcase-galleries": showcaseGalleriesExample,
  "site-footers": siteFootersExample,
  "bento-grids": bentoGridsExample,
  "dither-and-pixel-effects": ditherAndPixelEffectsExample,
  "ui-sound-design": uiSoundDesignExample,
  "border-glow-cards": borderGlowCardsExample,
  "product-ui-mockups": productUiMockupsExample,
  "scripted-demos": scriptedDemosExample,
  "animated-beams": animatedBeamsExample,
  "card-stacks-and-fans": cardStacksAndFansExample,
  "text-animation": textAnimationExample,
  "accessible-components": accessibleComponentsExample,
  "color-systems": colorSystemsExample,
  "custom-cursors": customCursorsExample,
  "dark-mode-polish": darkModePolishExample,
  "data-tables": dataTablesExample,
  "design-tokens": designTokensExample,
  "elevated-surfaces": elevatedSurfacesExample,
  "forms-and-inputs": formsAndInputsExample,
  "gradients-and-texture": gradientsAndTextureExample,
  "intro-loaders": introLoadersExample,
  "isometric-figures": isometricFiguresExample,
  "landing-page-composition": landingPageCompositionExample,
  "loading-and-empty-states": loadingAndEmptyStatesExample,
  "marquees-and-carousels": marqueesAndCarouselsExample,
  "micro-interactions": microInteractionsExample,
  "motion-design": motionDesignExample,
  "page-transitions": pageTransitionsExample,
  "parallax-depth": parallaxDepthExample,
  "schematic-patterns": schematicPatternsExample,
  "scroll-animations": scrollAnimationsExample,
  "shader-hero-effects": shaderHeroEffectsExample,
  "smooth-scroll": smoothScrollExample,
  "spacing-and-layout": spacingAndLayoutExample,
  "text-reveals": textRevealsExample,
  "typography-system": typographySystemExample,
  "ui-review": uiReviewExample,
  "webgl-and-3d": webglAnd3dExample,
};
