import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineHeart,
  HiHeart,
  HiOutlineShoppingCart,
  HiCheck,
} from "react-icons/hi";
import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";
import StarRating from "../ui/StarRating";

// ─── ProductCard ──────────────────────────────────────────────────────────────
// Uniform-height card regardless of title length.
// Fix: info section uses fixed layout with reserved heights for each element
// so one-line and two-line titles produce identical card heights.
//
//  ┌──────────────────────┐
//  │  image (aspect-sq)   │ ← fixed ratio
//  ├──────────────────────┤
//  │  category label      │ ← 20px fixed
//  │  title (2-line clamp)│ ← 40px fixed height (2 × line-height)
//  │  stars               │ ← 20px fixed
//  │  price row           │ ← 28px fixed
//  │  [low stock]         │ ← 18px, hidden when not needed (visibility:hidden)
//  └──────────────────────┘
// ─────────────────────────────────────────────────────────────────────────────

export default function ProductCard({ product, className = "" }) {
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, isWishlisted } = useContext(WishlistContext);

  const [imgLoaded, setImgLoaded] = useState(false);
  const [adding, setAdding] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const discountPct = product.discount || 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (adding) return;
    setAdding(true);
    addToCart(product);
    setTimeout(() => setAdding(false), 1400);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className={`group flex flex-col rounded-2xl overflow-hidden
        bg-white dark:bg-gray-900
        border border-gray-100 dark:border-gray-800
        shadow-card hover:shadow-card-hover
        transition-all duration-300 hover:-translate-y-1
        ${className}`}
    >
      {/* ── Image (fixed aspect ratio) ── */}
      <div className="relative overflow-hidden aspect-square bg-gray-50 dark:bg-gray-800 flex-shrink-0">
        {!imgLoaded && <div className="absolute inset-0 skeleton" />}
        <img
          src={product.images?.[0]}
          alt={product.title}
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-500
            group-hover:scale-110 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
        />

        {/* Discount badge */}
        {discountPct > 0 && (
          <span className="absolute top-2.5 left-2.5 pill bg-red-500 text-white font-bold shadow z-10 text-[10px]">
            -{discountPct}%
          </span>
        )}

        {/* Product label */}
        {product.badge && (
          <span
            className="absolute bottom-2.5 left-2.5 pill
            bg-white/90 dark:bg-gray-900/90 text-gray-700 dark:text-gray-200
            shadow text-[9px] z-10"
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full
            flex items-center justify-center transition-all duration-200 shadow
            ${
              wishlisted
                ? "bg-red-500 text-white scale-110"
                : "bg-white/90 dark:bg-gray-900/90 text-gray-400 hover:text-red-500 hover:scale-105"
            }`}
        >
          {wishlisted ? (
            <HiHeart className="w-4 h-4" />
          ) : (
            <HiOutlineHeart className="w-4 h-4" />
          )}
        </button>

        {/* Slide-up Add to Cart */}
        <div
          className="absolute inset-x-0 bottom-0 p-2.5
          translate-y-full group-hover:translate-y-0
          transition-transform duration-300 z-10"
        >
          <button
            onClick={handleAddToCart}
            className={`w-full py-2 rounded-xl text-xs font-bold text-white
              flex items-center justify-center gap-1.5
              transition-all duration-200 shadow
              ${adding ? "bg-emerald-500 scale-95" : "bg-brand-500 hover:bg-brand-600"}`}
          >
            {adding ? (
              <>
                <HiCheck className="w-3.5 h-3.5" /> Added!
              </>
            ) : (
              <>
                <HiOutlineShoppingCart className="w-3.5 h-3.5" /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── Info (fixed-height rows, no flex-1 on title) ── */}
      <div className="p-3.5">
        {/* Category — fixed 18px height */}
        <div className="h-[18px] mb-1 overflow-hidden">
          <span
            className="text-[10px] text-brand-500 dark:text-brand-400
            font-semibold uppercase tracking-wide capitalize leading-none"
          >
            {product.category}
          </span>
        </div>

        {/* Title — always exactly 2 lines tall, clamp overflow */}
        <div className="mb-2" style={{ minHeight: "2.5rem" }}>
          <h3
            className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-tight"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              minHeight: "2.5rem" /* exactly 2 lines × 1.25rem line-height */,
            }}
          >
            {product.title}
          </h3>
        </div>

        {/* Stars — fixed 20px height */}
        <div className="h-[20px] mb-2.5 overflow-hidden flex items-center">
          <StarRating
            rating={product.rating}
            reviewCount={product.reviewCount}
            size="xs"
          />
        </div>

        {/* Price row — fixed 28px height */}
        <div className="h-[28px] flex items-center gap-1.5 overflow-hidden">
          <span className="text-base font-bold text-gray-900 dark:text-white leading-none">
            ${product.price.toFixed(2)}
          </span>
          {discountPct > 0 && product.originalPrice > product.price && (
            <span className="text-xs text-gray-400 dark:text-gray-500 line-through leading-none">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
          {discountPct > 0 && (
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold ml-auto leading-none">
              -{discountPct}%
            </span>
          )}
        </div>

        {/* Low stock — always takes up 18px so cards stay aligned */}
        <div className="h-[18px] mt-1 overflow-hidden flex items-center">
          {product.stock <= 20 ? (
            <span className="text-[10px] text-red-500 dark:text-red-400 font-medium">
              ⚡ Only {product.stock} left
            </span>
          ) : (
            <span className="invisible text-[10px]">–</span>
          )}
        </div>
      </div>
    </Link>
  );
}
