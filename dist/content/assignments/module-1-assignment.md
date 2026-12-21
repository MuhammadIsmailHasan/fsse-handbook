# Module 1 Assignment: Online Store Order Analysis

**Module:** Algorithm & Programming
**Covers:** Week 1 (Logic Foundations & Web Application Architecture) + Week 2 (Algorithms & System Logic)
**Format:** Written solution in **pseudocode** (no specific programming language required)
**Estimated effort:** 4–6 hours

---

## 🚀 Deliverables

> **Read this first.** This is exactly what you need to hand in.

1. Write your **complete pseudocode** in a plain text file (`.txt`).
2. **Upload** the `.txt` file to your own **Google Drive**.
3. **Share** the file so that your **Team Leader (TL)** and **Section Manager (SM)** email addresses have access (set sharing to "Anyone with the link" or grant access to their emails directly).
4. **Submit the shareable link** in **Coda**.

**Deadline:** 🗓️ **17 July 2026, 23:59:59**

> ⚠️ Make sure the access permission is correct before submitting — if your TL and SM cannot open the file, your submission cannot be graded.

---

## 🎯 Purpose

This assignment tests whether you can **apply the programming concepts from Module 1 in pseudocode**. Data types, operators, conditionals, arrays, loops, functions, and the core algorithms (counting, searching, sorting, filtering, aggregation) all come together in one realistic problem.

> **Remember:** Real-world programming is 80% problem-solving and 20% syntax. If you can solve it clearly in pseudocode, you can implement it in any language.

You will be assessed against the **grading rubric** at the end — focus on correct, working pseudocode, not on the syntax of a particular language.

---

## 🛒 The Problem

You are building a small **Order Analysis System** for an online store. The backend receives a list of orders and must return a summary report. You are given this data:

```
SET orders = [
  {customer: "Aisha",  product: "Keyboard",   amount: 250,  category: "Electronics"},
  {customer: "Budi",   product: "Notebook",   amount: 35,   category: "Stationery"},
  {customer: "Aisha",  product: "Mouse",      amount: 90,   category: "Electronics"},
  {customer: "Citra",  product: "Monitor",    amount: 1200, category: "Electronics"},
  {customer: "Budi",   product: "Pen Set",    amount: 15,   category: "Stationery"},
  {customer: "Dewi",   product: "Desk Lamp",  amount: 75,   category: "Home"},
  {customer: "Citra",  product: "Chair",      amount: 320,  category: "Home"},
  {customer: "Aisha",  product: "USB Cable",  amount: 20,   category: "Electronics"},
  {customer: "Eko",    product: "Marker",     amount: 8,    category: "Stationery"},
  {customer: "Dewi",   product: "Headphones", amount: 180,  category: "Electronics"}
]
```

Write a **complete pseudocode program** that produces the report described below. Build it from **reusable functions** wherever it makes sense.

---

## 📋 Requirements

**1. Filter — significant orders.**
Produce a list of all orders with `amount >= 50` ("significant orders").

**2. Aggregate — revenue summary.**
Compute and print:

- The **total revenue** of all orders.
- The **average order amount** (must handle an empty list without dividing by zero).
- The **highest** and **lowest** order amounts, including which **product** each belongs to.

**3. Group & count — orders per category.**
Using a dictionary/map, count how many orders fall into each **category** (Electronics, Stationery, Home).

**4. Customer lookup — search.**
Write a function `findOrdersByCustomer(orders, name)` that returns all orders for a given customer, and a clear **"not found"** result when the customer has no orders.

**5. Top customers — sort.**
Compute the **total amount spent by each customer**, then list customers sorted from **highest spender to lowest** using a named sort (Bubble Sort or Selection Sort).

**6. Combine & report.**
Produce one clean, formatted final report presenting all of the above.

### Expected output (format guide — values are illustrative)

```
=== ONLINE STORE ORDER ANALYSIS ===
Total orders: 10
Significant orders (>= 50): 7

-- Revenue --
Total revenue: 2193
Average order: 219
Highest: Monitor (1200)
Lowest: Marker (8)

-- Orders per category --
Electronics: 5
Home: 2
Stationery: 3

-- Customer lookup: "Aisha" --
Keyboard (250), Mouse (90), USB Cable (20)

-- Top customers --
1. Citra - 1520
2. Aisha - 360
...
```

> You do **not** need to hand-compute every number perfectly, but your pseudocode must be **correct and complete**, and your worked example must be internally consistent.

---

## 📦 What to Submit

A single document (Markdown or PDF) containing:

- Your **complete pseudocode program**, organized into reusable functions.
- At least one **worked example** (input → output) that is internally consistent.
- The **edge cases** you considered (e.g., empty list, customer not found, ties).

> Use clear, consistent pseudocode keywords such as `SET`, `IF / ELSE IF / ELSE`, `FOR`, `FOR EACH`, `WHILE`, `FUNCTION`, `RETURN`, `ADD`, `PRINT`.

---

## ✅ Grading Rubric

You are graded by **checklist**: each criterion is either met or not met. Aim to satisfy every criterion. Each criterion is something you can act on in your pseudocode and that a reviewer can clearly see in your submission. There are **10 criteria** in total.

| Skillset | Criteria |
|---|---|
| **Variables, Operators & Conditionals** | ☐ Declares variables with descriptive names and the correct data type (number for amounts, string for names, list for collections, dictionary/map for groupings). <br> ☐ Uses comparison operators to filter significant orders (e.g., `amount >= 50`). <br> ☐ Uses `IF / ELSE IF / ELSE` to branch logic (e.g., tracking highest/lowest, handling not-found). |
| **Loops & Reusable Functions** | ☐ Iterates the orders list with `FOR EACH` / `FOR`, accumulating running totals or building new lists without skipping or double-counting. <br> ☐ Organizes the solution into named functions with parameters and return values, with no duplicated logic (DRY). |
| **Filtering & Aggregation** | ☐ Builds the filtered list of significant orders (`amount >= 50`). <br> ☐ Computes total revenue, average (no divide-by-zero), and highest/lowest with the correct product. |
| **Counting, Searching & Sorting** | ☐ Uses a dictionary/map to count orders per category and total spend per customer by key. <br> ☐ Implements `findOrdersByCustomer` returning matching orders with a clear "not found" result. <br> ☐ Sorts customers from highest to lowest spend using a named sort (Bubble/Selection), handling ties without losing or duplicating a customer. |
| **Problem Decomposition** | ☐ Structures the program into ordered steps (filter → aggregate → group → search → sort → report) that produce the final report. |

---

## 💡 Tips for Success

- **Plan before you write.** Understand the input, expected output, and constraints first.
- **Break the big problem into small steps**, then solve each step with a focused function.
- **Filter early** to reduce the amount of data later steps must process.
- **Test with the worked example by hand** to verify your logic.
- **Name things well.** `totalRevenue` beats `x`. Good names are free documentation.
- Don't worry about a specific language — focus on **logic that would translate to any language**.

> Good luck! This assignment is your bridge from *thinking* in algorithms to *building* real software in the modules ahead.
