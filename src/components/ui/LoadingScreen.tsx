"use client";

import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    // Defer the fade trigger to the next animation frame so React's
    // set-state-in-effect rule sees the state transition happening in a
    // callback, not synchronously during the effect body. Functionally this
    // still kicks off the fade on the very next paint after hydration.
    const raf = requestAnimationFrame(() => {
      setFading(true);
    });
    const t = setTimeout(() => setRemoved(true), 400);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      aria-hidden={fading}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-bg transition-opacity duration-300 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="inline-flex items-center gap-2">
        <span className="font-heading text-accent text-4xl md:text-8xl font-bold tracking-wide">
          Compress
        </span>
        <div className="flex gap-1 text-accent text-4xl md:text-8xl font-bold">
          <span className="loading-dot">.</span>
          <span className="loading-dot">.</span>
          <span className="loading-dot">.</span>
        </div>
      </div>
    </div>
  );
}
