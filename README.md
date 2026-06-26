# 🛍️ NexMart — Modern E-Commerce Frontend

A full-featured, production-ready e-commerce frontend built with **React 18 + Vite + Tailwind CSS**, architected for a MERN stack backend with an admin panel.

---

## 🚀 Quick Start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # Production build → /dist
npm run preview   # Preview production build
```

---

## 📁 Project Structure

```
src/
├── App.jsx                          # Root component — applies dark class, renders shell
├── main.jsx                         # Entry point + providers + React Router v7 flags
├── index.css                        # Tailwind directives, global styles, skeleton animation
│
├── routes/
│   └── index.jsx                    # ⭐ All app routes in one place — add new pages here
│
├── data/
│   └── sampleData.json              # ⭐ Static data store (swap each field with API calls)
│                                    #    company, banners, categories, promotions, products,
│                                    #    testimonials, shipping, paymentMethods, couponCodes
│
├── context/                         # Global React state (localStorage-persisted)
│   ├── ThemeContext.jsx              # Dark/light — defaults to browser prefers-color-scheme
│   ├── CartContext.jsx               # Cart items, add/remove/update qty, totals, savings
│   └── WishlistContext.jsx           # Saved products toggle + isWishlisted() helper
│
├── hooks/
│   └── useToast.js                  # Event-bus toast system (no prop drilling)
│
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx               # Sticky nav: logo, links (independent active state),
│   │   │                            # search, sun/moon toggle, wishlist badge, cart badge
│   │   └── Footer.jsx               # Always-dark footer: links, socials, newsletter, payments
│   │
│   ├── home/                        # Sections assembled in HomePage only
│   │   ├── HeroSection.jsx          # Split-layout carousel (text left / image right)
│   │   │                            # auto-play, dots, prev/next, progress bar
│   │   ├── CategoriesSection.jsx    # 8-tile category grid → /category/:id
│   │   ├── PromotionsSection.jsx    # 3-col promo cards with segmented countdown timers
│   │   ├── ProductsSection.jsx      # Best-sellers, category tabs, load-more
│   │   └── TestimonialsSection.jsx  # 6 review cards + stat strip (120K+ customers etc.)
│   │
│   ├── product/
│   │   └── ProductCard.jsx          # Universal card: image zoom, wishlist heart,
│   │                                # slide-up add-to-cart, price, stars, low-stock
│   │
│   └── ui/                          # Reusable atoms
│       ├── SiteLoader.jsx           # Fullscreen intro animation (once per session)
│       ├── SkeletonCard.jsx         # Shimmer placeholder matching ProductCard
│       ├── StarRating.jsx           # react-icons filled/empty stars
│       ├── Badge.jsx                # Coloured pill component
│       ├── Toast.jsx                # Slide-in notifications (success/error/info)
│       └── ScrollToTop.jsx          # Floating ↑ button after 300px scroll
│
└── pages/
    ├── HomePage.jsx                 # Assembles all home sections
    ├── ProductsPage.jsx             # Full catalog: search, sidebar filters, sort, pagination
    ├── ProductDetailPage.jsx        # Gallery, tabs (desc/specs/reviews), related products
    ├── CategoryPage.jsx             # Category hero + filtered grid + other categories strip
    ├── CartPage.jsx                 # Line items, coupon codes, order summary (crash-safe)
    ├── WishlistPage.jsx             # Saved products, move-to-cart
    ├── CheckoutPage.jsx             # 3-step wizard + order confirmation
    └── NotFoundPage.jsx             # Animated 404
```

---

## ✨ Features Fixed & Included

| #   | Feature                                                            | Status |
| --- | ------------------------------------------------------------------ | ------ |
| 1   | Dark mode defaults to browser preference, persists to localStorage | ✅     |
| 2   | Theme toggle uses react-icons sun ☀️ / moon 🌙 (black/white)       | ✅     |
| 3   | Footer always-dark (explicit color classes, not dark: variants)    | ✅     |
| 4   | Hero carousel — split layout, left text / right image, auto-play   | ✅     |
| 5   | Shop by Category links to /category/:id (working routes)           | ✅     |
| 6   | Testimonials — 6 real cards + 4 stat counters                      | ✅     |
| 7   | Navbar active links — each link independent, no multi-highlight    | ✅     |
| 8   | Cart crash fix — shipping cost only calculated when cart has items | ✅     |
| 9   | Routes in `src/routes/index.jsx` — single source of truth          | ✅     |
| 10  | React Router v7 future flags — suppresses console warning          | ✅     |
| 11  | react-icons used throughout (HiOutline\*, FaInstagram, etc.)       | ✅     |

---

## 🔌 Connecting to Your MERN Backend

### Step 1 — Install Axios

```bash
npm install axios
```

### Step 2 — Create API service

```js
// src/services/api.js
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 10000,
});

// Attach auth token if present
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("nexmart-token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Storefront endpoints ──
export const getProducts = (params) => API.get("/products", { params });
export const getProductById = (id) => API.get(`/products/${id}`);
export const getCategories = () => API.get("/categories");
export const getPromotions = () => API.get("/promotions");
export const getBanners = () => API.get("/banners");
export const getSiteSettings = () => API.get("/settings"); // company info, slogan, logo
export const getTestimonials = () => API.get("/testimonials");

// ── Cart / Orders ──
export const createOrder = (payload) => API.post("/orders", payload);
export const getOrder = (id) => API.get(`/orders/${id}`);

// ── Coupons ──
export const validateCoupon = (code) => API.post("/coupons/validate", { code });

// ── Auth ──
export const loginUser = (creds) => API.post("/auth/login", creds);
export const registerUser = (data) => API.post("/auth/register", data);
export const getMe = () => API.get("/auth/me");
```

### Step 3 — Replace static imports in components

```jsx
// BEFORE (static JSON)
import data from "../data/sampleData.json";
const { products } = data;

// AFTER (API-driven)
import { useState, useEffect } from "react";
import { getProducts } from "../services/api";

const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  getProducts({ limit: 24 })
    .then((res) => setProducts(res.data.products))
    .finally(() => setLoading(false));
}, []);
```

### Step 4 — Add env variable

```bash
# .env
VITE_API_URL=https://your-api.com/api
```

---

## 🖥️ Backend API — What to Build on the Server

These are all the endpoints the frontend needs. Build these in Express + MongoDB.

### 📦 Products

| Method | Endpoint            | Notes                                                                                                                     |
| ------ | ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| GET    | `/api/products`     | Query params: `?category=electronics&sort=popular&q=sony&page=1&limit=8&minPrice=50&maxPrice=500&onSale=true&minRating=4` |
| GET    | `/api/products/:id` | Full product with reviews array                                                                                           |
| POST   | `/api/products`     | Admin only                                                                                                                |
| PUT    | `/api/products/:id` | Admin only                                                                                                                |
| DELETE | `/api/products/:id` | Admin only                                                                                                                |

**Product schema fields to include:**

```
id, title, category, price, originalPrice, discount, images[], rating,
reviewCount, sold, stock, badge, tags[], description, specs{}, reviews[]
```

### 🗂️ Categories

| Method | Endpoint              | Notes                                |
| ------ | --------------------- | ------------------------------------ |
| GET    | `/api/categories`     | Returns id, name, icon, image, count |
| POST   | `/api/categories`     | Admin only                           |
| PUT    | `/api/categories/:id` | Admin only                           |
| DELETE | `/api/categories/:id` | Admin only                           |

### 🎠 Banners (Hero Carousel)

| Method | Endpoint           | Notes                                         |
| ------ | ------------------ | --------------------------------------------- |
| GET    | `/api/banners`     | Returns active banners sorted by order        |
| POST   | `/api/banners`     | Admin: create banner, upload image            |
| PUT    | `/api/banners/:id` | Admin: edit title, subtitle, CTA, bg gradient |
| DELETE | `/api/banners/:id` | Admin only                                    |

### 🔥 Promotions

| Method | Endpoint              | Notes                                   |
| ------ | --------------------- | --------------------------------------- |
| GET    | `/api/promotions`     | Returns active promos with expires date |
| POST   | `/api/promotions`     | Admin only                              |
| PUT    | `/api/promotions/:id` | Admin: update discount %, expiry, image |
| DELETE | `/api/promotions/:id` | Admin only                              |

### 🎟️ Coupons

| Method | Endpoint                | Notes                                          |
| ------ | ----------------------- | ---------------------------------------------- |
| POST   | `/api/coupons/validate` | Body: `{ code, cartTotal }` → returns discount |
| GET    | `/api/coupons`          | Admin: list all codes                          |
| POST   | `/api/coupons`          | Admin: create coupon                           |
| DELETE | `/api/coupons/:id`      | Admin only                                     |

### 📋 Orders

| Method | Endpoint                 | Notes                                                |
| ------ | ------------------------ | ---------------------------------------------------- |
| POST   | `/api/orders`            | Create order (body: items, shipping, payment, total) |
| GET    | `/api/orders/:id`        | Get order by ID                                      |
| GET    | `/api/orders`            | Admin: list all orders                               |
| PUT    | `/api/orders/:id/status` | Admin: update order status                           |

### ⭐ Reviews

| Method | Endpoint                    | Notes         |
| ------ | --------------------------- | ------------- |
| POST   | `/api/products/:id/reviews` | Auth required |
| DELETE | `/api/reviews/:id`          | Admin only    |

### ⚙️ Site Settings (Admin Panel Controls)

This single endpoint powers the admin panel's "General Settings" section.

| Method | Endpoint             | Notes                                     |
| ------ | -------------------- | ----------------------------------------- |
| GET    | `/api/settings`      | Returns full company object + site config |
| PUT    | `/api/settings`      | Admin only — update any setting           |
| POST   | `/api/settings/logo` | Admin: upload logo (multipart/form-data)  |

**Settings schema to store in MongoDB:**

```js
{
  company: {
    name: "NexMart",
    tagline: "Shop the Future, Today.",
    description: "...",
    email: "hello@nexmart.com",
    phone: "...",
    address: "...",
    logoUrl: "https://cdn.../logo.png",   // uploaded via admin
    socials: { instagram, twitter, facebook, youtube }
  },
  policies: {
    returns: "30-day hassle-free returns",
    shipping: "Free shipping on orders over $50",
    support:  "24/7 customer support"
  },
  shipping: {
    standard: { name, days, price, freeOver },
    express:  { name, days, price },
    overnight:{ name, days, price }
  },
  paymentMethods: ["Visa", "Mastercard", ...],
  freeShippingThreshold: 50,
  currency: "USD",
  maintenanceMode: false
}
```

### 💬 Testimonials

| Method | Endpoint                | Notes                         |
| ------ | ----------------------- | ----------------------------- |
| GET    | `/api/testimonials`     | Returns approved testimonials |
| POST   | `/api/testimonials`     | Admin: add manually           |
| PUT    | `/api/testimonials/:id` | Admin: approve/hide           |
| DELETE | `/api/testimonials/:id` | Admin only                    |

---

## 🔐 Admin Panel — What It Should Manage

Build a separate admin frontend (React or Next.js) at `/admin` or a subdomain.

### Admin panel feature list:

| Section             | What Admin Can Do                                                   |
| ------------------- | ------------------------------------------------------------------- |
| **Dashboard**       | Sales overview, recent orders, low-stock alerts, revenue chart      |
| **Products**        | Add / edit / delete products, upload multiple images, set stock     |
| **Categories**      | Add / rename / reorder / delete categories, upload category image   |
| **Banners**         | Upload hero banner images, set title/subtitle/CTA/gradient, reorder |
| **Promotions**      | Create promo cards, set discount %, expiry date, upload image       |
| **Coupon Codes**    | Create codes (percent/flat), set min order, expiry, usage limit     |
| **Orders**          | View all orders, update status (Processing → Shipped → Delivered)   |
| **Customers**       | View customer list, order history per customer                      |
| **Reviews**         | Approve/hide/delete product reviews                                 |
| **Testimonials**    | Add/edit/hide homepage testimonials                                 |
| **Site Settings**   | Upload logo, change company name/tagline/description/contact info   |
| **Shipping**        | Update shipping option names, prices, and free-shipping threshold   |
| **Payment Methods** | Toggle which payment methods are shown at checkout                  |

### Protect admin routes with middleware:

```js
// server/middleware/adminOnly.js
module.exports = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
};
```

---

## 🎨 Customisation Without Code Changes

Once your backend is live, the admin can change all of the below **without touching any code:**

- ✅ Company name, tagline, description, contact info
- ✅ Logo image
- ✅ Hero banner slides (images, text, CTAs, gradient)
- ✅ Promotion cards (discount %, images, expiry dates)
- ✅ All product listings (add/edit/remove, stock levels, prices)
- ✅ Categories (names, images, icons)
- ✅ Coupon codes (create/disable)
- ✅ Shipping prices and free-shipping threshold
- ✅ Homepage testimonials
- ✅ Payment methods shown at checkout

---

## 🧱 Tech Stack

| Layer                  | Technology                                   |
| ---------------------- | -------------------------------------------- |
| Frontend               | React 18, Vite 5, Tailwind CSS 3             |
| Routing                | React Router 6 (v7 future flags enabled)     |
| Icons                  | react-icons (HeroIcons + FontAwesome)        |
| State                  | React Context + localStorage persistence     |
| Backend (planned)      | Node.js, Express, MongoDB, Mongoose          |
| Auth (planned)         | JWT + bcrypt                                 |
| File uploads (planned) | Multer + Cloudinary or AWS S3                |
| Deployment             | Vercel (frontend) + Railway/Render (backend) |
#   n e x m a r t - f r o n t e n d  
 