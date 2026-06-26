// ─── Routes Configuration ─────────────────────────────────────────────────────
// All app routes defined in one place.
// Add new pages here — no need to touch App.jsx.
// Import and render <AppRoutes /> inside App.jsx.
// ─────────────────────────────────────────────────────────────────────────────

import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import ProductsPage from "../pages/ProductsPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import CategoryPage from "../pages/CategoryPage";
import CartPage from "../pages/CartPage";
import WishlistPage from "../pages/WishlistPage";
import CheckoutPage from "../pages/CheckoutPage";
import NotFoundPage from "../pages/NotFoundPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/product/:id" element={<ProductDetailPage />} />
      <Route path="/category/:slug" element={<CategoryPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      {/* 404 catch-all — keep this last */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
