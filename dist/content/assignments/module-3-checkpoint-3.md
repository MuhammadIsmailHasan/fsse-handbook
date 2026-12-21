# Module 3 Checkpoint 3: Complete RevoShop Frontend

**Module:** Frontend Development
**Checkpoint:** 3 of 3 — **Week 6** (previous: Week 4 · final checkpoint)
**Covers:** Week 5 (Forms, Authentication, and Complete Backend Integration) + Week 6 (Quality Assurance & Deployment)
**Format:** A complete Next.js frontend application that runs locally, with source code repository, Playwright E2E test suite, and README documentation

> ℹ️ This is the final checkpoint of the RevoShop frontend project. It builds directly on your Checkpoint 1 (foundations) and Checkpoint 2 (components + routing) work, completing it into one full frontend application integrated with your Module 2 Flask API.

---

## 📁 Requirements

You are required to complete the following, building on the components and routes from Checkpoint 2.

### 🛒 Customer (Logged-in, role: customer)

- Can register (`/register`) and login (`/login`) — redirected to `/dashboard` if admin or `/` if customer
- Can add products to cart via `AddToCartButton`, view `/cart`, remove items, and see the cart persist across refreshes via `localStorage`
- Cannot proceed to checkout when cart is empty — button is disabled
- Can complete checkout at `/checkout`, confirming an order via `POST /orders` — cart is cleared and redirected to `/orders`
- Can view own orders at `/orders` and order detail at `/orders/[id]`
- Cannot access `/dashboard`, `/dashboard/orders`, `/dashboard/categories` — redirected to `/`

### 🔐 Admin (Logged-in, role: admin)

- Full product CRUD at `/dashboard` via `CreateProductForm` / `EditProductForm`, with a deletion guard when active orders exist
- Full category CRUD at `/dashboard/categories`, with a deletion guard when linked products exist
- Read-only order overview at `/dashboard/orders` across all users

> 💡 See the full [Module 3 Assignment](module-3-assignment.md) for the complete role-by-role requirements — this checkpoint is where the remaining logged-out/customer/admin behavior gets built and tested.

---

## 🚀 Deliverables

> **Read this first.** This is exactly what you need to hand in for this checkpoint. You build and test the app locally here.
>
> 📌 **Live deployment comes later.** You do not need to deploy to Vercel for Checkpoint 3. In your **final Module 3 submission** (see the [Module 3 Assignment](module-3-assignment.md)), the app must be deployed live on Vercel with a public URL, and the Playwright E2E suite must pass against that live URL.

1. **Working Frontend Application**: the complete RevoShop frontend running locally against your Flask API.
2. **Passed E2E Test Suite**: a complete Playwright test suite that passes when run locally.
3. **Source Code Repository** — your Checkpoint 2 GitHub repository, now complete, with:
   - A clean folder structure separating pages, components, hooks, context, and lib utilities.
   - A meaningful commit history reflecting your development progress across forms, authentication, and testing.
4. **Project Documentation (`README.md`)** including:
   - **Overview** — a brief explanation of what the RevoShop frontend does.
   - **Features implemented** — highlight all implemented pages and major functionality.
   - **Technologies used** — Next.js, React, TypeScript, Tailwind CSS, react-hot-toast, Playwright, `next/navigation`, `localStorage` for session persistence, and `NEXT_PUBLIC_API_BASE_URL`.
   - **How to run the project locally** and **how to run the test suite** — step-by-step setup and Playwright instructions.
   - **Screenshots** — at least one working view for each major page (home, product listing, product detail, category listing, register, login, and admin dashboard).

---

## ✅ Grading Rubric

| Skillset | Criteria |
| --- | --- |
| **Forms, Authentication, and Complete Backend Integration** | ☐ `CreateProductForm` submits and the new product appears in the product table. <br> ☐ Cart page shows a table with items, quantities, totals, a remove button per row, an empty state, and a disabled checkout button when empty. <br> ☐ Checkout page confirms an order, clears the cart, and redirects to `/orders`. <br> ☐ `CreateCategoryForm` validates the name field and creates a new category. <br> ☐ `RegisterForm` validates all fields and a successful registration logs the user in and redirects. <br> ☐ Header shows the logged-in username and persists it across a page refresh. <br> ☐ `LoginForm` logs in and redirects correctly, showing an error message on invalid credentials. <br> ☐ Protected/admin-only pages correctly redirect unauthorized or logged-out users. <br> ☐ Full product CRUD works in the dashboard, including a visible error when deleting a product with active orders. <br> ☐ Toast notifications show on success and error for CRUD and cart actions. |
| **Quality Assurance & Deployment** | ☐ Playwright test suite runs and passes locally, covering the registration/login flow. <br> ☐ End-to-end test covers the full browsing journey (products list → add to cart → checkout). <br> ☐ End-to-end test covers the full admin CRUD dashboard journey (create, edit, delete). |

---

## 💡 Tips for Success

- **Build one auth/data flow at a time.** Finish register → login → session persistence fully before layering on cart, checkout, and the admin dashboard.
- **Test as you go.** Write a Playwright test for a flow right after you build it, not all at once at the end.
- **Keep secrets out of source control from day one.** If you haven't already, set up `.env.local` and add it to `.gitignore` before your first commit.

> 🚀 This checkpoint completes the RevoShop frontend project: fundamentals (Checkpoint 1) + components/routing (Checkpoint 2) + auth, full backend integration, and testing (Checkpoint 3) into one real-world frontend application. Good luck!
