import { useState, useEffect } from "react";
import { HiArrowUp } from "react-icons/hi";

// ─── ScrollToTop ──────────────────────────────────────────────────────────────
// Floating button — appears after 300px scroll, smoothly scrolls to top.
// ─────────────────────────────────────────────────────────────────────────────

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full
        bg-brand-500 hover:bg-brand-600 text-white shadow-brand
        flex items-center justify-center
        transition-all duration-300
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
    >
      <HiArrowUp className="w-5 h-5" />
    </button>
  );
}
