import { useEffect, useRef, useState } from "react";
import "../CSS/IntroLoader.css";

const TITLE = "New Siddheswari Distributors";
const EXIT_MS = 900;

// Fixed values (no Math.random) so re-renders don't make the sparks jump.
const SPARKS = Array.from({ length: 36 }, (_, i) => ({
  "--x": `${(i * 37) % 100}%`,
  "--size": `${3 + ((i * 7) % 6)}px`,
  "--time": `${3 + ((i * 13) % 30) / 10}s`,
  "--delay": `${-((i * 17) % 50) / 10}s`,
  "--drift": `${((i * 29) % 80) - 40}px`,
}));

/**
 * <Loader />                      loops until you unmount it (route / data loading)
 * <Loader onFinish={fn} />        intro: plays, bursts open, then calls fn
 */
export default function Loader({ message, onFinish, minDuration = 3600 }) {
  const [leaving, setLeaving] = useState(false);
  const finishRef = useRef(onFinish);
  const isIntro = Boolean(onFinish);

  useEffect(() => {
    finishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    if (!isIntro) return;
    let exitTimer;
    const startTimer = setTimeout(() => {
      setLeaving(true);
      exitTimer = setTimeout(() => finishRef.current?.(), EXIT_MS);
    }, minDuration);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(exitTimer);
    };
  }, [isIntro, minDuration]);

  return (
    <div
      className={`loader${leaving ? " loader--leaving" : ""}`}
      role="status"
      aria-label={`Loading ${TITLE}`}
    >
      <div className="sparks" aria-hidden="true">
        {SPARKS.map((style, i) => (
          <i key={i} style={style}></i>
        ))}
      </div>

      <div className="loader-container">
        <div className="stage">
          <div className="rays" aria-hidden="true"></div>
          <div className="shockwave" aria-hidden="true"></div>
          <div className="shockwave" aria-hidden="true"></div>
          <div className="orbit orbit--dots" aria-hidden="true"></div>
          <div className="orbit orbit--fire" aria-hidden="true"></div>
          <div className="medallion">
            <img src="/assets/Maa Kali.png" alt="Maa Kali" />
            <span className="shine" aria-hidden="true"></span>
          </div>
        </div>

        <div className="loader-title" aria-hidden="true">
          {TITLE.split("").map((letter, i) => (
            <span
              key={i}
              style={{
                animationDelay: `${0.5 + i * 0.08}s, ${1.4 + i * 0.08}s`,
              }}
            >
              {letter === " " ? "\u00a0" : letter}
            </span>
          ))}
        </div>

        {isIntro && (
          <div className="progress" aria-hidden="true">
            <b style={{ animationDuration: `${minDuration}ms` }}></b>
          </div>
        )}
        {message && <p className="loader-message">{message}</p>}
      </div>
    </div>
  );
}