# Module 3 Checkpoint 1: RevoShop Frontend Foundations

**Module:** Frontend Development
**Checkpoint:** 1 of 3 — **Week 2** (next checkpoint: Week 4)
**Covers:** Week 1 (HTML, CSS & JavaScript Basics) + Week 2 (TypeScript & Tailwind CSS)
**Format:** A small HTML/CSS/JS project plus a typed, Tailwind-styled product catalog exercise, submitted as a GitHub repository

---

## 📜 Scenario

Before you touch Next.js in Checkpoint 2, you need to be fluent in the raw building blocks that React and Tailwind sit on top of: semantic HTML, CSS layout (Grid/Flexbox, responsive breakpoints), vanilla JavaScript (DOM manipulation, events, array methods), TypeScript's type system, and Tailwind's utility-first styling. This checkpoint proves you can combine all five before starting the RevoShop application itself.

---

## 📁 Scope for This Checkpoint

- A semantic HTML/CSS profile page with a contact form, laid out with CSS Grid/Flexbox and at least one responsive breakpoint.
- A vanilla JavaScript DOM manipulation and event handling exercise (select/update elements, toggle classes, create/remove elements, handle events).
- A JavaScript array-processing exercise using `forEach`, `map`, `filter`, and `reduce`.
- A TypeScript setup (`tsc` + `tsconfig.json`) using interfaces, type aliases, and union types to model product-like data.
- Tailwind CSS installed and applied to a fully typed, interactive product catalog exercise — the same product data typed in TypeScript, rendered and styled with Tailwind utility classes, with a working live search filter and an interactive state update (e.g. an add-to-cart-style counter). This exercise is the direct predecessor of the React `ProductCard` you'll build in Checkpoint 2.

> This checkpoint is fundamentals-focused and does not yet touch Next.js or the Flask API — those start in Checkpoint 2.

---

## 🚀 Deliverables

> **Read this first.** This is exactly what you need to hand in for this checkpoint.

1. **GitHub Repository** containing:
   - `html-css/` (or similar) — the semantic profile page with contact form, styled with CSS Grid/Flexbox and a responsive breakpoint.
   - `javascript/` — the DOM manipulation/event handling exercise and the array-processing exercise (`forEach`/`map`/`filter`/`reduce`), as plain JS files runnable in the browser.
   - `typescript-tailwind/` — a `tsconfig.json`-configured TypeScript project with Tailwind CSS installed, implementing the typed interactive product catalog exercise (interfaces/type aliases/union types for product data, Tailwind-styled cards, live search, and an interactive state update).
   - A `README.md` explaining what each folder contains and how to run/open it locally.
   - A commit history showing incremental progress across HTML/CSS, JavaScript, TypeScript, and Tailwind.
2. **Screenshots** — the profile page at both a desktop and a mobile width, and the typed product catalog exercise showing the live search and Tailwind styling in action.

---

## ✅ Grading Rubric

> ⚠️ **Re-grading notice:** At the end of Module 3, all other skillsets are re-evaluated against your final submission, **except "HTML, CSS & JavaScript Fundamentals"** — this skillset is graded once, here at Checkpoint 1, and will not be re-checked later.

| Skillset | Criteria |
| --- | --- |
| **HTML, CSS & JavaScript Fundamentals** | ☐ Builds the profile page using semantic HTML5 elements (`header`, `main`, `section`, `footer`) instead of generic `div`s. <br> ☐ Contact form uses correct input types with a label for every field. <br> ☐ Page styling correctly applies the box model (margin, border, padding) via CSS selectors. <br> ☐ Uses CSS Grid for a two-dimensional layout in at least one section of the page. <br> ☐ Page layout adapts correctly at a mobile width via media queries/breakpoints. <br> ☐ DOM exercise correctly selects/updates elements, toggles classes, and creates/removes elements on interaction. <br> ☐ Event handlers (click/submit) work correctly, with default form submission prevented. <br> ☐ Array-processing exercise produces correct output using `forEach`, `map`, `filter`, and `reduce`. |
| **TypeScript & Tailwind CSS** | ☐ TypeScript compiles without errors (`tsc` + `tsconfig.json`). <br> ☐ Interfaces/type aliases correctly model product-like data, including a union type for a multi-shape value. <br> ☐ Nested objects and arrays are typed correctly (e.g. an array of typed product objects). <br> ☐ Tailwind CSS utility classes are applied instead of custom CSS. <br> ☐ Layout is responsive and mobile-first using Tailwind breakpoints. <br> ☐ Typed data is correctly mapped to conditional Tailwind class strings. <br> ☐ Interactive product catalog exercise renders from typed data with working live search and at least one interactive state update. |

---

## 💡 Tips for Success

- **Nail the fundamentals now.** Everything in Checkpoint 2 (React/Next.js) builds directly on these HTML, CSS, JavaScript, and TypeScript patterns.
- **Don't reach for a framework yet.** Solve DOM updates with plain JavaScript first so you understand what React abstracts away later.
- **Type your data before you style it.** Get the TypeScript interfaces right, then layer Tailwind classes on top.
- **Test responsiveness by actually resizing your browser**, not just assuming a breakpoint works.
