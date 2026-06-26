import HeroSection from "../components/home/HeroSection";
import CategoriesSection from "../components/home/CategoriesSection";
import PromotionsSection from "../components/home/PromotionsSection";
import ProductsSection from "../components/home/ProductsSection";
import TestimonialsSection from "../components/home/TestimonialsSection";

// ─── HomePage ─────────────────────────────────────────────────────────────────
// Main landing page. Assembles all home sections in order.
// Easy to rearrange: just move the component lines below.
// ─────────────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      {/* 1. Hero banner carousel */}
      <HeroSection />

      {/* 2. Browse by category */}
      <CategoriesSection />

      {/* 3. Promotional deals with countdown timers */}
      <PromotionsSection />

      {/* 4. Best-selling products grid (tabbed by category) */}
      <ProductsSection />

      {/* 5. Customer testimonials */}
      <TestimonialsSection />
    </>
  );
}
