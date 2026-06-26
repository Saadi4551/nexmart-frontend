import { createContext, useState, useEffect, useContext } from "react";
import { useToast } from "../hooks/useToast";

// ─── WishlistContext ──────────────────────────────────────────────────────────
// Manages wishlist (saved/favorited) products persisted to localStorage.
// Exposes toggle + isWishlisted helper for heart-button UI state.
// ─────────────────────────────────────────────────────────────────────────────

export const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { showToast } = useToast();

  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nexmart-wishlist")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("nexmart-wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Toggle: add if not present, remove if already wishlisted
  const toggleWishlist = (product) => {
    setWishlistItems((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) {
        showToast("Removed from wishlist", "info");
        return prev.filter((i) => i.id !== product.id);
      }
      showToast("Added to wishlist ♥", "success");
      return [...prev, product];
    });
  };

  const removeFromWishlist = (id) => {
    setWishlistItems((prev) => prev.filter((i) => i.id !== id));
  };

  // Check if a product is already wishlisted
  const isWishlisted = (id) => wishlistItems.some((i) => i.id === id);

  const wishlistCount = wishlistItems.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        toggleWishlist,
        removeFromWishlist,
        isWishlisted,
        wishlistCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
