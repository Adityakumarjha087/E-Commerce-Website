# How Shopkart works

## Architecture overview

Shopkart is a React 19 single-page store built with Vite 7, Redux Toolkit, React Router 7 and Tailwind CSS 3.

- **Catalogue**: products are read in the browser from the public Fake Store API (`https://fakestoreapi.com/products`).
- **Accounts**: sign-up, sign-in and "who am I" go to an Express API backed by MongoDB. The live frontend calls the
  API deployed on Render at `https://e-commerce-backend-website.onrender.com` (set by `VITE_API_URL` in
  `.env.production`). The same server code lives in `backend/` here and in the separate
  `E-Commerce-Backend-Website` repository.
- **Payments**: checkout uses PayPal Smart Buttons (`@paypal/react-paypal-js`) in the browser. The backend also
  exposes `/api/payment/orders` and `/api/payment/capture/:orderID`, but the current checkout creates and captures
  the order client-side.
- **Cart, wishlist, theme and login token** are kept in `localStorage`.

```mermaid
flowchart LR
  U[Browser] -->|static files| V[Vercel: dist/]
  U -->|GET /products| F[Fake Store API]
  U -->|POST /api/auth/register, /api/auth/login<br/>GET /api/auth/user| R[Express API on Render]
  R --> M[(MongoDB: users)]
  U -->|PayPal Smart Buttons| P[PayPal]
  U <-->|cart, wishlist, token, theme| L[(localStorage)]
```

## Main components

| Path | Responsibility |
| --- | --- |
| `src/main.jsx`, `src/App.jsx` | Redux provider, router, routes, page transitions, cart drawer, toasts, light-theme background glow. |
| `src/store/slices/productsSlice.js` | Fetches the catalogue from Fake Store API. |
| `src/store/slices/cartSlice.js`, `wishlistSlice.js` | Cart and wishlist state, saved to `localStorage` by `store.js`. |
| `src/contexts/AuthContext.jsx` | Register, login, logout and session restore against the API; stores the JWT. |
| `src/contexts/ThemeContext.jsx`, `src/components/ui/ThemeToggle.jsx` | Dark/light theme state and the sun/moon toggle in the header. `index.html` applies the saved or OS theme before first paint. |
| `src/lib/catalog.js` | Category definitions (slug, label, colour), money formatting and short titles. |
| `src/pages/` | Home, Products (filters and search in the URL), ProductDetails, Cart, Wishlist, Checkout (protected), NotFound. |
| `src/components/` | Layout (navbar, search dialog, footer), home sections, product cards and grid, cart drawer, auth forms. |
| `src/index.css`, `tailwind.config.cjs` | Theme colour variables (`--paper`, `--surface`, `--ink`, `--muted`, `--line`, `--accent`, `--tile`) and shared component classes. |
| `backend/src/server.js` | Express app: CORS, health check, auth routes, PayPal order routes, MongoDB connection with retry. |
| `backend/src/routes/auth.js`, `middleware/auth.js`, `models/User.js` | Register/login/user endpoints, JWT check, user schema with bcrypt-hashed passwords. |

## Data model

MongoDB holds one collection, `users`: `email` (unique, lower-cased), `password` (bcrypt hash), `name`,
`createdAt`. Products are not stored; they come from Fake Store API. Orders are not stored.

## Theming

`darkMode: 'class'` in Tailwind. Colours are CSS variables in `src/index.css`: the light theme is white with mint
surfaces and green accents, with raised cards, a hover lift and tilt on product cards and a slowly drifting green
glow behind the page; the dark theme is true black with `#111` surfaces, `#262626` lines and emerald accents.
Category colours (pastel blocks) are the same in both themes. `prefers-reduced-motion` disables the animations.

## External services

- Vercel (frontend hosting), Render (API), MongoDB Atlas (users), Fake Store API (products), PayPal (payments),
  Google Fonts.

## Local setup

```bash
npm ci
npm run dev                      # frontend on http://localhost:5173

cd backend
npm ci
cp .env.example .env             # then fill in the values
npm run dev                      # API on http://localhost:5000
```

For local sign-in point the frontend at the local API with `VITE_API_URL=http://localhost:5000` in `.env.local`.

## Tests and checks

There is no automated test suite in this repository. Before pushing run:

```bash
npm run lint
npm run build
```

## Deployment

- **Frontend**: Vercel project `e-commerce-website`, connected to this repository; pushes to `main` build with
  `npm run build` (`vercel.json`, static build of `dist/`, SPA fallback to `index.html`). Live at
  https://e-commerce-website-flax-seven.vercel.app.
- **API**: Render web service at https://e-commerce-backend-website.onrender.com (free instance, sleeps when idle;
  the first request can take about a minute). Health check: `GET /api/health`.

## Environment variables

Frontend (build time): `VITE_API_URL`, `VITE_PAYPAL_CLIENT_ID`.

Backend: `PORT`, `NODE_ENV`, `MONGO_URI`, `JWT_SECRET`, `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`.
