import { createContext, useState, useEffect, useContext } from "react";
import { useToast } from "../hooks/useToast";

// ─── CartContext ──────────────────────────────────────────────────────────────
// Manages cart items array persisted to localStorage.
// Each item: { ...product, quantity, selectedSize?, selectedColor? }
// Exposes add/remove/update/clear helpers + derived totals.
// ─────────────────────────────────────────────────────────────────────────────

export const CartContext = createContext();

export function CartProvider({ children }) {
  const { showToast } = useToast();

  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nexmart-cart")) || [];
    } catch {
      return [];
    }
  });

  // Sync to localStorage on every change
  useEffect(() => {
    localStorage.setItem("nexmart-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add item or increment quantity if already in cart
  const addToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        showToast(`Quantity updated in cart!`, "success");
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i,
        );
      }
      showToast(`${product.title.slice(0, 30)}... added to cart!`, "success");
      return [...prev, { ...product, quantity }];
    });
  };

  // Remove item by id
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
    showToast("Item removed from cart", "info");
  };

  // Set exact quantity
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i)),
    );
  };

  // Clear entire cart
  const clearCart = () => setCartItems([]);

  // Derived values
  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0,
  );
  const cartSavings = cartItems.reduce(
    (sum, i) => sum + (i.originalPrice - i.price) * i.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        cartSavings,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Convenience hook
export const useCart = () => useContext(CartContext);
