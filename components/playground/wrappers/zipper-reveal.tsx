"use client";

/**
 * Playground wrapper for `ZipperReveal`.
 *
 * `cover` is JSX, which the props panel can't edit. This builds a plain
 * cover from one colour; the copied code does the same (see `codeProps`).
 */

import {
  ZipperReveal,
  type ZipperRevealProps,
} from "@/registry/ui/zipper-reveal";

type Props = Omit<ZipperRevealProps, "cover"> & { coverColor: string };

export default function ZipperRevealPlayground({
  coverColor,
  ...props
}: Props): React.ReactElement {
  return (
    <ZipperReveal
      {...props}
      cover={
        <div className="size-full" style={{ backgroundColor: coverColor }} />
      }
    />
  );
}
