import { HiStar, HiOutlineStar } from "react-icons/hi";

// ─── StarRating ───────────────────────────────────────────────────────────────
// Renders filled/empty stars based on a 0–5 rating.
// Uses react-icons for crisp vector stars.
// ─────────────────────────────────────────────────────────────────────────────

const SIZE_MAP = { xs: "w-3 h-3", sm: "w-4 h-4", md: "w-5 h-5", lg: "w-6 h-6" };

export default function StarRating({
  rating = 0,
  reviewCount,
  size = "sm",
  className = "",
}) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star}>
            {rating >= star ? (
              <HiStar className={`${SIZE_MAP[size]} text-amber-400`} />
            ) : (
              <HiOutlineStar
                className={`${SIZE_MAP[size]} text-gray-300 dark:text-gray-600`}
              />
            )}
          </span>
        ))}
      </div>
      {reviewCount !== undefined && (
        <span
          className={`text-gray-500 dark:text-gray-400 ${size === "xs" ? "text-xs" : "text-sm"}`}
        >
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  );
}
