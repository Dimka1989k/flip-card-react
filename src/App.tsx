import { useRef, useState, useEffect } from "react";
import { Cards } from "./components/Cards";

import { Fog } from "./components/Fog";
import Header from "./components/Hedaer";
import Footer from "./components/Footer";

import snow from "./assets/sounds/snow.wav";
import fogSounds from "./assets/sounds/fog-sounds.mp3";

import image1 from "./assets/images/img1.jpg";
import image2 from "./assets/images/img2.jpg";
import image3 from "./assets/images/img3.jpg";
import image4 from "./assets/images/img4.jpg";
import image5 from "./assets/images/img5.jpg";
import image6 from "./assets/images/img6.jpg";

import "./index.css";

function App() {
  const flipSoundRef = useRef<HTMLAudioElement | null>(null);
  const fogSoundRef = useRef<HTMLAudioElement | null>(null);
  const [fogStarted, setFogStarted] = useState(false);

  useEffect(() => {
    flipSoundRef.current = new Audio(snow);
    flipSoundRef.current.volume = 0.35;

    fogSoundRef.current = new Audio(fogSounds);
    fogSoundRef.current.loop = true;
    fogSoundRef.current.volume = 0.7;
  }, []);

  const startFog = () => {
    if (!fogStarted && fogSoundRef.current) {
      setFogStarted(true);
      fogSoundRef.current.play().catch(() => {});
    }
  };

  const cardImages = [
    { front: image1, back: image2 },
    { front: image3, back: image6 },
    { front: image5, back: image4 },
  ];

  return (
    <>
      <Header/>      
      <Fog />
      <Cards
        cards={cardImages}
        getFlipSound={() => flipSoundRef.current}
        startFog={startFog}
      />
      <Footer />
    </>
  );
}

export default App;
