# Module 4 Assignment: RevoTask — AI-Driven Development Project Milestone

**Module:** AI-Driven Development
**Covers:** Week 1–3 (AI Development Life Cycle & Requirements Engineering → Steering Guidelines & Code Generation with Kiro → Complete Implementation, Testing, and Production Deployment)
**Format:** A deployed Flask API and Next.js frontend with specification documents, steering guidelines, source code repository, Playwright E2E test suite, and README documentation

---

## 📜 Scenario

You have been hired as a fullstack developer to build a complete Trello-like task management application called **RevoTask** — using AI tools as your primary development accelerator throughout every phase of the project, from requirements engineering and specification writing through to code generation, testing, and deployment.

The application will be used by two types of users:

- Board members who create and manage boards, organize work into columns, move cards between stages via drag-and-drop, collaborate through comments, and track their assigned tasks.
- Board administrators who manage member access, oversee all cards across the board, and monitor team activity through analytics and notifications.

**Expected output:** Your application should be similar in functionality and design to [CaliStore](https://calis-store.vercel.app/), [Noel's Fake Store](https://noelfakestore.netlify.app/), or the [Pet Store API](https://petstore3.swagger.io/#/).

> ### ⚠️ Important Notice
>
> The assignments are designed to enhance your ability to work effectively and critically with AI tools throughout the software development life cycle — from requirements engineering and specification writing through to code generation, testing, and deployment. While AI tools such as Kiro and Kiro CLI are central to this module, your role is not to blindly accept what they produce. You are expected to critically review every AI-generated document and piece of code, identify violations against your own steering guidelines, write targeted refinement prompts, and apply corrections before committing anything to your repository. Submitting AI-generated output without review, annotation, or evidence of critical evaluation will not meet the standards of this project.
>
> Your journey as an AI-driven developer is not about generating faster — it is about generating better. Embrace the review process, take ownership of the quality of your output, and let your submissions reflect your own critical thinking and technical comprehension.

---

## 📁 Requirements

You are required to implement the following.

### 1. Backend Implementation

**🔐 Auth Blueprint (`app/blueprints/auth/`)**

- `POST /api/auth/register` — register a new user with a hashed password
- `POST /api/auth/login` — authenticate and return a JWT token with expiry

**🗂️ Boards Blueprint (`app/blueprints/boards/`)**

- `POST /api/boards` — create a new board
- `GET /api/boards` — list all boards for the current user
- `GET /api/boards/<id>` — return a board with all columns and cards nested
- `PATCH /api/boards/<id>` — update board name
- `DELETE /api/boards/<id>` — delete a board

**📋 Columns Blueprint (`app/blueprints/columns/`)**

- `POST /api/boards/<id>/columns` — add a column to a board
- `PATCH /api/columns/<id>` — update column name
- `DELETE /api/columns/<id>` — delete a column
- `PATCH /api/boards/<id>/columns/reorder` — reorder columns using FLOAT order strategy

**🃏 Cards Blueprint (`app/blueprints/cards/`)**

- `POST /api/columns/<id>/cards` — create a card in a column
- `PATCH /api/cards/<id>` — update card details
- `DELETE /api/cards/<id>` — delete a card
- `PATCH /api/cards/<id>/position` — move a card between columns with a validated `column_id` (UUID) and `order` (positive float) via `CardPositionSchema`

**💬 Comments Blueprint (`app/blueprints/comments/`)**

- `POST /api/cards/<id>/comments` — add a comment to a card
- `PATCH /api/comments/<id>` — edit a comment (owner only)
- `DELETE /api/comments/<id>` — delete a comment (owner only)
- `GET /api/cards/<id>/comments` — list all comments for a card

**🔔 Notifications Blueprint (`app/blueprints/notifications/`)**

- `GET /api/notifications` — return paginated notifications for the current user using `page` and `per_page` query parameters
- `PATCH /api/notifications/<id>/read` — mark a notification as read

**📊 Analytics Blueprint (`app/blueprints/analytics/`)**

- `GET /api/boards/<id>/analytics` — return total cards per column, cards completed this week, and member activity — all computed via SQLAlchemy joins in the service layer

**👤 Users Blueprint (`app/blueprints/users/`)**

- `GET /api/users/me` — return the current user's profile with password excluded
- `PATCH /api/users/me` — update name and email (password change not permitted through this endpoint)

### 2. Frontend Implementation

**🔐 Authentication**

- `/register` — registration form with controlled inputs, client-side validation, and `POST /api/auth/register` submission
- `/login` — login form submitting to `POST /api/auth/login`, storing the JWT token in `AuthContext` on success

**🗂️ Board Pages**

- `/` — Dashboard as a Server Component listing all boards fetched from `GET /api/boards`
- `/boards/[id]` — Board Detail as a Server Component rendering columns and cards in a Kanban layout
- `CardDetailModal.tsx` — Client Component composing `CommentList.tsx` inside `BaseModal.tsx`, with a comment input form submitting to `POST /api/cards/<id>/comments`
- `/my-tasks` — list of cards assigned to the current user fetched from `GET /api/cards?assignee=me`, grouped by board name
- `/profile` — profile update form with controlled inputs pre-populated from `AuthContext`, submitting to `PATCH /api/users/me`

**🧩 Shared Components (`components/shared/`)**

- `BaseButton` — with variants for primary, secondary, and destructive actions
- `BaseBadge` — with color variants
- `BaseModal` — reusable modal shell used as the wrapper for all forms

**🪝 Custom Hooks**

- `hooks/useDragAndDrop.ts` — manages card dragging between columns using the native HTML5 Drag and Drop API, calls `PATCH /api/cards/<id>/position` on drop, applies optimistic update to local React state, and reverts to the original card position if the API returns an error
- `hooks/useNotifications.ts` — polls `GET /api/notifications` every 30 seconds and updates notification state, with `NotificationBell.tsx` showing unread count in the header
- `hooks/useErrorHandler.ts` — maps `ApiError` status codes to user-facing toast messages using `react-hot-toast`

**🔌 API Client**

- `lib/apiClient.ts` — typed fetch wrapper reading base URL from `NEXT_PUBLIC_API_BASE_URL` for Client Components and `API_BASE_URL` for Server Components, attaching `Authorization: Bearer <token>` when available, and throwing a typed `ApiError` class with `statusCode` and `message` fields on non-2xx responses
- `lib/errors.ts` — typed `ApiError` class
- `lib/toast.ts` — helper wrapping `toast.success()`, `toast.error()`, and `toast.loading()`

---

## 🚀 Deliverables

For this project, you are required to submit:

1. **Specification Documents** — a complete and iterated `/specs` folder committed to your GitHub repository — containing `requirements.md`, `design.md`, `tasks.md`, and `CHANGELOG.md` — where every requirement has an acceptance criterion, every acceptance criterion maps to a Flask route or Next.js page in `design.md`, every route and page has a corresponding task in `tasks.md`, and `CHANGELOG.md` documents every refinement round with before/after entries showing how AI-generated output was improved through targeted prompting.
2. **Steering Guidelines** — a complete `/guidelines` folder committed to your GitHub repository — containing `frontend.md`, `backend.md`, and `database.md` — where every guideline follows the 3-part structure of rule, rationale, and concrete RevoTask example, with no overlapping or contradictory rules between the three files, and at least one documented comparison showing measurable improvement in AI output before and after guidelines were applied. Also include a violation report (a file or a README section) listing at least 3 guideline violations found in AI-generated code, each with the guideline it breaks and the fix you applied.
3. **Deployed Flask API** — a live and functional deployment of the RevoTask Flask backend, accessible via a public URL — with all migrations applied via `flask db upgrade`, all Blueprints (auth, boards, columns, cards, comments, notifications, analytics, users) reachable and returning correct JSON responses in the `{ "data": ... }` or `{ "error": "..." }` envelope, and the live API verified by hitting `GET /api/health`, `POST /api/auth/register`, and `POST /api/auth/login` from Postman using the public URL.
4. **Deployed Next.js Application** — a live and functional deployment of the RevoTask Next.js frontend, accessible via a public URL — with all pages (Dashboard, Board Detail, Card Detail Modal, My Tasks, Profile, Register, and Login) loading correctly, connected to the deployed Flask API, and verified to work on both desktop and mobile screen sizes using browser DevTools device mode — demonstrating all core features end to end: register, login, create a board, add columns, create and drag cards, add and edit a comment, search for a card, and view the notification bell.
5. **Passed E2E Test Suite** — a complete Playwright test suite run against the live production URL — covering all 4 auth flow scenarios (successful login redirect, invalid credentials error, unauthenticated redirect, post-logout redirect) and the complete Kanban board journey across all 8 steps including drag-and-drop and position persistence after page reload — with all tests passing, no `waitForTimeout` calls anywhere in the suite, and the full test report included in the repository.
6. **Source Code Repository** — a GitHub repository containing the complete RevoTask project — with a clean folder structure separating `/specs`, `/guidelines`, `app/blueprints/` per feature, `components/shared/`, `hooks/`, and `lib/` — a proper `.gitignore` excluding all real `.env*` files, `__pycache__`, `.next/`, and `node_modules/` — a committed `.env.example` for both the Flask and Next.js projects with all variable names and placeholder values — and a meaningful commit history reflecting your development progress across specification writing, guideline authoring, backend implementation, frontend implementation, testing, and deployment.
7. **Project Documentation (`README.md`)** including:
   - **Overview of the project** — a brief explanation of what RevoTask does — a Trello-like task management application built through a disciplined AI-driven development workflow, allowing users to create boards, organize work into columns, move cards via drag-and-drop, collaborate through comments, and track assigned tasks — with both the Flask API and the Next.js frontend deployed.
   - **AI Workflow Summary** — a written explanation of the full AI-driven development workflow used in this project — covering how the project brief was written, how Kiro was used to generate and iterate specification documents, how steering guidelines were authored and applied, how code was generated and reviewed against those guidelines, how violations were documented and resolved, and how Kiro CLI was used to generate and refine tests and documentation.
   - **Features implemented** — highlight all implemented features — JWT-based authentication with protected routes, full board and column management, card creation and drag-and-drop reordering using the FLOAT order strategy, comment creation and editing, notification polling with unread badge, card search with 300ms debounce, user profile management, analytics per board, and the complete Playwright E2E suite covering auth and Kanban flows.
   - **Technologies used** — mention Next.js, React, TypeScript, Tailwind CSS, react-hot-toast, Playwright, Flask, SQLAlchemy, Flask-Migrate, Flask-JWT-Extended, Marshmallow, PostgreSQL, python-dotenv, Gunicorn, Railway for backend deployment, and Vercel for frontend deployment — along with Kiro and Kiro CLI as the AI tools used throughout the development workflow.
   - **How to run the project locally** — step-by-step setup instructions for both the Flask API and the Next.js app — cloning the repository, creating and activating a Python virtual environment, installing dependencies from `requirements.txt`, configuring `.env` using `.env.example` as a reference, running `flask db upgrade` to apply all migrations, starting the Flask API with `flask run`, then separately installing Node dependencies with `npm install`, configuring `.env.local` using `.env.example`, and starting the Next.js dev server with `npm run dev`.
   - **How to run the test suite** — instructions for running all three test layers: pytest unit and e2e tests with `pytest -v` from the Flask project root, React Testing Library tests with `npm test` from the Next.js project root, and the full Playwright E2E suite with `npx playwright test` against the live Vercel URL — including how to install Playwright browsers with `npx playwright install` and how to view the HTML test report with `npx playwright show-report`.
   - **Screenshots** — a Postman screenshot confirming all 8 Blueprints are reachable on the public URL, a browser screenshot of each major page (Dashboard, Board Detail with columns and cards, Card Detail Modal with comments, My Tasks, Profile, Register, and Login), a screenshot of a card being dragged between columns, a screenshot of the notification bell showing an unread count, and a screenshot of the Playwright HTML test report confirming all tests passed against the live URL.

---

## ✅ Grading Rubric

You are graded by **checklist**: each criterion is either met or not met. Aim to satisfy every criterion.

| Skillset | Criteria |
| --- | --- |
| **AI Development Life Cycle & Requirements Engineering** | ☐ A project brief is in the repo (README or `/specs`) with overview, user roles, core features, tech stack, and at least 2 non-functional requirements. <br> ☐ The `/specs` folder contains `requirements.md`, `design.md`, `tasks.md`, and `CHANGELOG.md`. <br> ☐ Every requirement in `requirements.md` has at least one acceptance criterion under it. <br> ☐ `design.md` lists `POST /api/auth/register`, `POST /api/auth/login`, and a `Card` model with a Float order column (`db.Column(db.Float)`). <br> ☐ `CHANGELOG.md` has at least 5 refinement entries, each showing a before and an after. |
| **Steering Guidelines & Code Generation with Kiro** | ☐ The `/guidelines` folder contains `frontend.md`, `backend.md`, and `database.md`. <br> ☐ Every guideline in the 3 files has a Rule, a Rationale, and an Example. <br> ☐ `app/blueprints/` has folders for auth, boards, columns, cards, comments, notifications, analytics, and users, each with `routes.py`, `service.py`, and `schema.py`. <br> ☐ The `Card` model has a UUID primary key, `created_at`, `updated_at`, `deleted_at`, and a `db.Float` order column. <br> ☐ `components/shared` has `BaseButton`, `BaseBadge`, and `BaseModal`, and pages such as My Tasks and Profile use `BaseButton` instead of one-off buttons. <br> ☐ The repo includes a violation report (file or README section) listing at least 3 guideline violations found in AI-generated code, each with the guideline reference and the fix applied. |
| **Complete Implementation, Testing, and Production Deployment** | ☐ The Flask API is live on a public URL: `GET /api/health` returns 200, and register and login return JSON (Postman screenshot or live demo). <br> ☐ The Next.js app is live on a public URL and the Register, Login, Dashboard, Board Detail, My Tasks, and Profile pages all load. <br> ☐ On the live app: create a board, add columns, create a card, drag the card to another column, and the card stays in the new column after a page refresh. <br> ☐ On the live app: open a card, add and edit a comment, search finds a card, and the notification bell shows an unread count. <br> ☐ The live app looks usable at mobile size (device mode screenshot or demo) with no cut off or overlapping content. <br> ☐ `pytest -v` passes, and the comments tests cover 201 success, 400 missing content, 401 unauthenticated, and 403 unauthorized. <br> ☐ The Playwright report shows all tests passing against the live Vercel URL, covering the 4 auth scenarios and the Kanban journey, and no `waitForTimeout` appears in the test files. <br> ☐ A `.env.example` is committed for both projects, no real `.env` files are in the repo, and `README.md` has overview, AI workflow summary, features, technologies, local run steps, test steps, and screenshots. |

---

## 💡 Tips for Success

- **Review before you commit.** Every AI-generated document or file needs a documented pass — annotate what's wrong, not just what's right.
- **Keep specs, guidelines, and code traceable.** Every requirement should trace to a design decision, every design decision to a task, and every task to a file you can point to.
- **Write guidelines before you generate code with them.** A guideline written after the fact just describes what the AI happened to do, not what you wanted it to do.
- **Test as you go.** Write pytest and Playwright tests for a flow right after you generate and review it, not all at once at the end.
- **Deploy early, deploy often.** Don't wait until everything is "done" locally — surface CORS, environment variable, and PostgreSQL SSL issues early.

> 🚀 This project brings together everything from Module 4 — requirements engineering, spec-driven development with Kiro, enforceable steering guidelines, critical AI code review, testing, and deployment — into one real-world AI-assisted fullstack application. Good luck!
