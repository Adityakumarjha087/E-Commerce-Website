# Shopkart

**Live store: https://e-commerce-website-flax-seven.vercel.app**

A small storefront for clothing, jewellery and electronics built with React 19, Redux Toolkit, React Router 7,
Tailwind CSS and Vite. Products come from the public Fake Store API; accounts use the
[Shopkart API](https://github.com/Adityakumarjha087/E-Commerce-Backend-Website) (Express + MongoDB on Render);
checkout uses PayPal.

See [WORKFLOW.md](WORKFLOW.md) for the architecture, data flow and deployment.

## Screenshots

| Light theme | Dark theme |
| --- | --- |
| ![Home page in the light theme](docs/screenshots/desktop-light.png) | ![Home page in the dark theme](docs/screenshots/desktop-dark.png) |
| ![Product list in the light theme](docs/screenshots/inner-light.png) | ![Product list in the dark theme](docs/screenshots/inner-dark.png) |

<img src="docs/screenshots/mobile-light.png" alt="Home page on a 390px wide phone" width="260" />

## Features

- Colour-coded categories, product search, sorting, rating and price filters kept in the URL
- Product pages, wishlist and a cart drawer, both saved in the browser
- Sign up and sign in against the Shopkart API (JWT)
- PayPal checkout for signed-in users
- Light (white and green) and dark (true black) themes with a header toggle, saved per browser and defaulting to
  the system setting
- Responsive from 360px phones to wide desktops; respects reduced-motion settings

## Getting started

```bash
npm ci
npm run dev        # http://localhost:5173
npm run lint
npm run build      # production build into dist/
npm run preview
```

### Environment variables

| Name | Purpose |
| --- | --- |
| `VITE_API_URL` | Base URL of the Shopkart API (production value in `.env.production`) |
| `VITE_PAYPAL_CLIENT_ID` | PayPal client ID for the checkout buttons |

The `backend/` folder holds a copy of the API server; see its README to run it locally.

## Deployment

The Vercel project is connected to this repository and deploys `main` automatically (`vercel.json`).

## License

MIT, see [LICENSE](LICENSE).
