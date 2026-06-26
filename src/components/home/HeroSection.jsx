import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  HiArrowNarrowRight,
  HiShieldCheck,
  HiRefresh,
  HiStar,
} from "react-icons/hi";
import data from "../../data/sampleData.json";

// ─── HeroSection ──────────────────────────────────────────────────────────────
// Full-bleed image background carousel matching the reference design:
//   - Large product photo fills the entire slide (dark-tinted)
//   - Text panel bottom-left with badge, giant heading, subtitle, CTAs, trust badges
//   - Slide counter top-right (02 / 03)
//   - Dot indicators bottom-left
//   - Prev/Next arrow buttons bottom-center
//   - Thin progress bar along the bottom edge
//
// TIMING: change SLIDE_INTERVAL_MS to control auto-advance speed (default 3000ms)
// ─────────────────────────────────────────────────────────────────────────────

const { banners } = data;
const SLIDE_INTERVAL_MS = 5000; // ← change this to control speed (ms)
const TRANSITION_MS = 1000; // ← cross-fade duration (ms)

const TRUST_BADGES = [
  { icon: HiShieldCheck, label: "Secure Checkout" },
  { icon: HiRefresh, label: "30-Day Returns" },
  { icon: HiStar, label: "4.9 ★ Rated" },
];

// ── Gradient words: alternate between white and gradient on each word ──
function GradientTitle({ title }) {
  const words = title.split(/\n|\s+/).filter(Boolean);
  // Last word(s) get the gradient; first word(s) stay white
  const half = Math.ceil(words.length / 2);
  return (
    <h1
      className="font-display text-5xl md:text-6xl lg:text-7xl font-black
      text-white leading-[0.92] tracking-tight"
    >
      {words.map((word, i) => (
        <span
          key={i}
          className={`block ${
            i >= half
              ? "bg-gradient-to-r from-brand-400 via-accent-400 to-accent-500 bg-clip-text text-transparent"
              : ""
          }`}
        >
          {word}
        </span>
      ))}
    </h1>
  );
}

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [animating, setAnimating] = useState(false);
  const intervalRef = useRef(null);
  // Keep a ref so the interval callback always reads the latest value
  const currentRef = useRef(0);
  const animatingRef = useRef(false);

  currentRef.current = current;
  animatingRef.current = animating;

  // ── Advance to a specific slide ──
  const goTo = useCallback((next) => {
    if (animatingRef.current) return;
    setCurrent((cur) => {
      if (next === cur) return cur;
      animatingRef.current = true;
      setPrev(cur);
      setTimeout(() => {
        setPrev(null);
        animatingRef.current = false;
      }, TRANSITION_MS);
      return next;
    });
  }, []);

  const advance = useCallback(
    (dir = 1) => {
      goTo((currentRef.current + dir + banners.length) % banners.length);
    },
    [goTo],
  );

  // ── Auto-advance interval — stable, no stale closures ──
  const startAutoPlay = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      advance(1);
    }, SLIDE_INTERVAL_MS);
  }, [advance]);

  useEffect(() => {
    startAutoPlay();
    return () => clearInterval(intervalRef.current);
  }, [startAutoPlay]);

  const handleManual = (idx) => {
    goTo(idx);
    startAutoPlay();
  };

  const banner = banners[current];

  return (
    <section className="relative bg-gray-950 overflow-hidden">
      <div className="relative h-[540px] md:h-[680px]">
        {/* ── Background images — cross-fade ── */}
        {banners.map((b, i) => (
          <div
            key={b.id}
            className="absolute inset-0 transition-opacity"
            style={{
              transitionDuration: `${TRANSITION_MS}ms`,
              opacity: i === current ? 1 : 0,
              zIndex: i === current ? 2 : i === prev ? 1 : 0,
            }}
          >
            <img
              src={b.image}
              alt={b.title}
              className="w-full h-full object-cover"
            />
            {/* Dark gradient overlays — heavier on left for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-gray-950/95 via-gray-950/60 to-gray-950/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-transparent to-gray-950/30" />
          </div>
        ))}

        {/* ── Text content — always on top ── */}
        <div
          key={`text-${current}`}
          className="absolute inset-0 z-10 flex flex-col justify-center
            px-8 sm:px-12 lg:px-20 pb-20 pt-16 max-w-2xl animate-slide-up"
        >
          {/* Badge */}
          <span
            className="inline-flex items-center gap-2 self-start
            px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-7
            bg-white/10 border border-white/20 text-white/80 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse flex-shrink-0" />
            {banner.badge}
          </span>

          {/* Big title */}
          <GradientTitle title={banner.title} />

          {/* Subtitle */}
          <p className="text-white/60 text-base md:text-lg leading-relaxed mt-5 mb-8 max-w-sm">
            {banner.subtitle}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              to={banner.ctaLink || "/products"}
              className="group inline-flex items-center gap-2.5
                px-7 py-3.5 rounded-2xl
                bg-brand-500 hover:bg-brand-400 text-white font-bold text-sm
                shadow-brand transition-all duration-200 hover:-translate-y-0.5"
            >
              {banner.cta}
              <HiArrowNarrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2
                px-7 py-3.5 rounded-2xl
                border border-white/20 text-white/80 hover:text-white hover:bg-white/10
                font-semibold text-sm transition-all duration-200 backdrop-blur-sm"
            >
              Browse All
            </Link>
          </div>

          {/* Trust badges row */}
          <div className="flex flex-wrap gap-5">
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-1.5 text-white/40 text-xs"
              >
                <Icon className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* ── Slide counter top-right (02 / 03) ── */}
        <div className="absolute top-6 right-6 z-20 font-mono text-sm text-white/40 select-none">
          <span className="text-white font-bold text-base">
            {String(current + 1).padStart(2, "0")}
          </span>
          <span className="mx-1 text-white/30">/</span>
          {String(banners.length).padStart(2, "0")}
        </div>

        {/* ── Dot indicators — bottom left ── */}
        <div className="absolute bottom-8 left-8 sm:left-12 lg:left-20 z-20 flex gap-2">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => handleManual(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`transition-all duration-400 rounded-full
                ${
                  i === current
                    ? "w-8 h-2.5 bg-brand-400"
                    : "w-2.5 h-2.5 bg-white/30 hover:bg-white/60"
                }`}
            />
          ))}
        </div>

        {/* ── Progress bar — bottom edge (static) ── */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 z-20" />
      </div>

      {/* ── Feature strip ── */}
      <div className="border-t border-white/5 bg-white/[0.03]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div
            className="flex flex-wrap items-center justify-center md:justify-between
            gap-x-8 gap-y-1 text-white/40 text-xs font-medium"
          >
            <span className="flex items-center gap-1.5">
              <span className="text-brand-400">✓</span> Free shipping on orders
              over $50
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <span className="text-brand-400">✓</span> 30-day hassle-free
              returns
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <span className="text-brand-400">✓</span> 256-bit SSL secure
              checkout
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-brand-400">✓</span> 24/7 customer support
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
