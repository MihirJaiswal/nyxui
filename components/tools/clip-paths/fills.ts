/** Built-in fills for the clipped element: pure CSS, no image URLs. */
export interface FillPreset {
  id: string;
  name: string;
  /** Value for the CSS `background` shorthand. */
  background: string;
}

export const FILL_PRESETS: readonly FillPreset[] = [
  {
    id: "aurora",
    name: "Aurora",
    background:
      "radial-gradient(at 18% 22%, #8b5cf6 0, transparent 55%), radial-gradient(at 82% 28%, #06b6d4 0, transparent 50%), radial-gradient(at 50% 92%, #f43f5e 0, transparent 55%), #0f172a",
  },
  {
    id: "ember",
    name: "Ember",
    background:
      "linear-gradient(135deg, #fb923c 0%, #e11d48 52%, #4c1d95 100%)",
  },
  {
    id: "lagoon",
    name: "Lagoon",
    background:
      "linear-gradient(160deg, #5eead4 0%, #3b82f6 48%, #1e1b4b 100%)",
  },
  {
    id: "prism",
    name: "Prism",
    background:
      "conic-gradient(from 210deg at 50% 50%, #f472b6, #fbbf24, #34d399, #60a5fa, #a78bfa, #f472b6)",
  },
  {
    id: "hazard",
    name: "Hazard",
    background:
      "repeating-linear-gradient(-45deg, #f59e0b 0 14px, #18181b 14px 28px)",
  },
  {
    id: "polka",
    name: "Polka",
    background:
      "radial-gradient(rgba(255, 255, 255, 0.85) 2px, transparent 2.5px) 0 0 / 16px 16px, linear-gradient(135deg, #4338ca, #0ea5e9)",
  },
  {
    id: "blueprint",
    name: "Blueprint",
    background:
      "linear-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(90deg, rgba(255, 255, 255, 0.2) 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(180deg, #10b981, #065f46)",
  },
  {
    id: "dusk",
    name: "Dusk",
    background:
      "radial-gradient(circle at 70% 30%, #fde68a 0 12%, transparent 13%), linear-gradient(180deg, #312e81 0%, #be185d 70%, #f97316 100%)",
  },
];

export const DEFAULT_FILL_ID = "aurora";

export const FILL_MODES = ["preset", "image", "solid"] as const;
export type FillMode = (typeof FILL_MODES)[number];
