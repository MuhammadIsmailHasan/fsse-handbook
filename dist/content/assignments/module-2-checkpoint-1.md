# Module 2 Checkpoint 1: RevoShop Database Design

**Module:** Backend Development
**Checkpoint:** 1 of 3 — **Week 2** (next checkpoint: Week 4)
**Covers:** Week 1 (Software Engineer Toolkit) + Week 2 (Database with PostgreSQL)
**Format:** PostgreSQL schema + sample data, submitted as a GitHub repository

---

## 📜 Scenario

You've just joined RevoShop as a backend developer. Before writing a single line of application code, your first task is to design and validate the database that will power the entire store: users, products, categories, orders, and the line items that link orders to products.

---

## 📁 Scope for This Checkpoint

Design tables for:

- **users** — account records (no `role` column yet — see note above).
- **categories** — product categories.
- **products** — store items, linked to a category.
- **orders** — placed by a user.
- **order_items** — junction table linking `orders` and `products` (many-to-many), with `order_id` and `product_id` as foreign keys.

---

## 🚀 Deliverables

> **Read this first.** This is exactly what you need to hand in for this checkpoint.

1. **GitHub Repository** containing:
   - SQL script(s) (e.g. `schema.sql`) defining all RevoShop tables: `users`, `products`, `categories`, `orders`, `order_items`.
   - A `seed.sql` (or equivalent) with realistic, varied `INSERT` statements populating every table.
   - A `queries.sql` file with at least one query that combines `WHERE`, `ORDER BY`, and `LIMIT`.
   - A proper `.gitignore` and a `README.md` documenting how to set up the database locally.
   - A commit history that shows incremental progress (repo setup → schema → sample data → queries).
2. **Schema diagram** — an ERD or a pgAdmin screenshot showing all tables, columns, primary keys, and foreign key relationships.

> ⚠️ Do **not** add a `role` column to `users` yet — that will be introduced deliberately as a live schema migration in Checkpoint 2. Keep the schema at this stage limited to what's listed below.

---

## ✅ Grading Rubric

| Skillset | Criteria |
| --- | --- |
| **PostgreSQL Setup & Schema Design** | ☐ Successfully installs PostgreSQL locally, sets a password for the `postgres` superuser, and verifies the installation. <br> ☐ Successfully creates a database named `revoshop_db` through the pgAdmin GUI and verifies it appears in the server tree. <br> ☐ Includes appropriate columns for each table with correct data types. <br> ☐ Primary keys are defined for each table and follow a consistent naming convention. <br> ☐ Column names are descriptive, consistent in format (e.g., `snake_case`), and accurately reflect the data they store. <br> ☐ Correctly creates the `order_items` junction table, with `order_id` and `product_id` defined as foreign keys referencing `orders` and `products`. |
| **Sample Data & Querying** | ☐ Correctly uses `INSERT INTO` syntax to add sample data with all required fields populated. <br> ☐ Inserted data includes realistic and varied sample values (e.g., multiple users and products, not just one row). <br> ☐ Combines `WHERE`, `ORDER BY`, and `LIMIT` together in at least one query to demonstrate understanding of clause ordering. |
| **Version Control & Documentation** | ☐ Repository has a clean structure and a commit history that reflects incremental progress. <br> ☐ Includes a proper `.gitignore`. <br> ☐ `README.md` clearly documents how to set up and load the database locally. |

---

## 💡 Tips for Success

- **Sketch the ERD before writing SQL.** Know your entities and relationships first.
- **Think ahead to Checkpoint 2.** The tables you design here will become your SQLAlchemy models next — clean naming now saves you rework later.
- **Commit often.** A single "final schema" commit doesn't show your process; commit as each table and relationship comes together.
- **Use realistic sample data.** Grading (and your own testing later) is much easier with data that actually looks like an online store.
