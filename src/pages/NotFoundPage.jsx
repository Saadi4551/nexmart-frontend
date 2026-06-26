import { Link } from "react-router-dom";
import { HiArrowNarrowLeft, HiOutlineShoppingBag } from "react-icons/hi";

// ─── NotFoundPage ─────────────────────────────────────────────────────────────
// 404 catch-all page with animated gradient heading.
// ─────────────────────────────────────────────────────────────────────────────

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      {/* Big 404 */}
      <div className="relative mb-6 select-none">
        <span
          className="font-display font-black text-[140px] md:text-[180px] leading-none
            bg-gradient-to-br from-brand-400 to-accent-500 bg-clip-text text-transparent
            animate-float"
        >
          404
        </span>
        {/* Overlay icon */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <HiOutlineShoppingBag className="w-16 h-16 text-white/20 dark:text-white/10" />
        </div>
      </div>

      <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-3">
        Page Not Found
      </h2>
      <p className="text-gray-400 dark:text-gray-500 mb-10 max-w-sm text-base leading-relaxed">
        Looks like this page wandered off. Let's get you back to shopping.
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl
            bg-brand-500 hover:bg-brand-600 text-white font-bold
            shadow-brand transition-all hover:-translate-y-0.5"
        >
          <HiArrowNarrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl
            border-2 border-gray-200 dark:border-gray-700
            text-gray-700 dark:text-gray-300 font-semibold
            hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}
