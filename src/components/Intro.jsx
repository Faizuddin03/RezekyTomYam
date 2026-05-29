import { useEffect, useState } from "react";

const INTRO_DURATION_MS = 1300;
const FADE_DURATION_MS = 500;

const Intro = ({ onComplete }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setIsExiting(true), INTRO_DURATION_MS);
    const completeTimer = setTimeout(() => onComplete?.(), INTRO_DURATION_MS + FADE_DURATION_MS);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`intro-overlay fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background ${
        isExiting ? "intro-overlay-exit" : ""
      }`}
    >
      <div className="loader-bowl mb-6" />
      <p className="loader-text font-display text-5xl uppercase text-primary">Rezeky</p>
      <p className="mt-2 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">Tom Yam</p>
    </div>
  );
};

export default Intro;
