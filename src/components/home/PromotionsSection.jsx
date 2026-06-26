import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HiArrowNarrowRight, HiClock } from "react-icons/hi";
import data from "../../data/sampleData.json";

// ─── PromotionsSection ────────────────────────────────────────────────────────
// Three promotional banners with live countdown timers.
// Each card has a gradient bg, image, badge, description, timer, and CTA.
// Data: sampleData.json → promotions array.
// ─────────────────────────────────────────────────────────────────────────────

const { promotions } = data;

function pad(n) {
  return String(Math.max(0, n)).padStart(2, "0");
}

function formatCountdown(ms) {
  if (ms <= 0) return { h: "00", m: "00", s: "00" };
  const total = Math.floor(ms / 1000);
  return {
    h: pad(Math.floor(total / 3600)),
    m: pad(Math.floor((total % 3600) / 60)),
    s: pad(total % 60),
  };
}

function PromoCard({ promo, index }) {
  const [remaining, setRemaining] = useState(
    new Date(promo.expires) - Date.now(),
  );

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(new Date(promo.expires) - Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, [promo.expires]);

  const { h, m, s } = formatCountdown(remaining);

  return (
    <div
      style={{ animationDelay: `${index * 100}ms` }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${promo.bg}
        flex flex-col min-h-[280px] animate-fade-in group cursor-pointer`}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={promo.image}
          alt={promo.title}
          className="w-full h-full object-cover opacity-20
            group-hover:opacity-30 group-hover:scale-105 transition-all duration-500"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-1 p-6">
        {/* Discount badge */}
        <span
          className="self-start px-3 py-1 rounded-full text-xs font-black
          bg-white/25 text-white backdrop-blur-sm border border-white/20 mb-4 uppercase tracking-wider"
        >
          🔥 {promo.discount}
        </span>

        <div className="text-white mb-auto">
          <p className="text-xs uppercase tracking-widest text-white/60 mb-1">
            {promo.subtitle}
          </p>
          <h3 className="font-display text-2xl font-bold mb-2">
            {promo.title}
          </h3>
          <p className="text-white/75 text-sm leading-relaxed">
            {promo.description}
          </p>
        </div>

        {/* Countdown timer */}
        <div className="mt-5 mb-4">
          <div className="flex items-center gap-1.5 text-white/60 text-xs mb-2">
            <HiClock className="w-3.5 h-3.5" />
            <span className="uppercase tracking-wider font-medium">
              Ends in
            </span>
          </div>
          <div className="flex items-center gap-1 font-mono">
            {[h, m, s].map((unit, i) => (
              <span key={i} className="flex items-center gap-1">
                <span
                  className="inline-flex items-center justify-center w-10 h-10
                  bg-black/30 backdrop-blur-sm rounded-lg
                  text-white font-bold text-lg border border-white/10"
                >
                  {unit}
                </span>
                {i < 2 && (
                  <span className="text-white/60 font-bold text-lg -mx-0.5">
                    :
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Link
          to={promo.link}
          className="group/btn self-start inline-flex items-center gap-2
            px-5 py-2.5 rounded-xl
            bg-white text-gray-900 font-bold text-sm
            hover:bg-gray-100 transition-all duration-200
            shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          {promo.cta}
          <HiArrowNarrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}

export default function PromotionsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-semibold text-brand-500 uppercase tracking-widest mb-1">
          Limited Time
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          Hot Promotions
        </h2>
      </div>

      {/* 3-col grid */}
      <div className="grid md:grid-cols-3 gap-5">
        {promotions.map((promo, i) => (
          <PromoCard key={promo.id} promo={promo} index={i} />
        ))}
      </div>
    </section>
  );
}
