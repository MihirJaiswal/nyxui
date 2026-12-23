"use client";

import { LenticularCard } from "@/registry/ui/lenticular-card";

const STARS = [
  [38, 52],
  [84, 30],
  [122, 74],
  [60, 104],
  [252, 128],
  [150, 38],
  [268, 60],
  [24, 148],
  [180, 112],
  [106, 142],
];

/** One harbour drawn twice, so only the light changes when the card tilts. */
function Harbour({ night = false }: { night?: boolean }) {
  const c = night
    ? {
        sky: "#141B4D",
        glow: "#2B3A8C",
        orb: "#F6EFD2",
        hill: "#1D2A5E",
        sea: "#0C1238",
        wave: "#3C4FA8",
        rock: "#070B24",
        tower: "#B9C0E8",
        band: "#7A2C4E",
        lamp: "#FFE27A",
        hull: "#3A1F45",
        sail: "#8C97D6",
        ink: "#F6EFD2",
      }
    : {
        sky: "#FFB98A",
        glow: "#FFD9A8",
        orb: "#FF5B3A",
        hill: "#E88A6A",
        sea: "#1F8A8C",
        wave: "#7FD1C7",
        rock: "#214A52",
        tower: "#FFF6E6",
        band: "#E2452F",
        lamp: "#FFF6E6",
        hull: "#B5332A",
        sail: "#FFF6E6",
        ink: "#5A1F16",
      };

  return (
    <svg
      viewBox="0 0 300 400"
      preserveAspectRatio="xMidYMid slice"
      className="size-full"
      aria-hidden
    >
      <rect width="300" height="400" fill={c.sky} />
      <circle cx="96" cy="150" r="104" fill={c.glow} opacity="0.6" />
      {night &&
        STARS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" fill={c.orb} />
        ))}
      <circle cx="96" cy={night ? 112 : 168} r="42" fill={c.orb} />
      {night && <circle cx="114" cy="100" r="36" fill={c.glow} />}
      <path d="M0 262Q70 206 150 246T300 226V300H0Z" fill={c.hill} />
      {night && <path d="M222 152L-10 92V196Z" fill={c.lamp} opacity="0.32" />}
      <rect y="270" width="300" height="130" fill={c.sea} />
      {[292, 316, 340].map((y, i) => (
        <path
          key={y}
          d={`M${20 + i * 26} ${y}q12 -7 24 0t24 0t24 0`}
          fill="none"
          stroke={c.wave}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
      <path d="M84 298H156L144 318H96Z" fill={c.hull} />
      <path d="M118 292V226L88 292ZM124 292V236L150 292Z" fill={c.sail} />
      <path d="M176 400Q184 286 232 280T300 262V400Z" fill={c.rock} />
      <path d="M210 284L216 166H244L250 284Z" fill={c.tower} />
      <path
        d="M214.500 196H245.500L246.700 220H213.300ZM212 246H248L249.200 268H210.800Z"
        fill={c.band}
      />
      <rect x="217" y="142" width="26" height="24" fill={c.lamp} />
      <path d="M212 142L230 124L248 142Z" fill={c.band} />
      <text
        x="24"
        y="42"
        fill={c.ink}
        fontSize="22"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        {night ? "Good night" : "Good evening"}
      </text>
    </svg>
  );
}

export function LenticularCardDemo() {
  return (
    <div className="flex w-full items-center justify-center px-6 py-16">
      <LenticularCard
        label="Postcard of a harbour lighthouse that turns from sunset to night"
        front={<Harbour />}
        back={<Harbour night />}
      />
    </div>
  );
}
