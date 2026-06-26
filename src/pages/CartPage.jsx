import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HiOutlineTrash,
  HiOutlineHeart,
  HiOutlineShoppingBag,
  HiArrowNarrowRight,
  HiOutlineTag,
} from "react-icons/hi";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import data from "../data/sampleData.json";

// ─── CartPage ─────────────────────────────────────────────────────────────────
// Shopping cart with line items, order summary, coupon codes, and checkout CTA.
// Bug fix: shippingCost is calculated AFTER the early-return empty-cart guard,
// so `shipping.standard` is never accessed when cartItems is empty.
// ─────────────────────────────────────────────────────────────────────────────

const { couponCodes } = data;
// Use optional chaining so a missing key never crashes
const STANDARD_SHIPPING_PRICE = data.shipping?.standard?.price ?? 4.99;
const FREE_SHIPPING_THRESHOLD = 50;

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartSubtotal,
    cartSavings,
  } = useContext(CartContext);
  const { toggleWishlist } = useContext(WishlistContext);
  const navigate = useNavigate();

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");

  // ── Coupon handler ──
  const handleApplyCoupon = () => {
    const found = couponCodes.find(
      (c) => c.code === couponInput.trim().toUpperCase(),
    );
    if (!found) {
      setCouponError("Invalid coupon code");
      setAppliedCoupon(null);
      return;
    }
    if (cartSubtotal < found.minOrder) {
      setCouponError(`Minimum order $${found.minOrder} required for this code`);
      setAppliedCoupon(null);
      return;
    }
    setAppliedCoupon(found);
    setCouponError("");
  };

  // ── Derived totals (safe even when cart is empty) ──
  const couponDiscount = appliedCoupon
    ? appliedCoupon.type === "percent"
      ? cartSubtotal * (appliedCoupon.discount / 100)
      : appliedCoupon.discount
    : 0;

  // Only calculate shipping when there are items
  const shippingCost =
    cartItems.length === 0
      ? 0
      : cartSubtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_PRICE;

  const orderTotal = Math.max(0, cartSubtotal - couponDiscount + shippingCost);

  // ── Empty state ──
  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center animate-fade-in">
        <div
          className="w-28 h-28 rounded-3xl bg-gray-100 dark:bg-gray-800
          flex items-center justify-center mx-auto mb-6"
        >
          <HiOutlineShoppingBag className="w-14 h-14 text-gray-300 dark:text-gray-600" />
        </div>
        <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-3">
          Your cart is empty
        </h2>
        <p className="text-gray-400 dark:text-gray-500 mb-8">
          Looks like you haven't added anything yet. Let's fix that!
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl
            bg-brand-500 hover:bg-brand-600 text-white font-bold
            shadow-brand transition-all duration-200 hover:-translate-y-0.5"
        >
          Start Shopping <HiArrowNarrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">
          Shopping Cart
          <span className="ml-3 text-lg font-normal text-gray-400 dark:text-gray-500">
            ({cartItems.length} item{cartItems.length !== 1 ? "s" : ""})
          </span>
        </h1>
        <button
          onClick={clearCart}
          className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700
            dark:hover:text-red-400 font-medium transition-colors"
        >
          <HiOutlineTrash className="w-4 h-4" />
          Clear all
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* ── Cart line items ── */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 p-4
                bg-white dark:bg-gray-900
                border border-gray-100 dark:border-gray-800
                rounded-2xl shadow-card animate-fade-in"
            >
              {/* Product image */}
              <Link to={`/product/${item.id}`} className="flex-shrink-0">
                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  className="w-24 h-24 object-cover rounded-xl
                    hover:opacity-90 transition-opacity"
                />
              </Link>

              {/* Info */}
              <div className="flex-1 min-w-0">
                {/* Title */}
                <Link
                  to={`/product/${item.id}`}
                  className="block font-semibold text-gray-900 dark:text-white
                    text-sm hover:text-brand-500 dark:hover:text-brand-400
                    line-clamp-2 transition-colors"
                >
                  {item.title}
                </Link>
                <p className="text-xs text-gray-400 dark:text-gray-500 capitalize mt-0.5">
                  {item.category}
                </p>

                {/* Price + qty controls */}
                <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
                  <div>
                    <span className="font-bold text-gray-900 dark:text-white">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    {item.quantity > 1 && (
                      <span className="text-xs text-gray-400 dark:text-gray-500 ml-1.5">
                        (${item.price.toFixed(2)} each)
                      </span>
                    )}
                    {item.discount > 0 && (
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 ml-2 font-medium">
                        -{item.discount}% off
                      </span>
                    )}
                  </div>

                  {/* Quantity stepper */}
                  <div
                    className="flex items-center
                    border border-gray-200 dark:border-gray-700
                    rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1.5 text-gray-500 dark:text-gray-400
                        hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors
                        font-bold text-base leading-none"
                    >
                      −
                    </button>
                    <span
                      className="px-4 py-1.5 text-sm font-semibold
                      text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800/50"
                    >
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1.5 text-gray-500 dark:text-gray-400
                        hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors
                        font-bold text-base leading-none"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-4 mt-3">
                  <button
                    onClick={() => {
                      toggleWishlist(item);
                      removeFromCart(item.id);
                    }}
                    className="flex items-center gap-1.5 text-xs text-gray-400
                      dark:text-gray-500 hover:text-brand-500 dark:hover:text-brand-400
                      transition-colors"
                  >
                    <HiOutlineHeart className="w-3.5 h-3.5" />
                    Save for later
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="flex items-center gap-1.5 text-xs text-gray-400
                      dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400
                      transition-colors"
                  >
                    <HiOutlineTrash className="w-3.5 h-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Order Summary ── */}
        <div>
          <div
            className="bg-white dark:bg-gray-900 rounded-2xl
            border border-gray-100 dark:border-gray-800 p-6 sticky top-24"
          >
            <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-6">
              Order Summary
            </h3>

            {/* Line totals */}
            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  ${cartSubtotal.toFixed(2)}
                </span>
              </div>

              {cartSavings > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                  <span>Item Savings</span>
                  <span>−${cartSavings.toFixed(2)}</span>
                </div>
              )}

              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                  <span>Coupon ({appliedCoupon.code})</span>
                  <span>−${couponDiscount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping</span>
                <span
                  className={
                    shippingCost === 0
                      ? "text-emerald-600 dark:text-emerald-400 font-medium"
                      : ""
                  }
                >
                  {shippingCost === 0
                    ? "🎉 Free"
                    : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>

              {cartSubtotal < FREE_SHIPPING_THRESHOLD && (
                <p
                  className="text-xs text-amber-700 dark:text-amber-400
                  bg-amber-50 dark:bg-amber-900/20
                  border border-amber-200 dark:border-amber-800/50
                  px-3 py-2 rounded-lg"
                >
                  Add{" "}
                  <strong>
                    ${(FREE_SHIPPING_THRESHOLD - cartSubtotal).toFixed(2)}
                  </strong>{" "}
                  more for free shipping!
                </p>
              )}
            </div>

            {/* Coupon input */}
            <div className="mb-6">
              <label
                className="block text-sm font-medium
                text-gray-700 dark:text-gray-300 mb-2"
              >
                <HiOutlineTag className="inline w-4 h-4 mr-1" />
                Coupon Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  placeholder="e.g. SAVE10"
                  onChange={(e) => {
                    setCouponInput(e.target.value);
                    setCouponError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                  className="flex-1 px-3 py-2 rounded-lg text-sm
                    border border-gray-200 dark:border-gray-700
                    bg-gray-50 dark:bg-gray-800
                    text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600
                    focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 rounded-lg bg-brand-500 hover:bg-brand-600
                    text-white text-sm font-semibold transition-colors"
                >
                  Apply
                </button>
              </div>

              {couponError && (
                <p className="text-xs text-red-500 dark:text-red-400 mt-1.5">
                  {couponError}
                </p>
              )}
              {appliedCoupon && (
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1.5 font-medium">
                  ✓ {appliedCoupon.discount}
                  {appliedCoupon.type === "percent" ? "%" : "$"} off applied!
                </p>
              )}
              <p className="text-[10px] text-gray-400 dark:text-gray-600 mt-1.5">
                Try: SAVE10 · FIRST20 · FLAT15 · NEXMART25
              </p>
            </div>

            {/* Total */}
            <div
              className="flex justify-between items-baseline
              pt-4 border-t border-gray-200 dark:border-gray-800 mb-6"
            >
              <span className="font-display text-lg font-bold text-gray-900 dark:text-white">
                Total
              </span>
              <span className="font-display text-2xl font-black text-gray-900 dark:text-white">
                ${orderTotal.toFixed(2)}
              </span>
            </div>

            {/* Checkout button */}
            <button
              onClick={() => navigate("/checkout")}
              className="w-full flex items-center justify-center gap-2
                py-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white
                font-bold text-base shadow-brand
                transition-all duration-200 hover:-translate-y-0.5"
            >
              Proceed to Checkout
              <HiArrowNarrowRight className="w-5 h-5" />
            </button>

            <Link
              to="/products"
              className="block text-center text-sm text-gray-400 dark:text-gray-500
                hover:text-gray-600 dark:hover:text-gray-300 mt-4 transition-colors"
            >
              ← Continue Shopping
            </Link>

            {/* Trust micro-badges */}
            <div
              className="mt-5 flex items-center justify-center gap-4
              text-xs text-gray-400 dark:text-gray-600"
            >
              <span>🔒 SSL Secured</span>
              <span>✓ Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
