import clsx, { ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge only knows Tailwind's default type scale. Without this it
 * reads our `--text-*` sizes (app/globals.css) as text colours and drops
 * `text-10` when `text-brand` follows it.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: { text: ["10", "11", "13", "15"] },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function absoluteUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_APP_URL || "https://nyxui.com"}${path}`;
}

export function getCurrentYear(): number {
  return new Date().getFullYear();
}
