"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Droplets,
  Hand,
  Pause,
  Play,
  RotateCcw,
  Snowflake,
} from "lucide-react";
import { toast } from "sonner";
import { useT } from "@/components/i18n/I18nProvider";
import {
  CodePanel,
  ColorField,
  ControlPanel,
  ControlSection,
  ControlSlider,
  IconButton,
  PreviewStage,
  Segmented,
  ToolWorkspace,
  useLocalStorage,
} from "@/components/tools/shared";
import { format } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";
import { SCENES, type Scene, SceneArt, SceneSwatch, SceneText } from "./scenes";
import {
  boxShadow,
  buildCode,
  filterPrimitives,
  frostedFilter,
  type GlassMode,
  type GlassSpec,
  mapDataUri,
} from "./generate";

interface Settings extends GlassSpec {
  backdrop: Scene;
  moving: boolean;
}

const LOOK_IDS = [
  "deepDome",
  "prismWarp",
  "clearCrystal",
  "frostVeil",
] as const;
type LookId = (typeof LOOK_IDS)[number];

const SHAPE = { width: 220, height: 200, radius: 52 } as const;

/** The four looks, each paired with the scene that shows it off best. */
const LOOKS: Record<LookId, GlassSpec & { scene: Scene }> = {
  // Blurry inside, with a thick lens-like rim.
  deepDome: {
    mode: "liquid",
    ...SHAPE,
    blur: 7,
    refraction: 110,
    depth: 56,
    dispersion: 3,
    saturation: 150,
    tint: "rgba(255, 255, 255, 0.06)",
    highlight: 85,
    shadow: 50,
    scene: "abyss",
  },
  // Splits colour into a rainbow at the edges.
  prismWarp: {
    mode: "liquid",
    ...SHAPE,
    blur: 0,
    refraction: 70,
    depth: 34,
    dispersion: 24,
    saturation: 160,
    tint: "rgba(255, 255, 255, 0.02)",
    highlight: 70,
    shadow: 35,
    scene: "spectrum",
  },
  // Hard bend at the rim, a sharp clear middle.
  clearCrystal: {
    mode: "liquid",
    ...SHAPE,
    blur: 0,
    refraction: 100,
    depth: 26,
    dispersion: 4,
    saturation: 110,
    tint: "rgba(255, 255, 255, 0.03)",
    highlight: 90,
    shadow: 30,
    scene: "caustic",
  },
  // A light blur and a gentle rim, easy to read through.
  frostVeil: {
    mode: "liquid",
    ...SHAPE,
    blur: 3,
    refraction: 34,
    depth: 20,
    dispersion: 0,
    saturation: 120,
    tint: "rgba(255, 255, 255, 0.12)",
    highlight: 60,
    shadow: 35,
    scene: "frost",
  },
};

function lookSettings(id: LookId): Settings {
  const { scene, ...spec } = LOOKS[id];
  return { ...spec, backdrop: scene, moving: false };
}

const DEFAULTS: Settings = lookSettings("deepDome");

const SPEC_KEYS = [
  "mode",
  "width",
  "height",
  "radius",
  "blur",
  "refraction",
  "depth",
  "dispersion",
  "saturation",
  "tint",
  "highlight",
  "shadow",
] as const satisfies readonly (keyof GlassSpec)[];

/** The look the current settings match exactly, if any. */
function matchLook(s: GlassSpec): LookId | null {
  return (
    LOOK_IDS.find((id) => SPEC_KEYS.every((k) => LOOKS[id][k] === s[k])) ?? null
  );
}

function isNum(v: unknown): v is number {
  return typeof v === "number" && Number.isFinite(v);
}

function isSettings(v: unknown): v is Settings {
  if (typeof v !== "object" || v === null) return false;
  const s = v as Record<string, unknown>;
  return (
    (s.mode === "liquid" || s.mode === "frosted") &&
    (SCENES as readonly unknown[]).includes(s.backdrop) &&
    typeof s.moving === "boolean" &&
    typeof s.tint === "string" &&
    [
      s.width,
      s.height,
      s.radius,
      s.blur,
      s.refraction,
      s.depth,
      s.dispersion,
      s.saturation,
      s.highlight,
      s.shadow,
    ].every(isNum)
  );
}

/** SVG filters in backdrop-filter only render in Chromium-based browsers. */
function useRefractionSupport(): boolean | null {
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => {
    const nav = navigator as Navigator & {
      userAgentData?: { brands: { brand: string }[] };
    };
    setSupported(
      !!nav.userAgentData?.brands.some((b) => b.brand === "Chromium"),
    );
  }, []);
  return supported;
}

function BackdropLayer({
  scene,
  headline,
  moving,
}: {
  scene: Scene;
  headline: string;
  moving: boolean;
}): React.ReactElement {
  const reduce = useReducedMotion();
  const animate = moving && !reduce;
  return (
    <>
      <motion.div
        aria-hidden
        className="absolute -inset-10"
        animate={animate ? { x: [0, 32, 0], y: [0, 16, 0] } : { x: 0, y: 0 }}
        transition={
          animate
            ? { duration: 10, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.4 }
        }
      >
        <SceneArt scene={scene} />
      </motion.div>
      <SceneText scene={scene} headline={headline} />
    </>
  );
}

/** Liquid glass (SVG refraction) and glassmorphism generator. */
export default function GlassTool(): React.ReactElement {
  const t = useT().tools;
  const g = t.glass;
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const filterId = `glass-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const supported = useRefractionSupport();

  const [settings, setSettings] = useLocalStorage<Settings>(
    "glass:settings",
    DEFAULTS,
    isSettings,
  );
  const patch = (p: Partial<Settings>): void =>
    setSettings((prev) => ({ ...prev, ...p }));

  const liquid = settings.mode === "liquid";
  const refract = liquid && supported === true;
  const mapHref = useMemo(
    () => (liquid ? mapDataUri(settings) : ""),
    // The map only depends on the shape.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [liquid, settings.width, settings.height, settings.radius, settings.depth],
  );

  const tabs = useMemo(
    () => buildCode(settings, g.notes, g.tabs),
    [settings, g.notes, g.tabs],
  );

  const applyLook = (id: LookId): void => {
    setSettings((prev) => ({ ...lookSettings(id), moving: prev.moving }));
    toast.success(format(g.presetApplied, { name: g.presets[id] }));
  };

  const reset = (): void => {
    setSettings(DEFAULTS);
    toast.success(g.resetToast);
  };

  const frosted = frostedFilter(settings);
  const activeLook = matchLook(settings);
  const headline =
    g.presets[
      LOOK_IDS.find((id) => LOOKS[id].scene === settings.backdrop) ?? "deepDome"
    ];

  const preview = (
    <PreviewStage
      bleed
      backdrop="plain"
      toolbar={
        <>
          <span className="flex h-8 items-center gap-1.5 rounded-lg bg-background/80 px-2.5 text-[11px] text-muted-foreground backdrop-blur dark:bg-neutral-900/80">
            <Hand aria-hidden className="size-3" />
            {g.dragHint}
          </span>
          <div className="flex h-8 items-center gap-1 rounded-lg bg-background/80 px-1.5 backdrop-blur dark:bg-neutral-900/80">
            <div
              role="radiogroup"
              aria-label={g.backdrop}
              className="flex items-center gap-1"
            >
              {SCENES.map((value) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={settings.backdrop === value}
                  aria-label={g.backdrops[value]}
                  title={g.backdrops[value]}
                  onClick={() => patch({ backdrop: value })}
                  className={cn(
                    "rounded-full transition-shadow focus-visible:outline-none",
                    settings.backdrop === value
                      ? "ring-2 ring-brand ring-offset-1 ring-offset-background"
                      : "ring-1 ring-black/10 hover:ring-foreground/40 focus-visible:ring-2 focus-visible:ring-brand dark:ring-white/15",
                  )}
                >
                  <SceneSwatch scene={value} className="size-5 rounded-full" />
                </button>
              ))}
            </div>
            <span aria-hidden className="mx-0.5 h-4 w-px bg-border" />
            <IconButton
              label={`${g.moving}. ${g.movingHint}`}
              active={settings.moving && !reduce}
              aria-pressed={settings.moving && !reduce}
              disabled={!!reduce}
              onClick={() => patch({ moving: !settings.moving })}
              className="size-6"
            >
              {settings.moving && !reduce ? <Pause /> : <Play />}
            </IconButton>
          </div>
        </>
      }
    >
      {liquid ? (
        <svg
          width="0"
          height="0"
          aria-hidden
          className="pointer-events-none absolute"
        >
          <filter
            id={filterId}
            x="0"
            y="0"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            {filterPrimitives(settings, mapHref).map(({ tag: Tag, attrs }) => (
              <Tag key={attrs.result ?? Tag} {...attrs} />
            ))}
          </filter>
        </svg>
      ) : null}
      <div ref={stageRef} className="absolute inset-0 overflow-hidden">
        <BackdropLayer
          scene={settings.backdrop}
          headline={headline}
          moving={settings.moving}
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
          <motion.div
            drag
            dragConstraints={stageRef}
            dragMomentum={false}
            dragElastic={0.1}
            whileDrag={reduce ? undefined : { scale: 1.02 }}
            role="img"
            aria-label={g.previewLabel}
            className="pointer-events-auto flex max-w-full shrink-0 cursor-grab touch-none items-center justify-center active:cursor-grabbing"
            style={{
              width: settings.width,
              height: settings.height,
              borderRadius: settings.radius,
              background: settings.tint,
              boxShadow: boxShadow(settings),
              WebkitBackdropFilter: frosted,
              backdropFilter: refract ? `url(#${filterId})` : frosted,
            }}
          >
            <span className="size-8 rounded-full border border-white/45 bg-white/10" />
          </motion.div>
        </div>
      </div>
      {liquid && supported === false ? (
        <p className="absolute inset-x-4 bottom-4 rounded-lg bg-background/85 px-3 py-2 text-xs text-muted-foreground backdrop-blur dark:bg-neutral-900/85">
          {g.fallbackNotice}
        </p>
      ) : null}
    </PreviewStage>
  );

  const modeOptions = [
    { value: "liquid", label: g.modes.liquid, icon: <Droplets /> },
    { value: "frosted", label: g.modes.frosted, icon: <Snowflake /> },
  ] as const;

  const controls = (
    <ControlPanel
      title={t.shared.controls}
      actions={
        <IconButton label={t.shared.reset} onClick={reset}>
          <RotateCcw />
        </IconButton>
      }
    >
      <ControlSection title={g.looks}>
        <div className="grid grid-cols-2 gap-2">
          {LOOK_IDS.map((id) => {
            const look = LOOKS[id];
            return (
              <motion.button
                key={id}
                type="button"
                aria-label={format(g.presetHint, { name: g.presets[id] })}
                aria-pressed={activeLook === id}
                onClick={() => applyLook(id)}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                className={cn(
                  "flex flex-col gap-1.5 rounded-xl p-1 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                  activeLook === id
                    ? "bg-muted ring-1 ring-brand/60 dark:bg-neutral-800"
                    : "hover:bg-muted dark:hover:bg-neutral-800/70",
                )}
              >
                <span className="relative flex h-16 items-center justify-center overflow-hidden rounded-lg">
                  <SceneSwatch
                    scene={look.scene}
                    className="absolute inset-0"
                  />
                  <span
                    className="relative block h-9 w-10 rounded-xl"
                    style={{
                      background: look.tint,
                      boxShadow: boxShadow({
                        ...look,
                        shadow: look.shadow / 2,
                      }),
                      WebkitBackdropFilter: `blur(${Math.max(1.5, look.blur)}px) saturate(${look.saturation}%)`,
                      backdropFilter: `blur(${Math.max(1.5, look.blur)}px) saturate(${look.saturation}%)`,
                    }}
                  />
                </span>
                <span className="px-1 pb-0.5 text-xs font-medium text-foreground">
                  {g.presets[id]}
                </span>
              </motion.button>
            );
          })}
        </div>
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          {activeLook ? g.lookHints[activeLook] : g.customLook}
        </p>
      </ControlSection>

      <ControlSection>
        <Segmented<GlassMode>
          label={g.mode}
          value={settings.mode}
          onChange={(mode) => patch({ mode })}
          options={modeOptions}
        />
      </ControlSection>

      {liquid ? (
        <ControlSection title={g.refractionSection}>
          <ControlSlider
            label={g.refraction}
            value={settings.refraction}
            onChange={(refraction) => patch({ refraction })}
            min={0}
            max={160}
            unit="px"
          />
          <ControlSlider
            label={g.depth}
            value={settings.depth}
            onChange={(depth) => patch({ depth })}
            min={2}
            max={Math.max(
              2,
              Math.floor(Math.min(settings.width, settings.height) / 2) - 1,
            )}
            unit="px"
          />
          <ControlSlider
            label={g.dispersion}
            value={settings.dispersion}
            onChange={(dispersion) => patch({ dispersion })}
            min={0}
            max={24}
            unit="px"
          />
        </ControlSection>
      ) : null}

      <ControlSection title={g.surface}>
        <ControlSlider
          label={g.blur}
          value={settings.blur}
          onChange={(blur) => patch({ blur })}
          min={0}
          max={40}
          unit="px"
        />
        <ControlSlider
          label={g.saturation}
          value={settings.saturation}
          onChange={(saturation) => patch({ saturation })}
          min={0}
          max={250}
          unit="%"
        />
        <ColorField
          label={g.tint}
          value={settings.tint}
          onChange={(tint) => patch({ tint })}
          alpha
        />
        <ControlSlider
          label={g.highlight}
          value={settings.highlight}
          onChange={(highlight) => patch({ highlight })}
          min={0}
          max={100}
          unit="%"
        />
        <ControlSlider
          label={g.shadow}
          value={settings.shadow}
          onChange={(shadow) => patch({ shadow })}
          min={0}
          max={100}
          unit="%"
        />
      </ControlSection>

      <ControlSection title={g.shape}>
        <ControlSlider
          label={g.width}
          value={settings.width}
          onChange={(width) => patch({ width })}
          min={80}
          max={480}
          unit="px"
        />
        <ControlSlider
          label={g.height}
          value={settings.height}
          onChange={(height) => patch({ height })}
          min={48}
          max={400}
          unit="px"
        />
        <ControlSlider
          label={g.radius}
          value={Math.min(
            settings.radius,
            Math.floor(Math.min(settings.width, settings.height) / 2),
          )}
          onChange={(radius) => patch({ radius })}
          min={0}
          max={Math.floor(Math.min(settings.width, settings.height) / 2)}
          unit="px"
        />
      </ControlSection>
    </ControlPanel>
  );

  return (
    <ToolWorkspace
      preview={preview}
      controls={controls}
      code={<CodePanel tabs={tabs} />}
    />
  );
}
