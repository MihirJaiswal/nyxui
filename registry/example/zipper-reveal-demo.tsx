"use client";

import { ZipperReveal } from "@/registry/ui/zipper-reveal";

/** Faint wrinkles, so the nylon isn't a flat colour. */
const WRINKLES = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='320' height='440'><filter id='w' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.035 0.028' numOctaves='2' seed='8'/><feDiffuseLighting surfaceScale='4' lighting-color='#fff'><feDistantLight azimuth='255' elevation='52'/></feDiffuseLighting></filter><rect width='320' height='440' filter='url(#w)'/></svg>",
)}")`;

/** Quilted nylon, like the outside of a sleeping bag. */
function Quilt() {
  return (
    <div className="relative size-full" style={{ backgroundColor: "#D9431F" }}>
      <div
        className="absolute inset-0 opacity-60 mix-blend-soft-light"
        style={{ backgroundImage: WRINKLES }}
      />
      {/* Down-filled rows, round on top and tucked in at the seams */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, rgb(70 8 0 / 0.55) 0, rgb(70 8 0 / 0.15) 4px, rgb(255 200 170 / 0.26) 13px, rgb(255 200 170 / 0.04) 28px, rgb(70 8 0 / 0.2) 43px, rgb(70 8 0 / 0.7) 55px)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgb(255 225 205 / 0.75) 0 5px, transparent 5px 9px)",
          maskImage:
            "repeating-linear-gradient(180deg, transparent 0 54px, #000 54px 55px)",
        }}
      />
    </div>
  );
}

export function ZipperRevealDemo() {
  return (
    <div className="flex w-full items-center justify-center px-6 py-14">
      <ZipperReveal label="Unzip the invitation" cover={<Quilt />}>
        <div className="flex h-110 flex-col justify-between bg-amber-100 p-8 pb-14 text-stone-900">
          <div>
            <p className="text-4xl leading-none font-semibold tracking-tight text-balance">
              Come camping with us
            </p>
            <p className="mt-4 text-pretty">
              Two nights at Fern Lake. We have a spare tent, too much pancake
              mix and one good torch.
            </p>
          </div>
          <div>
            <p className="font-medium">Friday 14 August, from 5 pm</p>
            <button
              type="button"
              className="mt-4 h-11 w-full rounded-lg bg-stone-900 font-medium text-amber-50 outline-none hover:bg-stone-800 focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2 focus-visible:ring-offset-amber-100"
            >
              I&apos;ll be there
            </button>
          </div>
        </div>
      </ZipperReveal>
    </div>
  );
}
