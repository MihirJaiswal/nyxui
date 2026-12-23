"use client";

/**
 * Playground wrapper for `EvidenceBoard`.
 *
 * Each item's `content` is JSX, which the props panel can't edit. This turns
 * plain notes (text, colour, position) into items; the copied code does the
 * same (see `codeProps`).
 */

import {
  EvidenceBoard,
  type EvidenceBoardProps,
} from "@/registry/ui/evidence-board";

interface Note {
  id: string;
  text: string;
  color: string;
  x: number;
  y: number;
  rotate: number;
}

type Props = Omit<EvidenceBoardProps, "items"> & { notes: Note[] };

export default function EvidenceBoardPlayground({
  notes,
  ...props
}: Props): React.ReactElement {
  return (
    <EvidenceBoard
      {...props}
      items={notes.map(({ text, color, ...note }) => ({
        ...note,
        label: text,
        content: (
          <p
            className="w-36 p-4 text-sm font-medium text-stone-900"
            style={{ backgroundColor: color }}
          >
            {text}
          </p>
        ),
      }))}
    />
  );
}
