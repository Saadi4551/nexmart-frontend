import { useContext } from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineHeart,
  HiOutlineTrash,
  HiOutlineShoppingCart,
  HiArrowNarrowRight,
} from "react-icons/hi";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";
import StarRating from "../components/ui/StarRating";

// ─── WishlistPage ─────────────────────────────────────────────────────────────
// Saved products grid. Move-to-cart or remove actions on each card.
// ─────────────────────────────────────────────────────────────────────────────

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  const handleMoveToCart = (item) => {
    addToCart(item);
    removeFromWishlist(item.id);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center animate-fade-in">
        <div
          className="w-28 h-28 rounded-3xl bg-gray-100 dark:bg-gray-800
          flex items-center justify-center mx-auto mb-6"
        >
          <HiOutlineHeart className="w-14 h-14 text-gray-300 dark:text-gray-600" />
        </div>
        <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-3">
          Your wishlist is empty
        </h2>
        <p className="text-gray-400 dark:text-gray-500 mb-8">
          Tap the ♡ on any product to save it here for later.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl
            bg-brand-500 hover:bg-brand-600 text-white font-bold
            shadow-brand transition-all duration-200 hover:-translate-y-0.5"
        >
          Discover Products
          <HiArrowNarrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">
          My Wishlist
          <span className="ml-3 text-lg font-normal text-gray-400 dark:text-gray-500">
            ({wishlistItems.length} item{wishlistItems.length !== 1 ? "s" : ""})
          </span>
        </h1>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {wishlistItems.map((item) => (
          <div
            key={item.id}
            className="group bg-white dark:bg-gray-900 rounded-2xl
              border border-gray-100 dark:border-gray-800
              shadow-card hover:shadow-card-hover
              transition-all duration-300 overflow-hidden animate-fade-in"
          >
            {/* Image */}
            <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-800">
              <Link to={`/product/${item.id}`}>
                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  className="w-full h-full object-cover
                    group-hover:scale-105 transition-transform duration-500"
                />
              </Link>

              {item.discount > 0 && (
                <span className="absolute top-3 left-3 pill bg-red-500 text-white font-bold">
                  -{item.discount}%
                </span>
              )}

              {/* Remove from wishlist */}
              <button
                onClick={() => removeFromWishlist(item.id)}
                aria-label="Remove from wishlist"
                className="absolute top-3 right-3 w-9 h-9 rounded-full
                  bg-red-500 hover:bg-red-600 text-white
                  flex items-center justify-center shadow
                  transition-colors"
              >
                <HiOutlineTrash className="w-4 h-4" />
              </button>
            </div>

            {/* Info */}
            <div className="p-4">
              <Link
                to={`/product/${item.id}`}
                className="block font-semibold text-gray-900 dark:text-white text-sm
                  line-clamp-2 hover:text-brand-500 dark:hover:text-brand-400
                  transition-colors mb-1.5"
              >
                {item.title}
              </Link>

              <StarRating
                rating={item.rating}
                reviewCount={item.reviewCount}
                size="xs"
                className="mb-3"
              />

              <div className="flex items-center gap-2 mb-4">
                <span className="font-bold text-gray-900 dark:text-white">
                  ${item.price.toFixed(2)}
                </span>
                {item.originalPrice > item.price && (
                  <span className="text-sm text-gray-400 dark:text-gray-500 line-through">
                    ${item.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <button
                onClick={() => handleMoveToCart(item)}
                className="w-full flex items-center justify-center gap-2
                  py-2.5 rounded-xl
                  bg-brand-500 hover:bg-brand-600 text-white
                  text-sm font-semibold transition-colors shadow-brand"
              >
                <HiOutlineShoppingCart className="w-4 h-4" />
                Move to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
