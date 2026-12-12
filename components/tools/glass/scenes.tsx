"use client";

import { useId } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const SCENES = ["abyss", "spectrum", "caustic", "frost"] as const;
export type Scene = (typeof SCENES)[number];

/** Made-up brand names for the mock site header of each scene. */
const BRAND: Record<Scene, string> = {
  abyss: "MAREA",
  spectrum: "LUMEN",
  caustic: "VITRA",
  frost: "NORRA",
};

const HEADLINE_CLASS: Record<Scene, string> = {
  abyss: "font-serif font-semibold tracking-tight text-[#f1e9dd]",
  spectrum: "font-sans font-black tracking-tighter text-white",
  caustic: "font-sans font-semibold tracking-tighter text-white",
  frost: "font-serif font-medium tracking-tight text-white",
};

/** Deterministic pseudo-random numbers, so server and client agree. */
function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f1 = (n: number): string => n.toFixed(1);

/** Light caustics thrown across the shadow band by the crystal vase. */
const CAUSTICS: { d: string; w: number; o: number }[] = (() => {
  const rand = seeded(11);
  return Array.from({ length: 28 }, () => {
    const y0 = 130 + rand() * 60;
    const y1 = 95 + rand() * 120;
    const x1 = rand() * 180 - 40;
    const cx = 150 + rand() * 140;
    const cy = y0 + (rand() - 0.5) * 70;
    return {
      d: `M372 ${f1(y0)}Q${f1(cx)} ${f1(cy)} ${f1(x1)} ${f1(y1)}`,
      w: 0.3 + rand() * 0.6,
      o: 0.2 + rand() * 0.45,
    };
  });
})();

/** Jellyfish tentacles trailing down and to the left. */
const TENTACLES: { d: string; w: number; o: number }[] = (() => {
  const rand = seeded(3);
  return Array.from({ length: 16 }, (_, i) => {
    const x0 = 200 + i * 15 + rand() * 6;
    const y0 = 92 + Math.sin(i) * 6;
    const x1 = x0 - 140 - rand() * 160;
    const y1 = 330;
    return {
      d: `M${f1(x0)} ${f1(y0)}C${f1(x0 - 20 + rand() * 40)} ${f1(160 + rand() * 40)} ${f1(x1 + 80 + rand() * 60)} ${f1(220 + rand() * 40)} ${f1(x1)} ${y1}`,
      w: 0.25 + rand() * 0.5,
      o: 0.3 + rand() * 0.45,
    };
  });
})();

/** Rainbow bands fanning out from the prism, red on top. */
const SPECTRUM = [
  "#ff2a2a",
  "#ff8a00",
  "#ffe600",
  "#3ddc4a",
  "#00c8ff",
  "#2a5bff",
  "#8a2aff",
];

export function SceneArt({ scene }: { scene: Scene }): React.ReactElement {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string): string => `${name}-${uid}`;

  if (scene === "abyss") {
    return (
      <svg
        aria-hidden
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <defs>
          <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#123f4d" />
            <stop offset="0.6" stopColor="#082531" />
            <stop offset="1" stopColor="#04141b" />
          </linearGradient>
          <radialGradient id={id("bell")} cx="0.55" cy="0.25" r="0.75">
            <stop offset="0" stopColor="#fbe6f4" />
            <stop offset="0.45" stopColor="#d99ad8" />
            <stop offset="1" stopColor="#6c2f86" />
          </radialGradient>
          <filter id={id("soft")}>
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>
        <rect width="400" height="300" fill={`url(#${id("sea")})`} />
        <ellipse
          cx="300"
          cy="40"
          rx="170"
          ry="120"
          fill="#7e4aa8"
          opacity="0.18"
        />
        {TENTACLES.map((t) => (
          <path
            key={t.d}
            d={t.d}
            fill="none"
            stroke="#e7a6d9"
            strokeWidth={t.w}
            opacity={t.o}
          />
        ))}
        <g filter={`url(#${id("soft")})`} opacity="0.75">
          <path
            d="M250 95C230 150 260 170 205 215C170 245 140 235 95 290"
            fill="none"
            stroke="#b84a8f"
            strokeWidth="8"
          />
          <path
            d="M290 98C285 160 240 190 230 240C222 280 180 290 160 320"
            fill="none"
            stroke="#c95a9c"
            strokeWidth="6"
          />
        </g>
        <path
          d="M190 92C200 -40 410 -50 430 92C410 100 395 86 380 98C365 88 350 102 335 94C320 104 305 90 290 100C275 90 260 104 245 94C230 102 215 88 190 92Z"
          fill={`url(#${id("bell")})`}
        />
        <g stroke="#7a2c8c" strokeWidth="2" opacity="0.45">
          {[205, 235, 265, 295, 325, 355, 385, 410].map((x) => (
            <path
              key={x}
              d={`M310 10Q${(x + 310) / 2} 40 ${x} 94`}
              fill="none"
            />
          ))}
        </g>
      </svg>
    );
  }

  if (scene === "spectrum") {
    // Seven bands from the left edge, converging on the prism.
    const top = -40;
    const band = 26;
    return (
      <svg
        aria-hidden
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <defs>
          <filter id={id("glow")}>
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <linearGradient id={id("fade")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity="0.55" />
            <stop offset="0.6" stopColor="#000" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="#0a0a0a" />
        <g filter={`url(#${id("glow")})`} opacity="0.95">
          {SPECTRUM.map((color, i) => {
            const y0 = top + i * band;
            const y1 = 236 + i * 1.6;
            return (
              <polygon
                key={color}
                points={`-20,${y0} -20,${y0 + band + 2} 326,${y1 + 1.8} 326,${y1}`}
                fill={color}
              />
            );
          })}
        </g>
        <rect width="400" height="300" fill={`url(#${id("fade")})`} />
        <polygon
          points="420,212 420,218 334,240 334,238"
          fill="#fff"
          opacity="0.9"
          filter={`url(#${id("glow")})`}
        />
        <rect x="290" y="268" width="140" height="40" fill="#1a1a1a" />
        <polygon
          points="300,268 345,176 388,268"
          fill="#fff"
          fillOpacity="0.08"
          stroke="#fff"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <polygon
          points="345,176 352,268 388,268"
          fill="#fff"
          fillOpacity="0.12"
        />
      </svg>
    );
  }

  if (scene === "caustic") {
    return (
      <svg
        aria-hidden
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <defs>
          <filter id={id("stone")}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="2"
              seed="4"
            />
            <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0.55 0" />
          </filter>
          <linearGradient id={id("shade")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0d1450" />
            <stop offset="1" stopColor="#1b2bb0" />
          </linearGradient>
          <filter id={id("bloom")}>
            <feGaussianBlur stdDeviation="0.6" />
          </filter>
        </defs>
        <rect width="400" height="300" fill="#cfc3b1" />
        <rect width="400" height="300" filter={`url(#${id("stone")})`} />
        <path d="M0 95L400 82" stroke="#8f8371" strokeWidth="1" opacity="0.6" />
        <polygon
          points="0,112 372,100 372,215 0,205"
          fill={`url(#${id("shade")})`}
          opacity="0.92"
        />
        <g filter={`url(#${id("bloom")})`}>
          {CAUSTICS.map((c) => (
            <path
              key={c.d}
              d={c.d}
              fill="none"
              stroke="#9fc0ff"
              strokeWidth={c.w}
              opacity={c.o}
            />
          ))}
        </g>
        <rect x="368" y="-10" width="60" height="230" fill="#1638c8" />
        <g stroke="#bcd0ff" strokeWidth="1.2" opacity="0.7">
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d={`M368 ${i * 20 - 10}L428 ${i * 20 + 30}M428 ${i * 20 - 10}L368 ${i * 20 + 30}`}
            />
          ))}
        </g>
      </svg>
    );
  }

  // Photo: Osman Rana on Unsplash (Unsplash License).
  return (
    <div aria-hidden className="absolute inset-0 bg-[#1b2b44]">
      <Image
        src="/assets/images/glass-generator/frost.avif"
        alt=""
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_90%,rgba(255,170,80,0.45),transparent_45%),linear-gradient(rgba(10,20,40,0.25),rgba(10,20,40,0.25))]" />
    </div>
  );
}

/** A small round swatch of a scene, for pickers. */
export function SceneSwatch({
  scene,
  className,
}: {
  scene: Scene;
  className?: string;
}): React.ReactElement {
  return (
    <span className={cn("relative block overflow-hidden", className)}>
      <SceneArt scene={scene} />
    </span>
  );
}

/**
 * The mock landing-page chrome over a scene: a site header and a huge
 * headline, which is where refraction shows best. Draw `SceneArt` under it.
 */
export function SceneText({
  scene,
  headline,
}: {
  scene: Scene;
  headline: string;
}): React.ReactElement {
  const words = headline.split(" ");
  const lines =
    words.length > 1
      ? [
          words.slice(0, Math.ceil(words.length / 2)).join(" "),
          words.slice(Math.ceil(words.length / 2)).join(" "),
        ]
      : [headline];
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 select-none"
    >
      <div className="absolute inset-x-5 top-16 flex items-center justify-between text-white">
        <span className="text-[11px] font-semibold tracking-[0.3em]">
          {BRAND[scene]}
        </span>
        <span className="flex h-7 items-center gap-1 rounded-full border border-white/50 px-3 text-white/90">
          <span className="h-1 w-8 rounded-full bg-white/80" />
          <ArrowUpRight className="size-3" />
        </span>
      </div>
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <p
          className={cn(
            "text-center text-7xl leading-none lowercase sm:text-8xl lg:text-9xl",
            HEADLINE_CLASS[scene],
          )}
        >
          {lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
