/**
 * The brand orange as hex, for places that cannot read CSS variables
 * (OG images rendered by next/og, canvas, WebGL). Keep it equal to
 * `--brand: oklch(0.67 0.22 37)` in app/globals.css.
 */
export const BRAND_HEX = "#fe500d";

/** Darker end of the brand tile gradient used on OG images. */
export const BRAND_DEEP_HEX = "#c73e1d";

/** The logo tile background on OG images. */
export const BRAND_TILE_GRADIENT = `linear-gradient(135deg, ${BRAND_HEX} 0%, ${BRAND_DEEP_HEX} 100%)`;
