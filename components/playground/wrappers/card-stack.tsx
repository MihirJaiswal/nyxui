"use client";

/**
 * Playground wrapper for `CardStack`.
 *
 * The real component takes `items` plus a `renderCard` function, neither of
 * which the props panel can serialise. This supplies a small deck, gives
 * the stack a size (it fills its parent), and reshuffles when it empties.
 * The tuning props (threshold, stack size, offset, scale) pass straight
 * through.
 */

import { useState } from "react";
import { CardStack, type CardStackProps } from "@/registry/ui/card-stack";

interface Card {
  id: string;
  title: string;
  tag: string;
}

const DECK: Card[] = [
  { id: "a", title: "Aurora", tag: "01" },
  { id: "b", title: "Basalt", tag: "02" },
  { id: "c", title: "Cinder", tag: "03" },
  { id: "d", title: "Drift", tag: "04" },
];

type Props = Omit<CardStackProps<Card>, "items" | "renderCard" | "getKey">;

export default function CardStackPlayground(props: Props) {
  const [round, setRound] = useState(0);

  return (
    <div className="relative h-72 w-52">
      <CardStack
        key={round}
        {...props}
        items={DECK}
        getKey={(c) => c.id}
        onEmpty={() => window.setTimeout(() => setRound((r) => r + 1), 400)}
        renderCard={(card) => (
          <div className="flex h-full flex-col justify-between p-5">
            <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
              {card.tag}
            </span>
            <span className="text-2xl font-semibold tracking-tight text-foreground">
              {card.title}
            </span>
          </div>
        )}
      />
    </div>
  );
}
