// ─── SkeletonCard ─────────────────────────────────────────────────────────────
// Placeholder card shown while products are "loading" (simulated).
// Matches the layout of ProductCard to avoid layout shift.
// ─────────────────────────────────────────────────────────────────────────────

export default function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-card">
      {/* Image placeholder */}
      <div className="skeleton aspect-square w-full" />
      <div className="p-4 space-y-3">
        {/* Title lines */}
        <div className="skeleton h-4 rounded w-3/4" />
        <div className="skeleton h-4 rounded w-1/2" />
        {/* Stars */}
        <div className="skeleton h-3 rounded w-2/5" />
        {/* Price */}
        <div className="flex gap-3 mt-2">
          <div className="skeleton h-5 rounded w-1/3" />
          <div className="skeleton h-5 rounded w-1/4" />
        </div>
        {/* Button */}
        <div className="skeleton h-10 rounded-xl w-full mt-3" />
      </div>
    </div>
  );
}
