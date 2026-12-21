# Module 3 Checkpoint 2: RevoShop React Components & Next.js App Router

**Module:** Frontend Development
**Checkpoint:** 2 of 3 — **Week 4** (previous: Week 2 · next: Week 6)
**Covers:** Week 3 (React Components with Next.js Environment) + Week 4 (Next.js App Router and API Integration)
**Format:** A running local Next.js application connected to the RevoShop Flask API, submitted as a GitHub repository

---

## 📜 Scenario

With HTML, CSS, JavaScript, TypeScript, and Tailwind fundamentals validated in Checkpoint 1, it's time to start the actual RevoShop frontend. This checkpoint scaffolds the Next.js project, builds the core reusable components (`Header`, `Footer`, `ProductCard`, forms), and wires up file-based routing with live data fetched from the Flask API you built in Module 2.

---

## 📁 Scope for This Checkpoint

- A scaffolded Next.js project with a component tree: `page.tsx` renders `<Header />`, `<ProductGrid />` / page content, and `<Footer />`.
- Reusable, typed components — `ProductCard` with a `ProductCardProps` interface, optional props with default values, a `Card` wrapper, a quantity counter, and conditional rendering for stock state.
- A controlled `SearchBar` and `AddProductForm` with client-side validation, plus the interactive product catalog exercise wiring search, "Add to Cart", and cart summary together with immutable state updates.
- All routes as `page.tsx` files under `app/`, a root `app/layout.tsx` wrapping every page with `<Header />` and `<Footer />`, and a nested `app/products/layout.tsx`.
- A navigation bar with active-route styling via `usePathname()`, and search-by-URL via `router.push()` / `useSearchParams()`.
- `NEXT_PUBLIC_API_BASE_URL` configured in `.env.local`, metadata exports (including `generateMetadata` for the product detail page), and Server Component data fetching for products, categories, and orders with `loading.tsx` / `error.tsx` on every fetching route.

> Forms only need to be wired to local component state at this stage — real `POST`/`PUT`/`DELETE` calls to the Flask API, authentication, and the cart/checkout flow are the focus of Checkpoint 3.

---

## 🚀 Deliverables

> **Read this first.** This is exactly what you need to hand in for this checkpoint.

1. **GitHub Repository** containing:
   - A Next.js project scaffolded with `create-next-app`, running `npm run dev` without errors.
   - A `components/` folder with at least `Header`, `Footer`, `ProductCard`, `Card`, `SearchBar`, and `AddProductForm`, all in TypeScript.
   - An `app/` folder with routes for home, `/products`, `/products/[id]`, `/categories`, and `/orders`, each fetching live data from your Module 2 Flask API in a Server Component.
   - A clean folder structure separating components, routes, and utilities, with a commit history showing incremental progress (scaffold → components → routing → API integration).
2. **Local demo evidence** — screenshots or a short recording showing, running locally: the home page rendering 5 real products fetched from the API, live search and category filtering on `/products`, a product detail page with a dynamic page title, active-route highlighting in the nav, and the `loading.tsx` / `error.tsx` states triggered (e.g. by throttling the network or stopping the API).

---

## ✅ Grading Rubric

| Skillset | Criteria |
| --- | --- |
| **React Components with Next.js Environment** | ☐ `npm run dev` runs the scaffolded Next.js project without errors. <br> ☐ `Header`, `Footer`, and `ProductCard` exist as typed functional components in `components/`. <br> ☐ Product catalog page composes only `<Header />`, `<ProductGrid />`, and `<Footer />`. <br> ☐ `ProductCardProps` interface is defined, with optional props using destructuring defaults. <br> ☐ `Card` wrapper component is built and reused. <br> ☐ Quantity counter on `ProductCard` increments/decrements correctly. <br> ☐ `ProductCard` renders different button styling/text for in-stock vs out-of-stock. <br> ☐ `SearchBar` filters the rendered product list live as the user types. <br> ☐ Add to Cart correctly updates cart state immutably, with the cart summary showing the correct item count and total. <br> ☐ `AddProductForm` validates input and correctly appends new products to the rendered list. |
| **Next.js App Router and API Integration** | ☐ All routes exist as `page.tsx` files under the correct `app/` folder structure. <br> ☐ Root layout renders `<Header />`/`<Footer />` on every page, with a nested `app/products/layout.tsx`. <br> ☐ Navigating between `/products` and `/products/[id]` keeps the layout mounted without a visible re-render. <br> ☐ Navigation bar correctly highlights the active route. <br> ☐ Search updates the URL query and the products page reflects the current search value. <br> ☐ Code uses `process.env.NEXT_PUBLIC_API_BASE_URL` (and `API_SECRET_KEY` where applicable) instead of hardcoded values, with a `.env.example` listing the placeholder keys and `.env` excluded via `.gitignore`. <br> ☐ Browser tab title is set per route, with the product detail page showing a dynamic title based on the product. <br> ☐ Home, products, categories, and orders pages render real data fetched from the API. <br> ☐ `loading.tsx` and `error.tsx` correctly show a skeleton and a friendly error UI on their respective routes. <br> ☐ Category filter and search work together, correctly refetching filtered results from the API. |

---

## 💡 Tips for Success

- **Reuse the typed product shape from Checkpoint 1.** Your `ProductCardProps` interface should feel familiar.
- **Build one route fully end-to-end** — fetch, render, loading, and error — before moving to the next.
- **Keep your Module 2 Flask API running (or redeployed).** This checkpoint depends on real data, not mocks.
- **Verify the nested layout truly doesn't re-render** by watching for console logs or React DevTools highlights when navigating between `/products` and `/products/[id]`.
