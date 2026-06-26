import { useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  HiOutlineHeart,
  HiHeart,
  HiOutlineShoppingCart,
  HiCheck,
  HiOutlineTruck,
  HiOutlineRefresh,
  HiOutlineLockClosed,
  HiStar,
  HiOutlineStar,
  HiPlus,
  HiMinus,
  HiThumbUp,
  HiChevronRight,
} from "react-icons/hi";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import StarRating from "../components/ui/StarRating";
import ProductCard from "../components/product/ProductCard";
import data from "../data/sampleData.json";

// ─── ProductDetailPage ────────────────────────────────────────────────────────
// Full product view: gallery, info, quantity selector, tabs (description /
// specs / reviews), related products.
// ─────────────────────────────────────────────────────────────────────────────

const { products } = data;

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, isWishlisted } = useContext(WishlistContext);

  const product = products.find((p) => p.id === id);

  const [activeImg, setActiveImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [adding, setAdding] = useState(false);

  if (!product) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <p className="text-6xl mb-4">😕</p>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          Product not found
        </h2>
        <Link to="/products" className="text-brand-500 hover:underline">
          ← Back to products
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== id)
    .slice(0, 4);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    if (adding) return;
    setAdding(true);
    addToCart(product, quantity);
    setTimeout(() => setAdding(false), 1500);
  };

  // Fake rating breakdown from overall rating
  const breakdown = [
    { star: 5, pct: 70 },
    { star: 4, pct: 20 },
    { star: 3, pct: 6 },
    { star: 2, pct: 2 },
    { star: 1, pct: 2 },
  ];

  const TRUST = [
    { icon: HiOutlineTruck, label: "Free Shipping", sub: "Orders over $50" },
    { icon: HiOutlineRefresh, label: "Free Returns", sub: "30-day policy" },
    { icon: HiOutlineLockClosed, label: "Secure Pay", sub: "SSL encrypted" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500 mb-8 flex-wrap">
        <Link to="/" className="hover:text-brand-500 transition-colors">
          Home
        </Link>
        <HiChevronRight className="w-3 h-3" />
        <Link to="/products" className="hover:text-brand-500 transition-colors">
          Products
        </Link>
        <HiChevronRight className="w-3 h-3" />
        <Link
          to={`/category/${product.category}`}
          className="hover:text-brand-500 transition-colors capitalize"
        >
          {product.category}
        </Link>
        <HiChevronRight className="w-3 h-3" />
        <span className="text-gray-600 dark:text-gray-300 truncate max-w-xs">
          {product.title}
        </span>
      </nav>

      {/* ── Main product grid ── */}
      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        {/* Gallery */}
        <div className="space-y-4">
          <div
            className="relative aspect-square rounded-2xl overflow-hidden
            bg-gray-100 dark:bg-gray-800"
          >
            <img
              src={product.images[activeImg]}
              alt={product.title}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            {product.discount > 0 && (
              <span className="absolute top-4 left-4 pill bg-red-500 text-white font-bold shadow-lg text-sm">
                -{product.discount}%
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all
                    ${
                      activeImg === i
                        ? "border-brand-500 shadow-brand"
                        : "border-transparent hover:border-gray-300 dark:hover:border-gray-600"
                    }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          {/* Category + badge */}
          <div className="flex items-center gap-2 mb-3">
            <Link
              to={`/category/${product.category}`}
              className="text-xs font-semibold text-brand-500 uppercase tracking-wide
                hover:underline capitalize"
            >
              {product.category}
            </Link>
            {product.badge && (
              <span
                className="pill bg-brand-100 dark:bg-brand-900/50
                text-brand-700 dark:text-brand-300 text-xs"
              >
                {product.badge}
              </span>
            )}
          </div>

          {/* Title */}
          <h1
            className="font-display text-2xl md:text-3xl font-bold
            text-gray-900 dark:text-white leading-tight mb-4"
          >
            {product.title}
          </h1>

          {/* Rating + sold */}
          <div className="flex flex-wrap items-center gap-4 mb-5">
            <StarRating
              rating={product.rating}
              reviewCount={product.reviewCount}
              size="md"
            />
            <span className="text-sm text-gray-400 dark:text-gray-500">
              {product.sold.toLocaleString()} sold
            </span>
            {product.stock <= 20 && (
              <span className="text-sm text-red-500 dark:text-red-400 font-semibold">
                ⚡ Only {product.stock} left!
              </span>
            )}
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6 flex-wrap">
            <span className="text-4xl font-black text-gray-900 dark:text-white">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-xl text-gray-400 dark:text-gray-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span
                  className="pill bg-emerald-100 dark:bg-emerald-900/50
                  text-emerald-700 dark:text-emerald-300 font-bold"
                >
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              </>
            )}
          </div>

          {/* Qty selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Qty:
            </span>
            <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-2.5 text-gray-500 dark:text-gray-400
                  hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <HiMinus className="w-4 h-4" />
              </button>
              <span
                className="px-5 py-2.5 font-semibold text-gray-900 dark:text-white
                bg-gray-50 dark:bg-gray-800/50 min-w-[3rem] text-center"
              >
                {quantity}
              </span>
              <button
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock, q + 1))
                }
                className="px-4 py-2.5 text-gray-500 dark:text-gray-400
                  hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <HiPlus className="w-4 h-4" />
              </button>
            </div>
            <span className="text-sm text-gray-400 dark:text-gray-500">
              {product.stock} in stock
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mb-8 flex-wrap">
            <button
              onClick={handleAddToCart}
              className={`flex-1 min-w-0 flex items-center justify-center gap-2
                py-3.5 rounded-xl font-bold text-white transition-all duration-200 shadow
                ${
                  adding
                    ? "bg-emerald-500 scale-95"
                    : "bg-brand-500 hover:bg-brand-600 shadow-brand hover:-translate-y-0.5"
                }`}
            >
              {adding ? (
                <>
                  <HiCheck className="w-5 h-5" /> Added to Cart!
                </>
              ) : (
                <>
                  <HiOutlineShoppingCart className="w-5 h-5" /> Add to Cart
                </>
              )}
            </button>

            <button
              onClick={() => toggleWishlist(product)}
              aria-label={
                wishlisted ? "Remove from wishlist" : "Save to wishlist"
              }
              className={`w-14 h-14 rounded-xl flex items-center justify-center
                border-2 transition-all duration-200 flex-shrink-0
                ${
                  wishlisted
                    ? "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-500 scale-105"
                    : "border-gray-200 dark:border-gray-700 text-gray-400 hover:border-red-300 hover:text-red-400"
                }`}
            >
              {wishlisted ? (
                <HiHeart className="w-6 h-6" />
              ) : (
                <HiOutlineHeart className="w-6 h-6" />
              )}
            </button>

            <button
              onClick={() => {
                addToCart(product, quantity);
                navigate("/checkout");
              }}
              className="px-6 py-3.5 rounded-xl font-bold
                border-2 border-brand-500 text-brand-500
                hover:bg-brand-50 dark:hover:bg-brand-900/20
                transition-colors flex-shrink-0"
            >
              Buy Now
            </button>
          </div>

          {/* Trust badges */}
          <div
            className="grid grid-cols-3 gap-3 p-4
            bg-gray-50 dark:bg-gray-900 rounded-2xl text-center"
          >
            {TRUST.map(({ icon: Icon, label, sub }) => (
              <div key={label}>
                <Icon className="w-6 h-6 text-brand-500 mx-auto mb-1.5" />
                <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  {label}
                </p>
                <p className="text-[10px] text-gray-400 dark:text-gray-500">
                  {sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="mb-20">
        {/* Tab nav */}
        <div className="flex gap-1 border-b border-gray-200 dark:border-gray-800 mb-8">
          {["description", "specs", "reviews"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 text-sm font-semibold capitalize border-b-2 -mb-px transition-colors
                ${
                  activeTab === tab
                    ? "border-brand-500 text-brand-600 dark:text-brand-400"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                }`}
            >
              {tab}
              {tab === "reviews" && ` (${product.reviews?.length || 0})`}
            </button>
          ))}
        </div>

        {/* Description */}
        {activeTab === "description" && (
          <div className="animate-fade-in">
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base mb-6">
              {product.description}
            </p>
            {product.tags && (
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="pill bg-gray-100 dark:bg-gray-800
                    text-gray-600 dark:text-gray-400 text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Specs */}
        {activeTab === "specs" && product.specs && (
          <div
            className="animate-fade-in overflow-hidden rounded-2xl
            border border-gray-200 dark:border-gray-800"
          >
            <table className="w-full">
              <tbody>
                {Object.entries(product.specs).map(([key, val], i) => (
                  <tr
                    key={key}
                    className={
                      i % 2 === 0
                        ? "bg-gray-50 dark:bg-gray-900/50"
                        : "bg-white dark:bg-transparent"
                    }
                  >
                    <td
                      className="px-6 py-3.5 text-sm font-semibold
                      text-gray-700 dark:text-gray-300 w-1/3"
                    >
                      {key}
                    </td>
                    <td className="px-6 py-3.5 text-sm text-gray-600 dark:text-gray-400">
                      {val}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Reviews */}
        {activeTab === "reviews" && (
          <div className="space-y-8 animate-fade-in">
            {/* Rating summary */}
            <div
              className="flex flex-col sm:flex-row gap-8 items-start
              p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl"
            >
              <div className="text-center flex-shrink-0">
                <div className="text-6xl font-black text-gray-900 dark:text-white">
                  {product.rating}
                </div>
                <StarRating
                  rating={product.rating}
                  size="md"
                  className="justify-center my-1"
                />
                <p className="text-sm text-gray-400 dark:text-gray-500">
                  {product.reviewCount.toLocaleString()} reviews
                </p>
              </div>
              <div className="flex-1 space-y-2 w-full">
                {breakdown.map(({ star, pct }) => (
                  <div key={star} className="flex items-center gap-3">
                    <span className="text-xs text-gray-500 dark:text-gray-400 w-3 text-right">
                      {star}
                    </span>
                    <HiStar className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <div className="flex-1 h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber-400 transition-all duration-700"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-400 dark:text-gray-500 w-8">
                      {pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Individual reviews */}
            {product.reviews?.map((review) => (
              <div
                key={review.id}
                className="pb-8 border-b border-gray-100 dark:border-gray-800 last:border-0"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex-shrink-0
                    bg-gradient-to-br from-brand-400 to-accent-500
                    flex items-center justify-center text-white font-bold"
                  >
                    {review.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      <span className="font-semibold text-gray-900 dark:text-white text-sm">
                        {review.user}
                      </span>
                      {review.verified && (
                        <span
                          className="pill bg-emerald-100 dark:bg-emerald-900/30
                          text-emerald-600 dark:text-emerald-400 text-[10px]"
                        >
                          <HiCheck className="inline w-3 h-3 mr-0.5" />
                          Verified
                        </span>
                      )}
                      <span className="text-xs text-gray-400 dark:text-gray-500 ml-auto">
                        {review.date}
                      </span>
                    </div>
                    <StarRating
                      rating={review.rating}
                      size="xs"
                      className="mb-2"
                    />
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 text-sm mb-1">
                      {review.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {review.comment}
                    </p>
                    <button
                      className="mt-3 flex items-center gap-1.5
                      text-xs text-gray-400 dark:text-gray-500
                      hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    >
                      <HiThumbUp className="w-3.5 h-3.5" />
                      Helpful ({review.helpful})
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Related products ── */}
      {related.length > 0 && (
        <div>
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">
            You Might Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
