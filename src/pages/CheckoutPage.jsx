import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HiOutlineTruck,
  HiOutlineCreditCard,
  HiOutlineClipboardCheck,
  HiCheck,
  HiArrowNarrowRight,
  HiArrowNarrowLeft,
  HiOutlineShoppingBag,
} from "react-icons/hi";
import { CartContext } from "../context/CartContext";
import data from "../data/sampleData.json";

// ─── CheckoutPage ─────────────────────────────────────────────────────────────
// 3-step checkout: Shipping → Payment → Review → Confirmation
// Order summary sidebar visible throughout.
// On "Place Order": clears cart and shows confirmation screen.
// ─────────────────────────────────────────────────────────────────────────────

const { shipping: shippingOptions, paymentMethods } = data;

const STEPS = [
  { label: "Shipping", icon: HiOutlineTruck },
  { label: "Payment", icon: HiOutlineCreditCard },
  { label: "Review", icon: HiOutlineClipboardCheck },
];

const STANDARD_PRICE = shippingOptions?.standard?.price ?? 4.99;
const FREE_THRESHOLD = 50;

export default function CheckoutPage() {
  const { cartItems, cartSubtotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [placed, setPlaced] = useState(false);

  // ── Shipping form ──
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
    shippingMethod: "standard",
  });

  // ── Payment ──
  const [paymentMethod, setPaymentMethod] = useState("Visa");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const handleFormChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // Shipping cost — safe even if shippingOptions keys are missing
  const shippingCost = (() => {
    if (!shippingOptions) return STANDARD_PRICE;
    const chosen = shippingOptions[form.shippingMethod];
    if (!chosen) return STANDARD_PRICE;
    if (form.shippingMethod === "standard" && cartSubtotal >= FREE_THRESHOLD)
      return 0;
    return chosen.price ?? STANDARD_PRICE;
  })();

  const orderTotal = cartSubtotal + shippingCost;
  const orderNumber = `NM${Date.now().toString().slice(-7)}`;

  const handlePlaceOrder = () => {
    setPlaced(true);
    clearCart();
  };

  // ── Shared input class ──
  const inputCls = `w-full px-4 py-2.5 rounded-xl text-sm
    border border-gray-200 dark:border-gray-700
    bg-gray-50 dark:bg-gray-800
    text-gray-900 dark:text-white
    placeholder-gray-400 dark:placeholder-gray-600
    focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500`;

  // ── Order placed ──
  if (placed) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center animate-fade-in">
        <div
          className="w-24 h-24 rounded-full bg-emerald-100 dark:bg-emerald-900/30
          flex items-center justify-center mx-auto mb-6 animate-bounce-subtle"
        >
          <HiCheck className="w-12 h-12 text-emerald-500" />
        </div>
        <h2 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Order Confirmed!
        </h2>
        <p className="text-gray-400 dark:text-gray-500 mb-1">
          Thank you, {form.firstName || "Customer"}!
        </p>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
          Order{" "}
          <span className="font-semibold text-gray-700 dark:text-gray-200">
            #{orderNumber}
          </span>{" "}
          confirmed. We'll email{" "}
          <span className="font-semibold">{form.email || "you"}</span> shortly.
        </p>

        <div
          className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 mb-8 text-left
          border border-gray-100 dark:border-gray-800"
        >
          <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm uppercase tracking-wide">
            What happens next?
          </h4>
          <ol className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
            {[
              "You'll receive an order confirmation email shortly.",
              "Your order will be processed and shipped within 1–2 business days.",
              "You'll get a tracking number once dispatched.",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="w-6 h-6 rounded-full bg-brand-100 dark:bg-brand-900/40
                  text-brand-600 dark:text-brand-400
                  flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                >
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl
            bg-brand-500 hover:bg-brand-600 text-white font-bold
            shadow-brand transition-all hover:-translate-y-0.5"
        >
          Continue Shopping
          <HiArrowNarrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  // ── Empty cart guard ──
  if (cartItems.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <HiOutlineShoppingBag className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          Nothing to checkout
        </h2>
        <Link to="/products" className="text-brand-500 hover:underline">
          Browse products →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* ── Step indicator ── */}
      <div className="flex items-center justify-center gap-0 mb-12">
        {STEPS.map(({ label, icon: Icon }, i) => (
          <div key={label} className="flex items-center">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold
              transition-all duration-300
              ${
                i === step
                  ? "bg-brand-500 text-white shadow-brand"
                  : i < step
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-gray-400 dark:text-gray-500"
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                ${
                  i < step
                    ? "bg-emerald-500 text-white"
                    : i === step
                      ? "bg-white/20 text-white"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-500"
                }`}
              >
                {i < step ? (
                  <HiCheck className="w-3 h-3" />
                ) : (
                  <Icon className="w-3 h-3" />
                )}
              </span>
              <span className="hidden sm:inline">{label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`w-10 h-0.5 mx-1 transition-colors
                ${i < step ? "bg-emerald-400" : "bg-gray-200 dark:bg-gray-700"}`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* ── Step content ── */}
        <div className="lg:col-span-2">
          {/* ━━ STEP 0: Shipping ━━ */}
          {step === 0 && (
            <div
              className="bg-white dark:bg-gray-900 rounded-2xl
              border border-gray-100 dark:border-gray-800 p-6 animate-fade-in"
            >
              <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Shipping Information
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    name: "firstName",
                    label: "First Name",
                    placeholder: "John",
                  },
                  { name: "lastName", label: "Last Name", placeholder: "Doe" },
                  {
                    name: "email",
                    label: "Email Address",
                    placeholder: "john@example.com",
                    type: "email",
                    span: true,
                  },
                  {
                    name: "phone",
                    label: "Phone Number",
                    placeholder: "+1 (555) 000-0000",
                  },
                  {
                    name: "address",
                    label: "Street Address",
                    placeholder: "123 Main St, Apt 4B",
                    span: true,
                  },
                  { name: "city", label: "City", placeholder: "San Francisco" },
                  { name: "state", label: "State / Region", placeholder: "CA" },
                  { name: "zip", label: "ZIP / Postal", placeholder: "94102" },
                ].map((field) => (
                  <div
                    key={field.name}
                    className={field.span ? "sm:col-span-2" : ""}
                  >
                    <label
                      className="block text-sm font-medium
                      text-gray-700 dark:text-gray-300 mb-1.5"
                    >
                      {field.label}
                    </label>
                    <input
                      type={field.type || "text"}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleFormChange}
                      placeholder={field.placeholder}
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>

              {/* Shipping method selector */}
              <div className="mt-8">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Shipping Method
                </h3>
                <div className="space-y-2">
                  {shippingOptions &&
                    Object.entries(shippingOptions).map(([key, opt]) => {
                      const isFree =
                        key === "standard" && cartSubtotal >= FREE_THRESHOLD;
                      return (
                        <label
                          key={key}
                          className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer
                          transition-all duration-200
                          ${
                            form.shippingMethod === key
                              ? "border-brand-500 bg-brand-50 dark:bg-brand-900/20"
                              : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                          }`}
                        >
                          <input
                            type="radio"
                            name="shippingMethod"
                            value={key}
                            checked={form.shippingMethod === key}
                            onChange={handleFormChange}
                            className="accent-brand-500"
                          />
                          <div className="flex-1">
                            <p className="font-semibold text-sm text-gray-900 dark:text-white">
                              {opt.name}
                            </p>
                            <p className="text-xs text-gray-400 dark:text-gray-500">
                              {opt.days}
                            </p>
                          </div>
                          <span
                            className={`font-bold text-sm ${
                              isFree
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-gray-900 dark:text-white"
                            }`}
                          >
                            {isFree ? "🎉 Free" : `$${opt.price?.toFixed(2)}`}
                          </span>
                        </label>
                      );
                    })}
                </div>
              </div>

              <button
                onClick={() => setStep(1)}
                className="mt-8 w-full flex items-center justify-center gap-2
                  py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white
                  font-bold shadow-brand transition-all hover:-translate-y-0.5"
              >
                Continue to Payment
                <HiArrowNarrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* ━━ STEP 1: Payment ━━ */}
          {step === 1 && (
            <div
              className="bg-white dark:bg-gray-900 rounded-2xl
              border border-gray-100 dark:border-gray-800 p-6 animate-fade-in"
            >
              <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Payment Method
              </h2>

              {/* Method picker */}
              <div className="flex flex-wrap gap-2 mb-6">
                {paymentMethods.map((method) => (
                  <button
                    key={method}
                    onClick={() => setPaymentMethod(method)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all
                      ${
                        paymentMethod === method
                          ? "border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400"
                          : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600"
                      }`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              {/* Card fields */}
              {["Visa", "Mastercard", "American Express"].includes(
                paymentMethod,
              ) && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Name on Card
                    </label>
                    <input
                      type="text"
                      value={cardName}
                      placeholder="John Doe"
                      onChange={(e) => setCardName(e.target.value)}
                      className={inputCls}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        placeholder="MM / YY"
                        maxLength={7}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        CVV
                      </label>
                      <input
                        type="password"
                        value={cardCvv}
                        placeholder="•••"
                        maxLength={4}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    🔒 Your card details are encrypted and never stored.
                  </p>
                </div>
              )}

              {/* Digital wallets */}
              {["PayPal", "Apple Pay", "Google Pay"].includes(
                paymentMethod,
              ) && (
                <div
                  className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-xl
                  border border-dashed border-gray-200 dark:border-gray-700"
                >
                  <p className="text-4xl mb-3">
                    {paymentMethod === "PayPal"
                      ? "🅿"
                      : paymentMethod === "Apple Pay"
                        ? "🍎"
                        : "🔵"}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    You'll be redirected to{" "}
                    <strong className="text-gray-900 dark:text-white">
                      {paymentMethod}
                    </strong>{" "}
                    to complete payment securely.
                  </p>
                </div>
              )}

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setStep(0)}
                  className="flex items-center gap-1.5 px-5 py-3.5 rounded-xl
                    border-2 border-gray-200 dark:border-gray-700
                    text-gray-700 dark:text-gray-300 font-semibold
                    hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <HiArrowNarrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 flex items-center justify-center gap-2
                    py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white
                    font-bold shadow-brand transition-all hover:-translate-y-0.5"
                >
                  Review Order
                  <HiArrowNarrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ━━ STEP 2: Review ━━ */}
          {step === 2 && (
            <div
              className="bg-white dark:bg-gray-900 rounded-2xl
              border border-gray-100 dark:border-gray-800 p-6 animate-fade-in"
            >
              <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Review Your Order
              </h2>

              {/* Items list */}
              <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 items-center pb-3
                      border-b border-gray-100 dark:border-gray-800 last:border-0"
                  >
                    <img
                      src={item.images?.[0]}
                      alt={item.title}
                      className="w-14 h-14 object-cover rounded-xl flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-1">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="font-bold text-sm text-gray-900 dark:text-white">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Summary cards */}
              <div className="grid sm:grid-cols-2 gap-3 mb-6">
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm space-y-1">
                  <p className="font-semibold text-gray-700 dark:text-gray-300 text-xs uppercase tracking-wide mb-2">
                    Shipping To
                  </p>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {form.firstName} {form.lastName}
                  </p>
                  <p className="text-gray-500 dark:text-gray-400">
                    {form.address}
                  </p>
                  <p className="text-gray-500 dark:text-gray-400">
                    {form.city}
                    {form.city && ", "}
                    {form.state} {form.zip}
                  </p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm space-y-1">
                  <p className="font-semibold text-gray-700 dark:text-gray-300 text-xs uppercase tracking-wide mb-2">
                    Payment
                  </p>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {paymentMethod}
                  </p>
                  {cardNumber && (
                    <p className="text-gray-500 dark:text-gray-400">
                      •••• •••• •••• {cardNumber.slice(-4)}
                    </p>
                  )}
                  <p className="text-gray-500 dark:text-gray-400">
                    {shippingOptions?.[form.shippingMethod]?.name}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex items-center gap-1.5 px-5 py-3.5 rounded-xl
                    border-2 border-gray-200 dark:border-gray-700
                    text-gray-700 dark:text-gray-300 font-semibold
                    hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <HiArrowNarrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  className="flex-1 flex items-center justify-center gap-2
                    py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white
                    font-bold shadow-lg transition-all hover:-translate-y-0.5"
                >
                  <HiCheck className="w-5 h-5" />
                  Place Order — ${orderTotal.toFixed(2)}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ── Order summary sidebar ── */}
        <div>
          <div
            className="bg-white dark:bg-gray-900 rounded-2xl
            border border-gray-100 dark:border-gray-800 p-5 sticky top-24"
          >
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
              Order ({cartItems.length} item{cartItems.length !== 1 ? "s" : ""})
            </h3>

            <div className="space-y-3 max-h-52 overflow-y-auto mb-4 pr-1">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <img
                    src={item.images?.[0]}
                    alt={item.title}
                    className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 dark:text-gray-200 line-clamp-2">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                      ×{item.quantity}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-gray-900 dark:text-white whitespace-nowrap">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 dark:border-gray-800 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-gray-500 dark:text-gray-400">
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500 dark:text-gray-400">
                <span>Shipping</span>
                <span
                  className={
                    shippingCost === 0
                      ? "text-emerald-600 dark:text-emerald-400 font-medium"
                      : ""
                  }
                >
                  {shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div
                className="flex justify-between font-bold text-gray-900 dark:text-white
                text-base pt-3 border-t border-gray-100 dark:border-gray-800"
              >
                <span>Total</span>
                <span>${orderTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Security badge */}
            <div
              className="mt-5 flex items-center justify-center gap-2
              text-xs text-gray-400 dark:text-gray-600"
            >
              <span>🔒</span>
              <span>256-bit SSL encrypted checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
