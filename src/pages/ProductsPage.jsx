import { useState, useMemo, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { HiAdjustments, HiX, HiSearch } from "react-icons/hi";
import ProductCard from "../components/product/ProductCard";
import SkeletonCard from "../components/ui/SkeletonCard";
import data from "../data/sampleData.json";

// ─── ProductsPage ─────────────────────────────────────────────────────────────
// Full product catalog with working sidebar filters + sort + pagination.
// Filter fixes:
//   - loading only shows on initial mount, NOT when filters change
//     (showing skeletons while filtering made it look broken)
//   - category comparison is case-insensitive
//   - sidebar is always visible on desktop, toggle on mobile
// ─────────────────────────────────────────────────────────────────────────────

const { products, categories } = data;
const PER_PAGE = 8;

const SORT_OPTIONS = [
  { value: "popular", label: "🔥 Most Popular" },
  { value: "newest", label: "✨ Newest First" },
  { value: "price-asc", label: "💰 Price: Low → High" },
  { value: "price-desc", label: "💎 Price: High → Low" },
  { value: "rating", label: "⭐ Top Rated" },
];

export default function ProductsPage() {
  const [searchParams] = useSearchParams();

  // ── Filter state ──
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all",
  );
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "popular");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [onSaleOnly, setOnSaleOnly] = useState(
    searchParams.get("filter") === "sale",
  );
  const [minRating, setMinRating] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ── Only show skeletons on first mount, not on filter changes ──
  const [initialLoading, setInitialLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setInitialLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const searchQuery = searchParams.get("q") || "";

  // Reset to page 1 on any filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    selectedCategory,
    sortBy,
    minPrice,
    maxPrice,
    onSaleOnly,
    minRating,
    searchQuery,
  ]);

  // ── Filter + sort (runs instantly, no fake delay) ──
  const processed = useMemo(() => {
    let result = [...products];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.tags || []).some((t) => t.toLowerCase().includes(q)),
      );
    }

    // Category — case-insensitive comparison
    if (selectedCategory !== "all") {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase(),
      );
    }

    // Price range
    if (minPrice !== "")
      result = result.filter((p) => p.price >= Number(minPrice));
    if (maxPrice !== "")
      result = result.filter((p) => p.price <= Number(maxPrice));

    // On sale: discount > 0
    if (onSaleOnly) result = result.filter((p) => (p.discount || 0) > 0);

    // Min rating
    if (minRating > 0) result = result.filter((p) => p.rating >= minRating);

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => (a.id > b.id ? -1 : 1));
        break;
      default:
        result.sort((a, b) => (b.sold || 0) - (a.sold || 0));
    }

    return result;
  }, [
    searchQuery,
    selectedCategory,
    sortBy,
    minPrice,
    maxPrice,
    onSaleOnly,
    minRating,
  ]);

  // Pagination
  const totalPages = Math.ceil(processed.length / PER_PAGE);
  const paginated = processed.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE,
  );

  const clearFilters = () => {
    setSelectedCategory("all");
    setMinPrice("");
    setMaxPrice("");
    setOnSaleOnly(false);
    setMinRating(0);
    setSortBy("popular");
  };

  const activeFilterCount = [
    selectedCategory !== "all",
    minPrice !== "",
    maxPrice !== "",
    onSaleOnly,
    minRating > 0,
  ].filter(Boolean).length;

  // ── Shared input style ──
  const inputCls = `w-full px-3 py-2 rounded-lg text-sm
    border border-gray-200 dark:border-gray-700
    bg-white dark:bg-gray-800
    text-gray-900 dark:text-white
    placeholder-gray-400 dark:placeholder-gray-500
    focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500`;

  // ── Sidebar filter panel (shared between desktop + mobile) ──
  const SidebarContent = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <HiAdjustments className="w-4 h-4" />
          Filters
          {activeFilterCount > 0 && (
            <span className="pill bg-brand-500 text-white text-[10px]">
              {activeFilterCount}
            </span>
          )}
        </h3>
        {activeFilterCount > 0 && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700
              dark:text-red-400 dark:hover:text-red-300 font-medium transition-colors"
          >
            <HiX className="w-3 h-3" /> Clear all
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <h4
          className="text-xs font-bold text-gray-500 dark:text-gray-400
          uppercase tracking-wider mb-3"
        >
          Category
        </h4>
        <div className="space-y-1">
          {[
            { id: "all", name: "All Categories", icon: "🛍️" },
            ...categories,
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm
                flex items-center gap-2.5 transition-all duration-150
                ${
                  selectedCategory === cat.id
                    ? "bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 font-semibold"
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
            >
              {cat.icon && <span className="text-base">{cat.icon}</span>}
              <span className="flex-1">{cat.name}</span>
              {selectedCategory === cat.id && (
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div>
        <h4
          className="text-xs font-bold text-gray-500 dark:text-gray-400
          uppercase tracking-wider mb-3"
        >
          Price Range
        </h4>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className={inputCls}
          />
          <span className="text-gray-400 text-sm flex-shrink-0">–</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className={inputCls}
          />
        </div>
        {(minPrice || maxPrice) && (
          <p className="text-xs text-brand-500 mt-1.5 font-medium">
            ${minPrice || "0"} – ${maxPrice || "∞"}
          </p>
        )}
      </div>

      {/* Min rating */}
      <div>
        <h4
          className="text-xs font-bold text-gray-500 dark:text-gray-400
          uppercase tracking-wider mb-3"
        >
          Minimum Rating
        </h4>
        <div className="flex gap-1.5">
          {[
            { val: 0, label: "Any" },
            { val: 3, label: "3★+" },
            { val: 4, label: "4★+" },
            { val: 4.5, label: "4.5★+" },
          ].map(({ val, label }) => (
            <button
              key={val}
              onClick={() => setMinRating(val)}
              className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all
                ${
                  minRating === val
                    ? "bg-brand-500 text-white shadow-brand"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* On sale toggle */}
      <div>
        <h4
          className="text-xs font-bold text-gray-500 dark:text-gray-400
          uppercase tracking-wider mb-3"
        >
          Deals
        </h4>
        <label className="flex items-center gap-3 cursor-pointer group">
          <button
            role="switch"
            aria-checked={onSaleOnly}
            onClick={() => setOnSaleOnly((v) => !v)}
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0
              ${onSaleOnly ? "bg-brand-500" : "bg-gray-200 dark:bg-gray-700"}`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow
              transition-transform duration-200
              ${onSaleOnly ? "translate-x-5" : "translate-x-0"}`}
            />
          </button>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 select-none">
            On Sale Only
          </span>
          {onSaleOnly && (
            <span className="pill bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px]">
              Active
            </span>
          )}
        </label>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page header */}
      <div className="mb-8">
        {searchQuery ? (
          <div className="flex items-center gap-3 mb-1">
            <HiSearch className="w-5 h-5 text-gray-400" />
            <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">
              Results for <span className="gradient-text">"{searchQuery}"</span>
            </h1>
          </div>
        ) : (
          <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-1">
            All Products
          </h1>
        )}
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          {processed.length} product{processed.length !== 1 ? "s" : ""} found
          {activeFilterCount > 0 &&
            ` · ${activeFilterCount} filter${activeFilterCount !== 1 ? "s" : ""} active`}
        </p>
      </div>

      <div className="flex gap-8">
        {/* ── Desktop sidebar ── */}
        <aside className="hidden lg:block w-60 flex-shrink-0">
          <div
            className="bg-white dark:bg-gray-900 rounded-2xl
            border border-gray-100 dark:border-gray-800
            p-5 sticky top-24"
          >
            <SidebarContent />
          </div>
        </aside>

        {/* ── Main content ── */}
        <div className="flex-1 min-w-0">
          {/* Top bar: mobile filter btn + sort */}
          <div className="flex items-center justify-between gap-3 mb-6">
            <button
              onClick={() => setSidebarOpen((o) => !o)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl
                bg-white dark:bg-gray-900
                border border-gray-200 dark:border-gray-700
                text-sm font-medium text-gray-700 dark:text-gray-300
                shadow-sm hover:shadow transition-shadow"
            >
              <HiAdjustments className="w-4 h-4" />
              Filters
              {activeFilterCount > 0 && (
                <span
                  className="ml-1 w-5 h-5 rounded-full bg-brand-500 text-white
                  text-[10px] font-bold flex items-center justify-center"
                >
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Active filter pills */}
            <div className="hidden sm:flex flex-wrap gap-2 flex-1">
              {selectedCategory !== "all" && (
                <span
                  className="pill bg-brand-100 dark:bg-brand-900/30
                  text-brand-700 dark:text-brand-300 text-xs"
                >
                  {categories.find((c) => c.id === selectedCategory)?.name ||
                    selectedCategory}
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className="ml-1 opacity-60 hover:opacity-100"
                  >
                    ×
                  </button>
                </span>
              )}
              {onSaleOnly && (
                <span className="pill bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs">
                  On Sale
                  <button
                    onClick={() => setOnSaleOnly(false)}
                    className="ml-1 opacity-60 hover:opacity-100"
                  >
                    ×
                  </button>
                </span>
              )}
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="ml-auto px-4 py-2.5 rounded-xl text-sm
                border border-gray-200 dark:border-gray-700
                bg-white dark:bg-gray-900
                text-gray-700 dark:text-gray-300
                focus:outline-none focus:ring-2 focus:ring-brand-500/50 cursor-pointer
                shadow-sm"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Mobile sidebar drawer */}
          {sidebarOpen && (
            <div
              className="lg:hidden mb-6 bg-white dark:bg-gray-900 rounded-2xl
              border border-gray-100 dark:border-gray-800 p-5 animate-slide-up shadow-card"
            >
              <SidebarContent />
            </div>
          )}

          {/* ── Product grid ── */}
          {initialLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: PER_PAGE }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : paginated.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-5xl mb-4">🔍</p>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                No products found
              </h3>
              <p className="text-gray-400 dark:text-gray-500 mb-6">
                Try adjusting your filters or search terms
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-3 bg-brand-500 hover:bg-brand-600
                  text-white rounded-xl font-semibold transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {paginated.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10 flex-wrap">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700
                      text-sm font-medium text-gray-600 dark:text-gray-300
                      disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-800
                      transition-colors"
                  >
                    ← Prev
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter(
                      (p) =>
                        p === 1 ||
                        p === totalPages ||
                        Math.abs(p - currentPage) <= 1,
                    )
                    .reduce((acc, p, i, arr) => {
                      if (i > 0 && p - arr[i - 1] > 1) acc.push("…");
                      acc.push(p);
                      return acc;
                    }, [])
                    .map((p, i) =>
                      p === "…" ? (
                        <span
                          key={`dots-${i}`}
                          className="px-2 text-gray-400 dark:text-gray-500"
                        >
                          …
                        </span>
                      ) : (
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
                      disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-gray-800
                      transition-colors"
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
