import { useEffect, useRef } from "react";

// Paste your Canva embed link here
const CANVA_URL = "https://www.canva.com/design/DAHc3QGYX3s/yDbMwdevQR70r2e0EPQSnw/view?embed";
const MUSIC = `${import.meta.env.BASE_URL}music/bgm.mp3`;

export default function App() {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    const events = ["pointerdown", "keydown", "touchstart"];
    const start = () =>
      audio.play().then(() => events.forEach((e) => removeEventListener(e, start))).catch(() => {});
    audio.volume = 0.6;
    start();
    events.forEach((e) => addEventListener(e, start));
    return () => events.forEach((e) => removeEventListener(e, start));
  }, []);

  return (
    <main style={{ height: "100vh", display: "grid", placeItems: "center", background: "#c5e8ee" }}>
      <audio ref={audioRef} src={MUSIC} loop autoPlay />
      <iframe
        src={CANVA_URL}
        title="Presentation"
        allowFullScreen
        allow="fullscreen"
        style={{ width: "min(100vw, 177vh)", aspectRatio: "16 / 9", border: 0 }}
      />
    </main>
  );
}