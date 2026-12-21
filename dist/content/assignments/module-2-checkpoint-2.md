# Module 2 Checkpoint 2: RevoShop Flask & SQLAlchemy Layer

**Module:** Backend Development
**Checkpoint:** 2 of 3 — **Week 4** (previous: Week 2 · next: Week 6)
**Covers:** Week 3 (Python Core Fundamentals) + Week 4 (Flask Development Framework)
**Format:** A running local Flask application connected to your Checkpoint 1 database, submitted as a GitHub repository

---

## 📜 Scenario

With the database validated in Checkpoint 1, RevoShop now needs an actual application layer. Your task is to stand up the Flask app, connect it to the database you designed, and represent every table as a proper SQLAlchemy model — including the tricky many-to-many relationship between orders and products.

---

## 📁 Scope for This Checkpoint

- A minimal Flask app with hardcoded product routes (warm-up, no DB yet).
- SQLAlchemy connected and verified against `revoshop_db`.
- `User` model with `id`, `username`, `email` (unique), `password_hash`, `created_at` (default timestamp) — then a `role` column added via migration.
- Register (`POST`) and retrieve (`GET`) routes for `User`, backed by the database.
- `order_items` modeled as an association table via `db.Table()`, with sample many-to-many data.

> Full CRUD for every module (products, categories, orders, auth) is **not** expected yet — that's the focus of Checkpoint 3.

---

## 🚀 Deliverables

> **Read this first.** This is exactly what you need to hand in for this checkpoint. This builds directly on your **Checkpoint 1** repository — do not start a new one.

1. **Updated GitHub Repository** containing:
   - A `requirements.txt` and a clean project structure separating models, routes, and configuration.
   - A Flask app connected to `revoshop_db` via SQLAlchemy, with `SQLALCHEMY_DATABASE_URI` correctly configured.
   - SQLAlchemy models for `User`, `Product`, `Category`, `Order`, and the `order_items` association table, mirroring your Checkpoint 1 schema.
   - A full Flask-Migrate migration history, including the migration that adds a `role` column to `User`.
   - A commit history showing incremental progress (Flask setup → models → migrations → relationships).
2. **Local demo evidence** — Postman screenshots (or a short recording) showing, running locally:
   - `GET /products` and `GET /products/<id>` returning hardcoded JSON via `jsonify()`.
   - A working register route (`POST` to create a `User`) and a retrieve route (`GET` a `User` by id, including the not-found case).
3. **pgAdmin screenshots** confirming:
   - The `role` column was added to `users` without affecting existing rows.
   - The `order_items` association table exists, with at least one order linked to multiple products (many-to-many).

---

## ✅ Grading Rubric

| Skillset | Criteria |
| --- | --- |
| **Flask & SQLAlchemy Foundations** | ☐ Defines a route for listing all products that returns the full hardcoded list as a proper JSON response using `jsonify()`. <br> ☐ Defines a route for retrieving a single product by ID that correctly filters the hardcoded list and returns the matching product as a JSON response. <br> ☐ Hardcoded product data is structured as a list of dictionaries with consistent and meaningful keys (e.g., `id`, `name`, `price`). <br> ☐ Correctly configures `SQLALCHEMY_DATABASE_URI` in Flask config using the proper PostgreSQL connection string format (`postgresql://user:password@host/dbname`). <br> ☐ Successfully initializes `db = SQLAlchemy(app)` and verifies the connection is live by running the app without errors. <br> ☐ Correctly defines the `User` model with all required fields: `id`, `username`, `email` (marked as unique), `password_hash`, and `created_at` with a default current timestamp. |
| **Models, Migrations & Relationships** | ☐ Implements a register route that accepts user input, creates a new `User` instance, and saves it using `db.session.add()` and `db.session.commit()`. <br> ☐ Implements a retrieve route that correctly fetches and returns a user by ID, handling the case where the user is not found. <br> ☐ Correctly adds a `role` column to the `User` model, generates a migration with `flask db migrate`, and applies it with `flask db upgrade`, verifying the column in pgAdmin without affecting existing rows. <br> ☐ Correctly defines the association table using `db.Table()` with the appropriate foreign key columns referencing both the `orders` and `products` tables. <br> ☐ Successfully runs the migration and applies it without errors, with the association table verified as created in pgAdmin. <br> ☐ Inserts sample data linking at least one order to multiple products through the association table, demonstrating a working many-to-many relationship. |

---

## 💡 Tips for Success

- **Reuse your Checkpoint 1 schema.** Your models should map cleanly onto the tables you already designed — if they don't, that's a sign to revisit one or the other.
- **Migrate, don't hand-edit.** Practice the full `flask db migrate` → review the generated file → `flask db upgrade` loop, even for the small `role` column change.
- **Verify in pgAdmin after every migration.** Don't just trust that it ran — look at the table structure directly.
- **Keep it local for now.** Deployment comes in Checkpoint 3; focus here on correctness of models, connections, and migrations.
