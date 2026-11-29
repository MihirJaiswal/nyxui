"use client";

/**
 * Playground wrapper for `RipplePond`.
 *
 * The real component is a canvas that fills its parent; in the playground's
 * shrink-to-fit preview it would collapse to zero height. This gives it a
 * stage to fill, and remounts the canvas when a prop changes so colours and
 * cell size apply immediately.
 */

import { RipplePond } from "@/registry/ui/ripple-pond";

type Props = React.ComponentProps<typeof RipplePond>;

export default function RipplePondPlayground(props: Props) {
  return (
    <div className="h-80 w-[min(40rem,90vw)] overflow-hidden rounded-2xl">
      <RipplePond key={JSON.stringify(props)} {...props} />
    </div>
  );
}
