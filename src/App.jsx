import { useRef, useState } from "react";

// Paste your Canva embed link here (keep your own link!)
const CANVA_URL = "https://www.canva.com/design/DAHc3QGYX3s/yDbMwdevQR70r2e0EPQSnw/view?embed";
const BASE = import.meta.env.BASE_URL;
const MUSIC = `${BASE}music/bgm.mp3`;

const css = `
@font-face {
  font-family: "More Sugar";
  src: url("${BASE}fonts/MoreSugar.otf") format("opentype");
  font-display: swap;
}
.sugar { font-family: "More Sugar", "Comic Sans MS", cursive, sans-serif; }
`;

export default function App() {
  const audioRef = useRef(null);
  const [open, setOpen] = useState(false);

  const begin = () => {
    const audio = audioRef.current;
    audio.volume = 0.6;
    audio.play().catch(() => {});
    setOpen(true);
  };

  return (
    <main
      className="sugar"
      style={{
        height: "100vh",
        display: "grid",
        placeItems: "center",
        background: "linear-gradient(180deg, #dff3fb 0%, #c4e6f5 55%, #b3dcf0 100%)",
      }}
    >
      <style>{css}</style>
      <audio ref={audioRef} src={MUSIC} loop preload="auto" />

      {open ? (
        <iframe
          src={CANVA_URL}
          title="Presentation"
          allowFullScreen
          allow="fullscreen"
          style={{ width: "min(100vw, 177vh)", aspectRatio: "16 / 9", border: 0 }}
        />
      ) : (
        <div style={{ textAlign: "center", color: "#4a4a4a", padding: 20 }}>
          <h1 className="sugar" style={{ fontSize: "clamp(52px, 13vw, 92px)", margin: "0 0 6px", fontWeight: 400 }}>
            Tahanan
          </h1>
          <p className="sugar" style={{ fontSize: "clamp(18px, 4vw, 26px)", margin: "0 0 28px", opacity: 0.85 }}>
            A short love poem for my baby, I'm not good at writing puh <br /> sorry agad hehe pero tignan mo pa rin tong ginawa ko for you baby. I lovee youuuu so muchiee babyy
          </p>
          <button
            className="sugar"
            onClick={begin}
            style={{
              background: "#fffbe8",
              color: "#4a4a4a",
              border: "3px solid #4a4a4a",
              borderRadius: 999,
              padding: "12px 38px",
              fontSize: "1.5rem",
              cursor: "pointer",
              boxShadow: "0 5px 0 #4a4a4a",
            }}
          >
            Open ♥
          </button>
        </div>
      )}
    </main>
  );
}