# Module 3 Assignment: RevoShop Frontend — Frontend Development Project Milestone

**Module:** Frontend Development
**Covers:** Week 1–6 (HTML, CSS & JavaScript Basics → TypeScript & Tailwind CSS → React Components with Next.js → Next.js App Router & API Integration → Forms, Authentication & Complete Backend Integration → Quality Assurance & Deployment)
**Format:** A deployed Next.js frontend application with source code repository, Playwright E2E test suite, and README documentation

---

## 🧭 Checkpoints

This project is graded progressively across **three bi-weekly checkpoints**, one repository built up incrementally from Week 1 to Week 6. Each checkpoint has its own scoped deliverables and grading rubric; together they cover the full project described below.

| Checkpoint | Week | Focus | Brief |
| --- | --- | --- | --- |
| 1 | Week 1–2 | HTML/CSS/JS fundamentals, TypeScript, Tailwind CSS | [Checkpoint 1: RevoShop Frontend Foundations](module-3-checkpoint-1.md) |
| 2 | Week 3–4 | React components with Next.js, App Router, API integration | [Checkpoint 2: React Components & Next.js App Router](module-3-checkpoint-2.md) |
| 3 | Week 5–6 | Forms, authentication, full backend integration, testing | [Checkpoint 3: Complete RevoShop Frontend](module-3-checkpoint-3.md) |

> This document describes the **final state** of the project; see each checkpoint brief above for what's due and how it's graded at that stage. Live deployment on Vercel is required in the final submission only, not at Checkpoint 3.

---

## 📜 Scenario

You have been hired as a frontend developer to build the online store for **RevoShop**, the fictional e-commerce platform. You will apply your Next.js, TypeScript, and Tailwind CSS skills to build a frontend that integrates with the Flask API you built in the backend module, reinforcing component-based UI architecture, type-safe development, responsive styling, and full client-server integration.

The application will be used by two types of users:

- Customers who browse products, filter by category, and place orders.
- Administrators who manage products, categories, and orders.

All the backend API of the online store is ready to use.

**Expected output:** Your application should be similar in functionality and design to [CaliStore](https://calis-store.vercel.app/) or [Noel's Fake Store](https://noelfakestore.netlify.app/).

> ### ⚠️ Important Notice
>
> The assignments are designed to enhance your problem-solving abilities and reinforce your foundational knowledge in Next.js development. While you may use AI tools for exploration and ideation, ensure you understand the logic and implementation behind your code. Misuse or unethical use of AI, such as plagiarism or blindly copying solutions, will have consequences. Engage actively with the material to ensure that your submissions reflect your own learning and comprehension.
>
> Your journey as a developer is about both the process and the final product. Embrace challenges and take the time to learn!

---

## 📁 Requirements

You are required to implement the following, scoped by user role.

### 🌐 Non Logged-in User

- Can view the home page showing featured products
- Can view the full product listing page with live search by name
- Can filter products by category
- Can view individual product detail page showing name, price, stock, and category
- Can view the categories listing page
- Can see "Login to buy" link on `ProductCard` instead of Add to Cart button
- Can access the registration page (`/register`)
- Can register a new account by submitting username, email, and password — role is always `customer`
- Can access the login page (`/login`)
- Can login with email and password — redirected to `/dashboard` if admin or `/` if customer
- Cannot access `/cart`, `/checkout`, `/orders` — redirected to `/login`
- Cannot access `/dashboard`, `/dashboard/orders`, `/dashboard/categories` — redirected to `/login`

### 🛒 Customer (Logged-in, role: customer)

- Can view all pages available to non logged-in users
- Can see `AddToCartButton` on each `ProductCard` instead of "Login to buy"
- Can add products to cart via `AddToCartButton` on `ProductCard`
- Can view cart at `/cart` showing all items, quantities, subtotals, and total price
- Can remove individual items from cart
- Cart persists across page refreshes via `localStorage`
- Cannot proceed to checkout when cart is empty — button is disabled
- Can proceed to checkout at `/checkout` showing full order summary
- Can confirm order — calls `POST /orders` with all cart items
- On successful order, cart is cleared and redirected to `/orders`
- Can view own orders only at `/orders` — filtered by `currentUser.id`
- Can click an order row to view full order detail at `/orders/[id]` showing product list, quantities, and total price
- Already logged in — redirected away from `/register` and `/login` to `/`
- Can logout — session cleared, redirected to `/login`
- Cannot access `/dashboard`, `/dashboard/orders`, `/dashboard/categories` — redirected to `/`

### 🔐 Admin (Logged-in, role: admin)

**Product Management (`/dashboard`)**

- Can view all products in a management table with Edit and Delete buttons per row
- Can create a new product via `CreateProductForm` inside a modal — submits to `POST /products`
- Can edit an existing product via `EditProductForm` pre-populated from `GET /products/[id]` — submits to `PUT /products/[id]`
- Can delete a product — shown inline confirmation before deletion — calls `DELETE /products/[id]`
- Cannot delete a product that has active orders — backend returns 400 and error message is shown directly

**Category Management (`/dashboard/categories`)**

- Can view all categories in a management table with Edit and Delete buttons per row
- Can create a new category via `CreateCategoryForm` with a single name field inside a modal — submits to `POST /categories`
- Can edit an existing category via `EditCategoryForm` pre-populated with existing name — submits to `PUT /categories/[id]`
- Can delete a category — shown inline confirmation before deletion — calls `DELETE /categories/[id]`
- Cannot delete a category that has linked products — backend returns 400 and error message is shown directly

**Order Management (`/dashboard/orders`)**

- Can view all orders from all users in a read-only table showing order ID, user ID, product list from `order_items`, and total price

---

## 🚀 Deliverables

For this project, you are required to submit:

1. **Deployed Frontend Application** — a live and functional deployment of the RevoShop frontend on Vercel, accessible via a public URL.
2. **Passed E2E Test Suite** — a complete Playwright test suite run against the live Vercel production URL.
3. **Source Code Repository** — a GitHub repository containing the complete Next.js project with a clean folder structure separating pages, components, hooks, context, and lib utilities.
4. **Project Documentation (`README.md`)** including:
   - **Overview of the project** — a brief explanation of what the RevoShop frontend does.
   - **Features implemented** — highlight all implemented pages and major functionality.
   - **Technologies used** — mention Next.js, React, TypeScript, Tailwind CSS, react-hot-toast, Playwright, `next/navigation`, `localStorage` for session persistence, `NEXT_PUBLIC_API_BASE_URL` for environment-based API configuration, and Vercel as the deployment platform.
   - **How to run the project locally** — step-by-step setup instructions to start the application.
   - **How to run the test suite** — instructions for running the Playwright E2E test suite locally.
   - **Screenshots** — browser screenshots demonstrating at least one working view for each major page (home, product listing, product detail, category listing, register, login, and admin dashboard).

---

## ✅ Grading Rubric

You are graded by **checklist**: each criterion is either met or not met. Aim to satisfy every criterion.

> ⚠️ **Re-grading notice:** At the end of Module 3, every skillset's criteria below is re-checked against your final submitted state, **except "HTML, CSS & JavaScript Fundamentals"** — that skillset is graded once, at Checkpoint 1, and is not re-evaluated afterward.

| Skillset | Criteria |
| --- | --- |
| **HTML, CSS & JavaScript Fundamentals** | ☐ Builds the profile page using semantic HTML5 elements (`header`, `main`, `section`, `footer`) instead of generic `div`s. <br> ☐ Contact form uses correct input types with a label for every field. <br> ☐ Page styling correctly applies the box model (margin, border, padding) via CSS selectors. <br> ☐ Uses CSS Grid for a two-dimensional layout in at least one section of the page. <br> ☐ Page layout adapts correctly at a mobile width via media queries/breakpoints. <br> ☐ DOM exercise correctly selects/updates elements, toggles classes, and creates/removes elements on interaction. <br> ☐ Event handlers (click/submit) work correctly, with default form submission prevented. <br> ☐ Array-processing exercise produces correct output using `forEach`, `map`, `filter`, and `reduce`. |
| **TypeScript & Tailwind CSS** | ☐ TypeScript compiles without errors (`tsc` + `tsconfig.json`). <br> ☐ Interfaces/type aliases correctly model product-like data, including a union type for a multi-shape value. <br> ☐ Nested objects and arrays are typed correctly (e.g. an array of typed product objects). <br> ☐ Tailwind CSS utility classes are applied instead of custom CSS. <br> ☐ Layout is responsive and mobile-first using Tailwind breakpoints. <br> ☐ Typed data is correctly mapped to conditional Tailwind class strings. <br> ☐ Interactive product catalog exercise renders from typed data with working live search and at least one interactive state update. |
| **React Components with Next.js Environment** | ☐ `npm run dev` runs the scaffolded Next.js project without errors. <br> ☐ `Header`, `Footer`, and `ProductCard` exist as typed functional components in `components/`. <br> ☐ Product catalog page composes only `<Header />`, `<ProductGrid />`, and `<Footer />`. <br> ☐ `ProductCardProps` interface is defined, with optional props using destructuring defaults. <br> ☐ `Card` wrapper component is built and reused. <br> ☐ Quantity counter on `ProductCard` increments/decrements correctly. <br> ☐ `ProductCard` renders different button styling/text for in-stock vs out-of-stock. <br> ☐ `SearchBar` filters the rendered product list live as the user types. <br> ☐ Add to Cart correctly updates cart state immutably, with the cart summary showing the correct item count and total. <br> ☐ `AddProductForm` validates input and correctly appends new products to the rendered list. |
| **Next.js App Router and API Integration** | ☐ All routes exist as `page.tsx` files under the correct `app/` folder structure. <br> ☐ Root layout renders `<Header />`/`<Footer />` on every page, with a nested `app/products/layout.tsx`. <br> ☐ Navigating between `/products` and `/products/[id]` keeps the layout mounted without a visible re-render. <br> ☐ Navigation bar correctly highlights the active route. <br> ☐ Search updates the URL query and the products page reflects the current search value. <br> ☐ Code uses `process.env.NEXT_PUBLIC_API_BASE_URL` (and `API_SECRET_KEY` where applicable) instead of hardcoded values, with a `.env.example` listing the placeholder keys and `.env` excluded via `.gitignore`. <br> ☐ Browser tab title is set per route, with the product detail page showing a dynamic title based on the product. <br> ☐ Home, products, categories, and orders pages render real data fetched from the API. <br> ☐ `loading.tsx` and `error.tsx` correctly show a skeleton and a friendly error UI on their respective routes. <br> ☐ Category filter and search work together, correctly refetching filtered results from the API. |
| **Forms, Authentication, and Complete Backend Integration** | ☐ `CreateProductForm` submits and the new product appears in the product table. <br> ☐ Cart page shows a table with items, quantities, totals, a remove button per row, an empty state, and a disabled checkout button when empty. <br> ☐ Checkout page confirms an order, clears the cart, and redirects to `/orders`. <br> ☐ `CreateCategoryForm` validates the name field and creates a new category. <br> ☐ `RegisterForm` validates all fields and a successful registration logs the user in and redirects. <br> ☐ Header shows the logged-in username and persists it across a page refresh. <br> ☐ `LoginForm` logs in and redirects correctly, showing an error message on invalid credentials. <br> ☐ Protected/admin-only pages correctly redirect unauthorized or logged-out users. <br> ☐ Full product CRUD works in the dashboard, including a visible error when deleting a product with active orders. <br> ☐ Toast notifications show on success and error for CRUD and cart actions. |
| **Quality Assurance & Deployment** | ☐ Playwright test suite runs and passes locally, covering the registration/login flow. <br> ☐ End-to-end test covers the full browsing journey (products list → add to cart → checkout). <br> ☐ End-to-end test covers the full admin CRUD dashboard journey (create, edit, delete). <br> ☐ Application is successfully deployed to Vercel and is live and functional. <br> ☐ Playwright E2E test suite passes against the live Vercel production URL. |

---

## 💡 Tips for Success

- **Design your component tree first.** Decide which pieces are Server Components and which need `"use client"` before you start wiring state.
- **Build incrementally.** Get one route fully working end-to-end — fetch, render, loading, and error states — before moving to the next.
- **Type as you go.** Define interfaces for props and API responses as soon as you introduce them, not retroactively.
- **Test as you go.** Write a Playwright test for a flow right after you build it, not all at once at the end.
- **Keep secrets out of source control from day one.** Set up `.env.local` and `.gitignore` early rather than retrofitting them before deployment.
- **Deploy early, deploy often.** Don't wait until everything is "done" locally to attempt your first Vercel deployment — surface environment issues early.

> 🚀 This project brings together everything from Module 3 — components, routing, API integration, authentication, testing, and deployment — into one real-world frontend application. Good luck!
