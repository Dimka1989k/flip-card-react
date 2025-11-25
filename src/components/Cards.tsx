import type { FC } from "react";
import { FlipCard } from "./FlipCard";

interface CardsProps {
  getFlipSound: () => HTMLAudioElement | null;
  startFog: () => void;
  cards: { front: string; back: string }[];
}

export const Cards: FC<CardsProps> = ({ cards, getFlipSound, startFog }) => {
  return (
    <div className="cards">
      {cards.map((card, i) => (
        <FlipCard
          key={i}
          front={card.front}
          back={card.back}
          getFlipSound={getFlipSound}
          startFog={startFog}
        />
      ))}
    </div>
  );
};
