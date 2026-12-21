# Module 2 Checkpoint 3: RevoShop API — Complete (Local)

**Module:** Backend Development
**Checkpoint:** 3 of 3 — **Week 6** (previous: Week 4 · final checkpoint)
**Covers:** Week 5 (API Development) + Week 6 (Quality Assurance)
**Format:** A fully functional Flask REST API, running locally, with source code repository and README documentation

---

## 📁 Requirements

> ⚠️ This is the final checkpoint of the RevoShop project. It builds directly on your Checkpoint 1 (database) and Checkpoint 2 (Flask + SQLAlchemy) work, completing it into one full backend system that runs locally. A 1-on-1 session in Week 7 will walk through the assignment as a whole — no separate submission is required for that session.

> **Heads up:** for this checkpoint you don't need to deploy live yet, running everything locally is enough. Starting next week, though, a live deployment will be mandatory, so keep that in mind while you build.

You are required to complete the following endpoints (building on the `User` register/retrieve routes from Checkpoint 2).

### 🧑 User Module

- `POST /users` — Register a new user
- `POST /auth/login` — Login

### 📦 Product Module

- `POST /products` — Create a new product
- `GET /products` — List all products
- `GET /products/<id>` — Get a specific product
- `PUT /products/<id>` — Update a product
- `DELETE /products/<id>` — Delete a product (blocked if active orders exist)

### 🗂️ Category Module

- `POST /categories` — Create a new category
- `GET /categories` — List all categories
- `GET /categories/<id>` — Get a specific category along with its products
- `PUT /categories/<id>` — Update a category
- `DELETE /categories/<id>` — Delete a category

### 🛒 Order Module

- `POST /orders` — Place a new order linked to the logged-in user
- `GET /orders` — List all orders for the current user
- `GET /orders/<id>` — View a specific order with its order items and product details
- `DELETE /orders/<id>` — Delete an order

> 💡 **"Logged-in user" note:** Module 2 does not cover session or token-based authentication (JWT is optional/exploratory only). It's enough for the client to send `user_id` in the request body/params for `POST /orders` and `GET /orders` — the same pattern already used for every other `POST`/`PUT` endpoint. You don't need to build real auth middleware for this.

---

## 🚀 Deliverables

> **Read this first.** This is exactly what you need to hand in for this checkpoint — and for the project overall.

1. **Local Database** — A running local PostgreSQL instance connected to your Flask API, with:
   - All migrations successfully applied via `flask db upgrade`.
   - All tables (`users`, `products`, `categories`, `orders`, `order_items`) visible and correctly structured.
   - All constraints, foreign keys, and relationships verified as working locally.
2. **Working API** — A fully functional Flask backend running locally (e.g. `flask run`), with all CRUD endpoints for products, categories, orders, and users reachable and returning correct JSON responses with appropriate HTTP status codes.
3. **Source Code Repository** — Your Checkpoint 1/2 GitHub repository, now complete, with:
   - A clean folder structure separating models, routes, and configuration.
   - A proper `.gitignore` excluding `.env`, `__pycache__`, and virtual environment folders.
   - A meaningful commit history reflecting your development progress across database setup, model creation, API development, and testing.
4. **Project Documentation (`README.md`)** including:
   - **Overview** — a brief explanation of what RevoShop does.
   - **Features implemented** — full CRUD for products, categories, and orders; the many-to-many relationship between orders and products through `order_items`; data validation; error handling with `try/except`; and the deletion guard that blocks removing a product with active orders still linked to it.
   - **Technologies used** — Flask, SQLAlchemy, Flask-Migrate, PostgreSQL, pgAdmin, pytest, Locust, and python-dotenv.
   - **How to run the project locally** — clone, virtual environment, `requirements.txt`, `.env` (from `.env.example`), `flask db upgrade`, `flask run`.
   - **Screenshots** — Postman requests for each HTTP method (GET, POST, PUT, DELETE), a pgAdmin view of the local tables, and optionally Locust dashboard screenshots.

---

## ✅ Grading Rubric

| Skillset | Criteria |
| --- | --- |
| **API Development** | ☐ Correctly builds two GET endpoints (`GET /products` and `GET /products/<id>`) returning proper JSON responses using `jsonify()` and a `to_dict()` method on the model. <br> ☐ Correctly implements `GET /orders` and `GET /orders/<id>` following the same pattern, returning the full list and a single order respectively. <br> ☐ Correctly implements `POST /products` to create a new product. <br> ☐ Correctly implements `PUT /products/<id>` to update an existing product. <br> ☐ Correctly implements `POST /auth/login` to log in. <br> ☐ Correctly implements `POST /orders` to create a new order. <br> ☐ Correctly implements `PUT /orders/<id>` to update an existing order. <br> ☐ Correctly implements validation in the `POST /products` endpoint. <br> ☐ Correctly implements validation in the `PUT /products/<id>` endpoint. <br> ☐ Correctly implements `DELETE /orders/<id>`. <br> ☐ Correctly implements `DELETE /products/<id>` (blocked if active orders exist). <br> ☐ Correctly implements `GET /categories`. <br> ☐ Correctly implements `GET /categories/<id>`. <br> ☐ Correctly implements `POST /categories`. <br> ☐ Correctly implements `PUT /categories/<id>`. <br> ☐ Correctly implements `DELETE /categories/<id>`. |
| **Quality Assurance** | ☐ Writes test cases for all CRUD endpoints of Category (GET all, GET by id, POST, PUT, DELETE) covering both happy path and error cases for each. <br> ☐ Happy path test cases verify that each endpoint returns the correct status code and expected response data when valid input is provided. <br> ☐ Error case test cases verify that each endpoint returns the appropriate error status code and meaningful message when invalid or missing data is provided. <br> ☐ Correctly extends the Locust file to simulate a sequential user journey: GET all products, GET a single product by ID, POST a new order, and GET the created order. <br> ☐ Successfully runs the simulation starting with 50 users and gradually increasing to 200 users without configuration errors. <br> ☐ Correctly moves all sensitive config (database URL, secret key, debug mode) out of `app.py` into a `.env` file using `python-dotenv` and `os.getenv()`, with the app still running correctly. <br> ☐ Creates a `.env.example` with placeholder values that is safe to commit, and correctly adds `.env` to `.gitignore`. <br> ☐ Tests the API in Postman running locally — creates a product, fetches it, updates it, and deletes it — confirming full CRUD works end to end. |

---

## 💡 Tips for Success

- **Build one module at a time.** Finish Product CRUD fully (with validation and tests) before moving to Category and Order.
- **Test as you go.** Write pytest cases for an endpoint right after you build it, not all at once at the end.
- **Keep secrets out of source control from day one.** If you haven't already moved config into `.env`, do it now.
- **Test as you build, not just at the end.** Run your endpoints locally with Postman right after building each one to catch issues early.
- **Re-verify Checkpoint 1 and 2 work end to end.** Run `flask db upgrade` fresh and confirm every relationship still holds before moving on.

> 🚀 This checkpoint completes the RevoShop project: database (Checkpoint 1) + Flask/SQLAlchemy layer (Checkpoint 2) + full API and testing (Checkpoint 3) into one real-world backend system, running locally. Good luck!
