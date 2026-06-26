import { useState, useEffect } from "react";

// ─── SiteLoader ───────────────────────────────────────────────────────────────
// Fullscreen animated loader shown only on first page visit.
// Fades out after 1.8s and unmounts completely after animation ends.
// ─────────────────────────────────────────────────────────────────────────────

export default function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 1800);
    const removeTimer = setTimeout(() => setVisible(false), 2300);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center
        bg-gray-950 transition-opacity duration-500 ${fadeOut ? "opacity-0" : "opacity-100"}`}
    >
      {/* Animated logo mark */}
      <div className="relative mb-6">
        <div
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 
          flex items-center justify-center animate-bounce-subtle shadow-brand"
        >
          <span className="text-white font-display font-bold text-2xl">N</span>
        </div>
        {/* Pulse ring */}
        <div className="absolute inset-0 rounded-2xl bg-brand-500/30 animate-ping" />
      </div>

      <h1 className="font-display text-3xl font-bold text-white mb-2">
        NexMart
      </h1>
      <p className="text-gray-400 text-sm tracking-widest uppercase">
        Loading your store…
      </p>

      {/* Progress bar */}
      <div className="mt-8 w-48 h-0.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-brand-500 to-accent-500 rounded-full
          animate-[slideInRight_1.6s_ease-out_forwards]"
        />
      </div>
    </div>
  );
}
