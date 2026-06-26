import { HiStar } from "react-icons/hi";

// ─── TestimonialsSection ──────────────────────────────────────────────────────
// Social-proof section. Data is inlined here for reliability (sampleData has
// minimal entries). Extend by adding to the TESTIMONIALS array below.
// ─────────────────────────────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    id: "t1",
    name: "Sarah Johnson",
    role: "Verified Buyer",
    location: "San Francisco, CA",
    rating: 5,
    avatar: "S",
    avatarBg: "from-violet-500 to-purple-600",
    product: "Sony WH-1000XM5",
    comment:
      "NexMart has completely changed how I shop online. Ordered my headphones on Monday, they arrived Wednesday — perfectly packaged. The quality is always top-notch and their support team is incredibly responsive.",
  },
  {
    id: "t2",
    name: "Marcus Chen",
    role: "Premium Member",
    location: "New York, NY",
    rating: 5,
    avatar: "M",
    avatarBg: "from-rose-500 to-pink-600",
    product: "MacBook Air M3",
    comment:
      "Best customer service I've experienced in years. When my laptop had a minor issue, they resolved it within hours — no back-and-forth, no hassle. The product selection is genuinely curated, not just dumped in bulk.",
  },
  {
    id: "t3",
    name: "Emily Rodriguez",
    role: "Verified Buyer",
    location: "Austin, TX",
    rating: 5,
    avatar: "E",
    avatarBg: "from-emerald-500 to-teal-600",
    product: "Dyson V15 Vacuum",
    comment:
      "The deals here are genuinely unbeatable. I've saved hundreds compared to other stores. Used the NEXMART25 coupon and got a premium Dyson for almost half price. I tell everyone I know to shop here.",
  },
  {
    id: "t4",
    name: "James Patterson",
    role: "Tech Enthusiast",
    location: "Seattle, WA",
    rating: 5,
    avatar: "J",
    avatarBg: "from-amber-500 to-orange-500",
    product: "PlayStation 5 Controller",
    comment:
      "Fast shipping, authentic products, and a checkout flow that actually works on mobile. I've made over 12 purchases and every single one was smooth. NexMart is my default for everything electronics.",
  },
  {
    id: "t5",
    name: "Priya Nair",
    role: "Lifestyle Blogger",
    location: "Chicago, IL",
    rating: 5,
    avatar: "P",
    avatarBg: "from-cyan-500 to-blue-600",
    product: "Charlotte Tilbury Foundation",
    comment:
      "I was skeptical about buying beauty products online but NexMart's return policy made it risk-free. The product was exactly as described, arrived fast, and the packaging was so thoughtful. 10/10 experience.",
  },
  {
    id: "t6",
    name: "David Kim",
    role: "Verified Buyer",
    location: "Los Angeles, CA",
    rating: 5,
    avatar: "D",
    avatarBg: "from-indigo-500 to-violet-600",
    product: "Instant Pot Duo",
    comment:
      "Ordered the Instant Pot as a gift, used a coupon code, got free shipping — the whole thing felt effortless. My wife loves it and now she orders from NexMart too. We've become a NexMart household!",
  },
];

function StarRow({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <HiStar key={i} className="w-4 h-4 text-amber-400" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900/40 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-brand-500 uppercase tracking-widest mb-2">
            Social Proof
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Loved by Thousands of Shoppers
          </h2>
          <div className="flex items-center justify-center gap-2">
            <StarRow />
            <span className="text-gray-500 dark:text-gray-400 text-sm font-medium">
              4.9 / 5 from 12,000+ verified reviews
            </span>
          </div>
        </div>

        {/* 3-column masonry-style grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              style={{ animationDelay: `${i * 80}ms` }}
              className="group animate-slide-up
                bg-white dark:bg-gray-900
                rounded-2xl p-6
                border border-gray-100 dark:border-gray-800
                shadow-card hover:shadow-card-hover
                transition-all duration-300 hover:-translate-y-0.5
                flex flex-col"
            >
              {/* Quote icon */}
              <span className="block text-4xl font-display text-brand-200 dark:text-brand-800 mb-3 leading-none select-none">
                &ldquo;
              </span>

              {/* Comment */}
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed flex-1 mb-5">
                {t.comment}
              </p>

              {/* Product tag */}
              <span
                className="self-start pill bg-brand-50 dark:bg-brand-900/30
                text-brand-600 dark:text-brand-400 text-[10px] font-semibold mb-4"
              >
                Purchased: {t.product}
              </span>

              {/* Divider */}
              <div className="border-t border-gray-100 dark:border-gray-800 pt-4 flex items-center gap-3">
                {/* Avatar */}
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarBg}
                  flex items-center justify-center text-white font-bold text-base flex-shrink-0`}
                >
                  {t.avatar}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">
                    {t.name}
                  </p>
                  <p className="text-gray-400 dark:text-gray-500 text-xs">
                    {t.role} · {t.location}
                  </p>
                </div>

                <StarRow count={t.rating} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom stat strip */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "120K+", label: "Happy Customers" },
            { value: "4.9★", label: "Average Rating" },
            { value: "99%", label: "On-Time Delivery" },
            { value: "30-Day", label: "Easy Returns" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="py-5 px-4 rounded-2xl bg-white dark:bg-gray-900
              border border-gray-100 dark:border-gray-800 shadow-card"
            >
              <p className="font-display text-3xl font-black gradient-text mb-1">
                {value}
              </p>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
