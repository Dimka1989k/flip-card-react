interface Props {
  front: string;
  back: string;
  getFlipSound: () => HTMLAudioElement | null;
  startFog: () => void;
}

export const FlipCard: React.FC<Props> = ({
  front,
  back,
  getFlipSound,
  startFog,
}) => {
  const handleHover = () => {
    const sound = getFlipSound();
    if (sound) {
      sound.currentTime = 0;
      sound.play().catch(() => {});
    }
    startFog();
  };

  return (
    <div className="flip-card" onMouseEnter={handleHover}>
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <img src={front} alt="front" />
        </div>
        <div className="flip-card-back">
          <img src={back} alt="back" />
        </div>
      </div>
    </div>
  );
};
