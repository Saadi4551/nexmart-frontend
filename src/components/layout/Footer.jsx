import { Link } from "react-router-dom";
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiArrowNarrowRight,
} from "react-icons/hi";
import { FaInstagram, FaTwitter, FaFacebookF, FaYoutube } from "react-icons/fa";
import data from "../../data/sampleData.json";

// ─── Footer ───────────────────────────────────────────────────────────────────
// Full dark footer. All text explicitly uses text-gray-* so it always shows
// regardless of parent dark-mode state (footer is always dark-themed).
// ─────────────────────────────────────────────────────────────────────────────

const { company, categories } = data;

const SHOP_LINKS = [
  { label: "All Products", to: "/products" },
  { label: "New Arrivals", to: "/products?sort=newest" },
  { label: "Best Sellers", to: "/products?sort=popular" },
  { label: "On Sale", to: "/products?filter=sale" },
];
const SUPPORT_LINKS = [
  { label: "Help Center", to: "#" },
  { label: "Track Order", to: "#" },
  { label: "Returns", to: "#" },
  { label: "Contact Us", to: "#" },
];
const COMPANY_LINKS = [
  { label: "About Us", to: "#" },
  { label: "Careers", to: "#" },
  { label: "Press", to: "#" },
  { label: "Privacy Policy", to: "#" },
];

const SOCIALS = [
  { icon: FaInstagram, href: company.socials.instagram, label: "Instagram" },
  { icon: FaTwitter, href: company.socials.twitter, label: "Twitter" },
  { icon: FaFacebookF, href: company.socials.facebook, label: "Facebook" },
  { icon: FaYoutube, href: company.socials.youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500
                flex items-center justify-center shadow-brand"
              >
                <span className="text-white font-display font-bold text-lg">
                  N
                </span>
              </div>
              <span className="font-display font-bold text-xl text-white">
                NexMart
              </span>
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed mb-5 max-w-xs">
              {company.description}
            </p>

            {/* Social icons */}
            <div className="flex gap-2 mb-6">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-brand-500/20
                    flex items-center justify-center
                    text-gray-400 hover:text-brand-400 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="space-y-2 text-sm text-gray-500">
              <p className="flex items-center gap-2">
                <HiOutlineMail className="w-4 h-4 text-gray-600 flex-shrink-0" />
                {company.email}
              </p>
              <p className="flex items-center gap-2">
                <HiOutlinePhone className="w-4 h-4 text-gray-600 flex-shrink-0" />
                {company.phone}
              </p>
              <p className="flex items-start gap-2">
                <HiOutlineLocationMarker className="w-4 h-4 text-gray-600 flex-shrink-0 mt-0.5" />
                {company.address}
              </p>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4 uppercase tracking-wider">
              Shop
            </h4>
            <ul className="space-y-2.5">
              {SHOP_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <p className="text-xs text-gray-600 font-semibold uppercase tracking-wider mb-2">
                  Categories
                </p>
              </li>
              {categories.slice(0, 4).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.id}`}
                    className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-base">{cat.icon}</span>
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4 uppercase tracking-wider">
              Support
            </h4>
            <ul className="space-y-2.5">
              {SUPPORT_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="font-semibold text-white text-sm mt-8 mb-4 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2.5">
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Newsletter ── */}
        <div className="mt-12 pt-10 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold text-white mb-1">
                Get exclusive deals in your inbox
              </h3>
              <p className="text-sm text-gray-500">
                Join 50,000+ subscribers. No spam, unsubscribe anytime.
              </p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2 w-full md:w-auto"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-72 px-4 py-2.5 rounded-xl text-sm
                  bg-gray-800 border border-gray-700 text-white placeholder-gray-500
                  focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500"
              />
              <button
                type="submit"
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl
                  bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold
                  transition-colors whitespace-nowrap"
              >
                Subscribe
                <HiArrowNarrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-gray-800">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5
          flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          {/* Payment methods */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {data.paymentMethods.map((method) => (
              <span
                key={method}
                className="px-2 py-1 bg-gray-800 rounded text-[10px] font-bold text-gray-500 tracking-wide"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
