# 🌿 Twacha Frontend — Setup Guide

React + Vite frontend for the Twacha D2C Skincare platform.

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- Twacha Backend running on `http://localhost:5000` (see `twacha-backend` setup guide)

---

## 1. Install dependencies

```bash
cd twacha-frontend
npm install
```

---

## 2. Configure environment

The `.env` file is already included with the correct default:

```env
VITE_API_URL=http://localhost:5000/api
```

If your backend runs on a different port, update this value.

---

## 3. Start the dev server

```bash
npm run dev
```

App will run at: **http://localhost:5173**

> Make sure the backend is running first (`npm run dev` inside `twacha-backend`).

---

## 4. Build for production

```bash
npm run build
```

Output goes to the `dist/` folder.

---

## Project Structure

```
twacha-frontend/
├── public/
├── src/
│   ├── main.jsx                  ← React entry point
│   ├── App.jsx                   ← Root component, routing & cart state
│   ├── api/
│   │   └── index.js              ← All API call functions
│   ├── components/
│   │   ├── Nav.jsx               ← Sticky navigation bar
│   │   ├── Footer.jsx            ← Footer with hidden admin link
│   │   ├── ProductCard.jsx       ← Reusable product card
│   │   ├── CartDrawer.jsx        ← Slide-in cart drawer
│   │   └── StarRating.jsx        ← Star rating display
│   ├── hooks/
│   │   └── useCart.js            ← Cart state and helpers
│   ├── pages/
│   │   ├── HomePage.jsx          ← Landing page
│   │   ├── CategoriesPage.jsx    ← Shop by category with filters
│   │   ├── ProductDetail.jsx     ← Product detail page (PDP)
│   │   ├── CartPage.jsx          ← Full cart page
│   │   ├── CheckoutPage.jsx      ← Single-page checkout
│   │   └── ConfirmationPage.jsx  ← Order confirmation
│   └── styles/
│       └── global.css            ← CSS variables + shared classes
├── .env
├── index.html
├── package.json
└── vite.config.js
```

---

## Pages & Navigation

| Page | Trigger |
|---|---|
| Home | Logo click or direct |
| Categories | "Shop" nav link or "Browse Categories" CTA |
| Product Detail | Click any product card |
| Cart | "View Full Cart" in drawer |
| Checkout | "Proceed to Checkout" from cart/drawer |
| Confirmation | After placing order |
| Admin | Hidden "Admin" link in footer (bottom right) |

---

## API Integration

All API calls are centralised in `src/api/index.js`.

| Function | Endpoint | Used in |
|---|---|---|
| `getCategories()` | `GET /api/categories` | HomePage, CategoriesPage |
| `getProductsByCategory(catId)` | `GET /api/products?category=X` | CategoriesPage, ProductDetail |
| `getProductById(id)` | `GET /api/products/:id` | ProductDetail |

---

## Key Features

- **API-first** — all data fetched live from the backend
- **Skeleton loading** — pulsing placeholder cards while data loads
- **Error states** — friendly error message + retry button if API is down
- **Cart drawer** — slides in from the right on "Add to Cart"
- **Free shipping nudge** — shows remaining amount needed for free delivery
- **Form validation** — required fields, phone (10 digits), email, pincode (6 digits)
- **Order confirmation** — visual delivery timeline with estimated date
- **Hidden admin link** — small "Admin" text in footer bottom-right

---

## Next Steps (Iteration 7)

- Build the Admin Dashboard (connected to live MongoDB via the backend)
- Add JWT authentication for admin routes
- Wire checkout to `POST /api/orders` to persist orders in DB
