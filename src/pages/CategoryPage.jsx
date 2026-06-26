import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { HiArrowNarrowRight, HiAdjustments } from "react-icons/hi";
import ProductCard from "../components/product/ProductCard";
import SkeletonCard from "../components/ui/SkeletonCard";
import data from "../data/sampleData.json";

// ─── CategoryPage ─────────────────────────────────────────────────────────────
// slug comes from URL param — matches category.id (e.g. "electronics").
// Products are filtered by p.category === slug (both lowercase after data fix).
// ─────────────────────────────────────────────────────────────────────────────

const { products, categories } = data;
const PER_PAGE = 8;

const SORT_OPTIONS = [
  { value: "popular", label: "🔥 Most Popular" },
  { value: "price-asc", label: "💰 Price: Low → High" },
  { value: "price-desc", label: "💎 Price: High → Low" },
  { value: "rating", label: "⭐ Top Rated" },
];

export default function CategoryPage() {
  const { slug } = useParams();
  const [sortBy, setSortBy] = useState("popular");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  // Find category by id (the clean slug)
  const category = categories.find((c) => c.id === slug);

  const handleSort = (val) => {
    setLoading(true);
    setSortBy(val);
    setCurrentPage(1);
    setTimeout(() => setLoading(false), 350);
  };

  const processed = useMemo(() => {
    // Filter: product.category should equal slug (both lowercase)
    let result = products.filter(
      (p) => p.category.toLowerCase() === slug.toLowerCase(),
    );
    switch (sortBy) {
      case "price-asc":
        return [...result].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...result].sort((a, b) => b.price - a.price);
      case "rating":
        return [...result].sort((a, b) => b.rating - a.rating);
      default:
        return [...result].sort((a, b) => (b.sold || 0) - (a.sold || 0));
    }
  }, [slug, sortBy]);

  const totalPages = Math.ceil(processed.length / PER_PAGE);
  const paginated = processed.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE,
  );

  if (!category) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <p className="text-6xl mb-4">🔍</p>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          Category not found
        </h2>
        <Link to="/products" className="text-brand-500 hover:underline">
          Browse all products →
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Category hero */}
      <div className="relative h-52 md:h-72 overflow-hidden bg-gray-900">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="text-5xl mb-3 drop-shadow-lg">{category.icon}</span>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white mb-2">
            {category.name}
          </h1>
          <p className="text-white/60 text-sm mb-3">
            {processed.length} products available
          </p>
          <nav className="flex items-center gap-2 text-sm text-white/50">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-white transition-colors">
              Products
            </Link>
            <span>/</span>
            <span className="text-white/80">{category.name}</span>
          </nav>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Sort bar */}
        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing{" "}
            <span className="font-semibold text-gray-700 dark:text-gray-200">
              {paginated.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-700 dark:text-gray-200">
              {processed.length}
            </span>{" "}
            products
          </p>
          <div className="flex items-center gap-2">
            <HiAdjustments className="w-4 h-4 text-gray-400 dark:text-gray-500" />
            <select
              value={sortBy}
              onChange={(e) => handleSort(e.target.value)}
              className="px-4 py-2 rounded-xl text-sm
                border border-gray-200 dark:border-gray-700
                bg-white dark:bg-gray-900
                text-gray-700 dark:text-gray-300
                focus:outline-none focus:ring-2 focus:ring-brand-500/50 cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {Array.from({ length: PER_PAGE }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : paginated.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-5xl mb-4">📦</p>
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              No products in this category yet
            </h3>
            <Link to="/products" className="text-brand-500 hover:underline">
              Browse all products
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {paginated.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700
                    text-sm font-medium text-gray-600 dark:text-gray-300
                    disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  ← Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (p) => (
                    <button
                      key={p}
                      onClick={() => setCurrentPage(p)}
                      className={`w-9 h-9 rounded-xl text-sm font-semibold transition-colors
                      ${
                        currentPage === p
                          ? "bg-brand-500 text-white shadow-brand"
                          : "border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                    >
                      {p}
                    </button>
                  ),
                )}

                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700
                    text-sm font-medium text-gray-600 dark:text-gray-300
                    disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Other categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-5">
          Explore Other Categories
        </h3>
        <div className="flex flex-wrap gap-3">
          {categories
            .filter((c) => c.id !== slug)
            .map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                className="flex items-center gap-2 px-4 py-2 rounded-xl
                bg-white dark:bg-gray-900
                border border-gray-200 dark:border-gray-700
                hover:border-brand-300 dark:hover:border-brand-600
                hover:shadow-card text-sm font-medium
                text-gray-700 dark:text-gray-300
                transition-all duration-200"
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
                <span className="text-gray-400 dark:text-gray-500 text-xs">
                  ({cat.count})
                </span>
                <HiArrowNarrowRight className="w-3 h-3 text-gray-300 dark:text-gray-600" />
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
