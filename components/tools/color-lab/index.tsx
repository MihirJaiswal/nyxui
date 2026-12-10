"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Eraser, Shuffle } from "lucide-react";
import { useT } from "@/components/i18n/I18nProvider";
import {
  type CodeTab,
  CodePanel,
  ColorPicker,
  ControlPanel,
  ControlSection,
  IconButton,
  ToolCard,
  ToolWorkspace,
  useLocalStorage,
} from "@/components/tools/shared";
import { contrastRatio, randomHex, type Rgba, toHex } from "@/lib/tools/color";
import { ColorInput, SwatchList } from "./base-controls";
import { BaseSwatch } from "./base-swatch";
import {
  BLACK,
  parseAny,
  type Rgb,
  themeTokens,
  tintScale,
  toCss,
  WHITE,
} from "./color-math";
import { contrastCode, ContrastSection } from "./contrast";
import {
  type ContrastState,
  DEFAULT_BASE,
  FAVORITES_LIMIT,
  type GradientState,
  HISTORY_LIMIT,
  isColorList,
  isColorString,
  type SectionId,
  type ThemeMode,
} from "./data";
import { formatsCode, FormatsSection } from "./formats";
import { gradientCode, gradientFromBase, GradientSection } from "./gradient";
import { harmoniesCode, HarmoniesSection } from "./harmonies";
import { ImagePicker } from "./image-picker";
import { paletteCode, PaletteSection } from "./palette";
import { PANEL_ID, SectionTabs, tabId } from "./section-tabs";
import { themeCode, ThemeSection } from "./theme";
import { visionCode, VisionSection } from "./vision";

const FALLBACK: Rgba = { r: 99, g: 102, b: 241, a: 1 };
const EMPTY: string[] = [];

/** Color Lab: one base colour, seven ways to work with it. */
/** A colour worth keeping in Recent: parseable and not fully transparent. */
function isRecordable(css: string): boolean {
  const parsed = parseAny(css);
  return parsed !== null && parsed.a > 0;
}

export default function ColorLab(): React.ReactElement {
  const t = useT().tools.colorLab;
  const reduce = useReducedMotion();

  const [baseCss, setBaseCss, loaded] = useLocalStorage(
    "color-lab:base",
    DEFAULT_BASE,
    isColorString,
  );
  const [history, setHistory] = useLocalStorage(
    "color-lab:history",
    EMPTY,
    isColorList,
  );
  const [favorites, setFavorites] = useLocalStorage(
    "color-lab:favorites",
    EMPTY,
    isColorList,
  );
  const [section, setSection] = useState<SectionId>("formats");
  const [paletteName, setPaletteName] = useState("brand");
  const [gradient, setGradient] = useState<GradientState | null>(null);
  const [contrast, setContrast] = useState<ContrastState>({
    fg: null,
    bg: null,
  });
  const [themeMode, setThemeMode] = useState<ThemeMode>("dark");

  const base = useMemo(() => parseAny(baseCss) ?? FALLBACK, [baseCss]);
  const { r, g, b } = base;
  const opaque = useMemo<Rgb>(() => ({ r, g, b }), [r, g, b]);
  const baseHex = toHex(base);

  const setBase = useCallback(
    (css: string) => {
      const parsed = parseAny(css);
      if (parsed) setBaseCss(toCss(parsed));
    },
    [setBaseCss],
  );

  // Record the base in history once it has settled (not on every drag frame).
  // Fully transparent and unparseable values are never worth a chip.
  useEffect(() => {
    if (!loaded || !isRecordable(baseCss)) return;
    const id = setTimeout(() => {
      setHistory((prev) =>
        [
          baseCss,
          ...prev.filter((c) => c !== baseCss && isRecordable(c)),
        ].slice(0, HISTORY_LIMIT),
      );
    }, 800);
    return () => clearTimeout(id);
  }, [baseCss, loaded, setHistory]);

  const isFavorite = favorites.includes(baseCss);
  const toggleFavorite = (): void =>
    setFavorites((prev) =>
      prev.includes(baseCss)
        ? prev.filter((c) => c !== baseCss)
        : [baseCss, ...prev].slice(0, FAVORITES_LIMIT),
    );

  const scale = useMemo(() => tintScale(opaque), [opaque]);
  const tokens = useMemo(() => themeTokens(opaque), [opaque]);
  const gradientState = gradient ?? gradientFromBase(opaque);
  const fg = contrast.fg ?? baseCss;
  const bg =
    contrast.bg ??
    (contrastRatio(opaque, WHITE) >= contrastRatio(opaque, BLACK)
      ? "#ffffff"
      : "#000000");

  const code: CodeTab[] = (() => {
    switch (section) {
      case "formats":
        return formatsCode(base);
      case "palette":
        return paletteCode(scale, paletteName);
      case "harmonies":
        return harmoniesCode(opaque);
      case "gradient":
        return gradientCode(gradientState);
      case "contrast":
        return contrastCode(fg, bg);
      case "vision":
        return visionCode();
      case "theme":
        return themeCode(tokens);
    }
  })();

  const content = ((): React.ReactNode => {
    switch (section) {
      case "formats":
        return <FormatsSection base={base} />;
      case "palette":
        return (
          <PaletteSection
            scale={scale}
            name={paletteName}
            onNameChange={setPaletteName}
          />
        );
      case "harmonies":
        return (
          <HarmoniesSection base={opaque} baseHex={baseHex} onPick={setBase} />
        );
      case "gradient":
        return (
          <GradientSection
            state={gradientState}
            onChange={setGradient}
            base={opaque}
          />
        );
      case "contrast":
        return <ContrastSection fg={fg} bg={bg} onChange={setContrast} />;
      case "vision":
        return <VisionSection base={opaque} scale={scale} />;
      case "theme":
        return (
          <ThemeSection
            tokens={tokens}
            mode={themeMode}
            onModeChange={setThemeMode}
          />
        );
    }
  })();

  return (
    <ToolWorkspace
      code={<CodePanel key={section} tabs={code} />}
      preview={
        <div className="flex flex-col gap-4">
          <ToolCard className="p-1.5">
            <BaseSwatch
              base={base}
              css={baseCss}
              favorite={isFavorite}
              onToggleFavorite={toggleFavorite}
            />
          </ToolCard>
          <ToolCard className="flex flex-col gap-4 p-3 sm:p-4">
            <SectionTabs value={section} onChange={setSection} />
            <motion.div
              key={section}
              id={PANEL_ID}
              role="tabpanel"
              aria-labelledby={tabId(section)}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="px-1"
            >
              {content}
            </motion.div>
          </ToolCard>
        </div>
      }
      controls={
        <ControlPanel
          title={t.base.title}
          actions={
            <IconButton
              label={t.base.random}
              onClick={() => setBase(randomHex())}
            >
              <Shuffle />
            </IconButton>
          }
        >
          <ControlSection>
            <ColorPicker value={baseCss} onChange={setBase} alpha hideInput />
            <ColorInput value={baseCss} onChange={setBase} />
          </ControlSection>
          <ControlSection title={t.image.title}>
            <ImagePicker onPick={setBase} />
          </ControlSection>
          <ControlSection
            title={t.history.title}
            actions={
              history.length ? (
                <IconButton
                  label={t.history.clear}
                  onClick={() => setHistory([])}
                >
                  <Eraser />
                </IconButton>
              ) : null
            }
          >
            <SwatchList
              colors={history}
              current={baseCss}
              empty={t.history.empty}
              onPick={setBase}
            />
          </ControlSection>
          <ControlSection title={t.favorites.title}>
            <SwatchList
              colors={favorites}
              current={baseCss}
              empty={t.favorites.empty}
              onPick={setBase}
              removeLabel={t.favorites.remove}
              onRemove={(c) =>
                setFavorites((prev) => prev.filter((x) => x !== c))
              }
            />
          </ControlSection>
        </ControlPanel>
      }
    />
  );
}
