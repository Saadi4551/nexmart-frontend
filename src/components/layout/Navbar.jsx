import { useState, useContext, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  HiOutlineShoppingCart,
  HiOutlineHeart,
  HiOutlineSearch,
  HiOutlineMenu,
  HiOutlineX,
  HiSun,
  HiMoon,
} from "react-icons/hi";
import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";
import { ThemeContext } from "../../context/ThemeContext";

// ─── Navbar ───────────────────────────────────────────────────────────────────
// Sticky top nav with logo, desktop links, search, theme toggle, wishlist, cart.
// Nav links use exact `end` matching so only one is active at a time.
// /products, /category/* and /products?filter=sale are handled via location check.
// ─────────────────────────────────────────────────────────────────────────────

export default function Navbar() {
  const { cartCount } = useContext(CartContext);
  const { wishlistCount } = useContext(WishlistContext);
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
    }
  };

  // ── Custom active check so each link is independent ──
  // "Products" = /products (not /product/:id)
  // "Categories" = /category/*
  // "Deals" = /products?filter=sale
  const isProductsActive =
    location.pathname === "/products" &&
    !location.search.includes("filter=sale");
  const isCategoriesActive = location.pathname.startsWith("/category");
  const isDealsActive =
    location.pathname === "/products" &&
    location.search.includes("filter=sale");

  const NAV_LINKS = [
    { label: "Home", to: "/", exact: true },
    { label: "Products", to: "/products", active: isProductsActive },
    {
      label: "Categories",
      to: "/category/electronics",
      active: isCategoriesActive,
    },
    { label: "Deals", to: "/products?filter=sale", active: isDealsActive },
  ];

  const linkClass = (active) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
      active
        ? "bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400"
        : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass border-b border-gray-200 dark:border-gray-800 shadow-sm"
          : "bg-white dark:bg-gray-950 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 gap-4">
          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500
              flex items-center justify-center shadow-brand"
            >
              <span className="text-white font-display font-bold text-lg">
                N
              </span>
            </div>
            <span className="font-display font-bold text-xl text-gray-900 dark:text-white hidden sm:block">
              NexMart
            </span>
          </Link>

          {/* ── Desktop nav links ── */}
          <nav className="hidden md:flex items-center gap-1 ml-4">
            {NAV_LINKS.map((link) => {
              // Home uses NavLink's built-in exact matching
              if (link.exact) {
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end
                    className={({ isActive }) => linkClass(isActive)}
                  >
                    {link.label}
                  </NavLink>
                );
              }
              // Others use our custom active state
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className={linkClass(link.active)}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* ── Search bar ── */}
          <form
            onSubmit={handleSearch}
            className="flex-1 max-w-md mx-auto hidden sm:flex"
          >
            <div className="relative w-full">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products…"
                className="w-full pl-4 pr-10 py-2 rounded-xl text-sm
                  bg-gray-100 dark:bg-gray-800
                  border border-gray-200 dark:border-gray-700
                  text-gray-900 dark:text-white
                  placeholder-gray-400 dark:placeholder-gray-500
                  focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500
                  transition-all duration-200"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2
                  text-gray-400 hover:text-brand-500 transition-colors"
              >
                <HiOutlineSearch className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* ── Right actions ── */}
          <div className="flex items-center gap-1 ml-auto">
            {/* Theme toggle — sun (light mode) / moon (dark mode) */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-lg flex items-center justify-center
                text-gray-800 dark:text-gray-100
                hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {isDark ? (
                <HiSun className="w-5 h-5 text-yellow-400" />
              ) : (
                <HiMoon className="w-5 h-5 text-gray-800" />
              )}
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount})`}
              className="relative w-9 h-9 rounded-lg flex items-center justify-center
                text-gray-600 dark:text-gray-300
                hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <HiOutlineHeart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full
                  bg-red-500 text-white text-[10px] font-bold flex items-center justify-center"
                >
                  {wishlistCount > 9 ? "9+" : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              aria-label={`Cart (${cartCount})`}
              className="relative flex items-center gap-2 px-3 py-2 rounded-xl
                bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold
                transition-colors shadow-brand ml-1"
            >
              <HiOutlineShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span
                  className="bg-white/30 text-white text-xs font-bold
                  px-1.5 py-0.5 rounded-full leading-none"
                >
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center
                text-gray-600 dark:text-gray-300
                hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ml-1"
            >
              {mobileOpen ? (
                <HiOutlineX className="w-5 h-5" />
              ) : (
                <HiOutlineMenu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* ── Mobile drawer ── */}
        {mobileOpen && (
          <div className="md:hidden pb-4 animate-slide-up border-t border-gray-100 dark:border-gray-800 pt-3 mt-1">
            {/* Mobile search */}
            <form onSubmit={handleSearch} className="mb-3">
              <div className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products…"
                  className="w-full pl-4 pr-10 py-2.5 rounded-xl text-sm
                    bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700
                    text-gray-900 dark:text-white placeholder-gray-400
                    focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  <HiOutlineSearch className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Mobile nav links */}
            {NAV_LINKS.map((link) => {
              const active = link.exact
                ? location.pathname === "/"
                : link.active;
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium mb-1 transition-colors ${
                    active
                      ? "bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
