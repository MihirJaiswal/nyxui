"use client";

/**
 * Playground wrapper for `LenticularCard`.
 *
 * `front` and `back` are JSX, which the props panel can't edit. This takes
 * two image URLs instead; the copied code does the same (see `codeProps`).
 */

import {
  LenticularCard,
  type LenticularCardProps,
} from "@/registry/ui/lenticular-card";

type Props = Omit<LenticularCardProps, "front" | "back"> & {
  frontImage: string;
  backImage: string;
};

function Picture({ src }: { src: string }): React.ReactElement {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className="size-full object-cover" />;
}

export default function LenticularCardPlayground({
  frontImage,
  backImage,
  ...props
}: Props): React.ReactElement {
  return (
    <LenticularCard
      {...props}
      front={<Picture src={frontImage} />}
      back={<Picture src={backImage} />}
    />
  );
}
