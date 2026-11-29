"use client";

import { useState } from "react";
import { CardStack } from "@/registry/ui/card-stack";

type Suit = "♠" | "♥" | "♦" | "♣";

interface PlayingCard {
  id: string;
  rank: "A" | "K" | "Q" | "J";
  suit: Suit;
  label: string;
}

const DECK: PlayingCard[] = [
  { id: "ks", rank: "K", suit: "♠", label: "King" },
  { id: "qh", rank: "Q", suit: "♥", label: "Queen" },
  { id: "jd", rank: "J", suit: "♦", label: "Jack" },
  { id: "ac", rank: "A", suit: "♣", label: "Ace" },
];

const isRed = (suit: Suit) => suit === "♥" || suit === "♦";

function Pip({ suit, className }: { suit: Suit; className?: string }) {
  return (
    <span
      className={className}
      style={{ color: isRed(suit) ? "#c0392b" : "#1a1a1a" }}
    >
      {suit}
    </span>
  );
}

function PlayingCardFace({ card }: { card: PlayingCard }) {
  const color = isRed(card.suit) ? "#c0392b" : "#1a1a1a";
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#f4ecd8] p-4">
      {/* Linen texture overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-multiply"
        style={{
          backgroundImage:
            "radial-gradient(#8b7f5a 0.5px, transparent 0.5px), radial-gradient(#8b7f5a 0.5px, transparent 0.5px)",
          backgroundSize: "6px 6px, 6px 6px",
          backgroundPosition: "0 0, 3px 3px",
        }}
      />

      {/* Decorative inner border */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-2.5 rounded-xl border"
        style={{ borderColor: `${color}22` }}
      />

      {/* Top-left rank + suit */}
      <div
        className="relative flex flex-col items-center leading-none"
        style={{ color }}
      >
        <span className="font-serif text-2xl font-semibold">{card.rank}</span>
        <Pip suit={card.suit} className="mt-0.5 text-lg" />
      </div>

      {/* Center ornament */}
      <div className="relative flex flex-1 flex-col items-center justify-center gap-1">
        <Pip suit={card.suit} className="text-[5.5rem] leading-none" />
        <span
          className="mt-1 font-serif text-xs tracking-[0.3em] uppercase"
          style={{ color: `${color}cc` }}
        >
          {card.label}
        </span>
      </div>

      {/* Bottom-right rank + suit (rotated) */}
      <div
        className="relative flex flex-col items-center self-end leading-none"
        style={{ color, transform: "rotate(180deg)" }}
      >
        <span className="font-serif text-2xl font-semibold">{card.rank}</span>
        <Pip suit={card.suit} className="mt-0.5 text-lg" />
      </div>
    </div>
  );
}

export const CardStackDemo = () => {
  const [session, setSession] = useState(0);

  return (
    <div className="flex min-h-112 w-full flex-col items-center justify-center rounded-lg bg-background p-6">
      <div className="relative h-80 w-56">
        {/* Soft floor shadow so the deck sits on the surface. */}
        <div
          aria-hidden
          className="absolute inset-x-4 -bottom-6 h-8 rounded-full bg-black/50 blur-xl"
        />
        <CardStack
          key={session}
          items={DECK}
          getKey={(item) => item.id}
          renderCard={(item) => <PlayingCardFace card={item} />}
          onEmpty={() => {
            window.setTimeout(() => setSession((s) => s + 1), 400);
          }}
        />
      </div>
    </div>
  );
};

export default CardStackDemo;
