// ─── Badge ────────────────────────────────────────────────────────────────────
// Reusable badge/pill for product labels (Sale, New, Best Seller, etc.)
// Variant controls the color scheme.
// ─────────────────────────────────────────────────────────────────────────────

const VARIANTS = {
  default:
    "bg-brand-100 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300",
  sale: "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300",
  new: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
  hot: "bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300",
  premium:
    "bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300",
};

export default function Badge({ label, variant = "default", className = "" }) {
  return (
    <span
      className={`pill font-semibold ${VARIANTS[variant] || VARIANTS.default} ${className}`}
    >
      {label}
    </span>
  );
}
