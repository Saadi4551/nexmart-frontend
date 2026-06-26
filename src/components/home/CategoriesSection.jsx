import { Link } from "react-router-dom";
import { HiArrowNarrowRight } from "react-icons/hi";
import data from "../../data/sampleData.json";

// ─── CategoriesSection ────────────────────────────────────────────────────────
// Category grid. Links use category.id (= clean URL slug e.g. "electronics")
// which matches the /category/:slug route and CategoryPage's filtering logic.
// ─────────────────────────────────────────────────────────────────────────────

const { categories } = data;

export default function CategoriesSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-sm font-semibold text-brand-500 uppercase tracking-widest mb-1">
            Explore
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Shop by Category
          </h2>
        </div>
        <Link
          to="/products"
          className="hidden sm:flex items-center gap-1 text-sm font-semibold
            text-brand-500 hover:text-brand-600 dark:text-brand-400 group"
        >
          All categories
          <HiArrowNarrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {categories.map((cat, idx) => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`} /* cat.id = "electronics", "fashion" … */
            style={{ animationDelay: `${idx * 60}ms` }}
            className="group flex flex-col items-center p-4 rounded-2xl
              bg-white dark:bg-gray-900
              border border-gray-100 dark:border-gray-800
              hover:border-brand-200 dark:hover:border-brand-700
              hover:shadow-card-hover hover:-translate-y-1
              transition-all duration-300 animate-fade-in cursor-pointer"
          >
            <div className="relative w-14 h-14 mb-3">
              <div className="w-full h-full rounded-xl overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 text-lg leading-none">
                {cat.icon}
              </span>
            </div>

            <span
              className="text-xs font-semibold text-gray-700 dark:text-gray-200 text-center
              leading-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors"
            >
              {cat.name}
            </span>
            <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
              {cat.count} items
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
