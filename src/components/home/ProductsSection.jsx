import { useState } from "react";
import { Link } from "react-router-dom";
import { HiArrowNarrowRight } from "react-icons/hi";
import ProductCard from "../product/ProductCard";
import SkeletonCard from "../ui/SkeletonCard";
import data from "../../data/sampleData.json";

// ─── ProductsSection (HomePage) ───────────────────────────────────────────────
// Best-sellers grid with category tabs and load-more.
// Simulates a brief loading skeleton when switching tabs.
// Full catalog → /products (ProductsPage).
// ─────────────────────────────────────────────────────────────────────────────

const { products, categories } = data;
const TABS = [{ id: "all", name: "All" }, ...categories.slice(0, 6)];
const INITIAL_COUNT = 8;

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState("all");
  const [showCount, setShowCount] = useState(INITIAL_COUNT);
  const [loading, setLoading] = useState(false);

  const filtered =
    activeTab === "all"
      ? products
      : products.filter(
          (p) => p.category.toLowerCase() === activeTab.toLowerCase(),
        );

  const visible = filtered.slice(0, showCount);
  const hasMore = showCount < filtered.length;

  const handleTabChange = (tab) => {
    if (tab === activeTab) return;
    setLoading(true);
    setActiveTab(tab);
    setShowCount(INITIAL_COUNT);
    setTimeout(() => setLoading(false), 400);
  };

  const handleLoadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setShowCount((prev) => prev + 4);
      setLoading(false);
    }, 500);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <p className="text-sm font-semibold text-brand-500 uppercase tracking-widest mb-1">
            Trending
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Best Sellers
          </h2>
        </div>
        <Link
          to="/products"
          className="group flex items-center gap-1 text-sm font-semibold
            text-brand-500 hover:text-brand-600 dark:text-brand-400
            self-start sm:self-auto"
        >
          View all products
          <HiArrowNarrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Tab bar */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap
              transition-all duration-200
              ${
                activeTab === tab.id
                  ? "bg-brand-500 text-white shadow-brand"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5">
        {loading
          ? Array.from({ length: INITIAL_COUNT }).map((_, i) => (
              <SkeletonCard key={i} />
            ))
          : visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>

      {/* Footer: count + load more */}
      {!loading && (
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-400 dark:text-gray-500 mb-4">
            Showing {visible.length} of {filtered.length} products
          </p>
          {hasMore ? (
            <button
              onClick={handleLoadMore}
              className="px-8 py-3 rounded-xl border-2 border-brand-500 text-brand-500
                hover:bg-brand-500 hover:text-white font-semibold
                transition-all duration-200
                dark:border-brand-400 dark:text-brand-400
                dark:hover:bg-brand-400 dark:hover:text-white"
            >
              Load More Products
            </button>
          ) : (
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl
                bg-brand-500 hover:bg-brand-600 text-white font-semibold
                transition-colors shadow-brand"
            >
              Browse All Products
              <HiArrowNarrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
