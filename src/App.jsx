import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import SiteLoader from "./components/ui/SiteLoader";
import ScrollToTop from "./components/ui/ScrollToTop";
import ToastContainer from "./components/ui/Toast";
import AppRoutes from "./routes/index";

// ─── App ──────────────────────────────────────────────────────────────────────
// Root component. Applies dark-mode class, renders layout shell + routes.
// Routes are defined separately in src/routes/index.jsx.
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const { isDark } = useContext(ThemeContext);

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <SiteLoader />
        <ToastContainer />
        <Navbar />
        <main>
          <AppRoutes />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
