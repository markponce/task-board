# Course plan: modern web development, run like a real team

This file is the **source of truth** for the course. If something here disagrees with a chat message, this file wins. Changes go through a pull request like any other change, and the change log at the bottom records them.

- **Learner:** Mark (developer). **Claude:** tech lead and reviewer.
- **Pace:** 10 to 14 hours a week, no deadline. About 18 to 20 weeks in total (4 to 5 months).
- **Product:** the Task Board in this repo grows from a vanilla TypeScript page into a full-stack, multi-user app with an AI feature, deployed to production.
- **Workflow:** GitHub Issues as tickets, one branch and PR per ticket, review by Claude, squash merge once CI is green. See [CONTRIBUTING.md](../CONTRIBUTING.md).

## Current status

| Item                                  | Status                              |
| ------------------------------------- | ----------------------------------- |
| Sprint 1, #1 Dev environment          | Done (PR #12)                       |
| Sprint 1, #2 Vite + strict TypeScript | Done (PR #14)                       |
| Sprint 1, #3 Vitest + first TDD kata  | **Next**                            |
| Sprint 1, #4 to #11                   | Not started                         |
| #13 Vite+ migration                   | Scheduled for the start of Sprint 2 |

Update this table when a ticket merges.

## Standing rules (apply to every sprint)

**Testing: pragmatic TDD.**

- Test first for logic: pure functions, validation, API handlers, database queries, and the AI feature's output checks. Commit history shows `test:` before `feat:`.
- Test after for UI: component tests and Playwright end-to-end tests once the UI works.
- Every ticket's acceptance criteria include tests. CI blocks merge when tests fail.
- Tools: **Vitest** (unit), **Testing Library** (components, from Sprint 3), **MSW** (mocked HTTP, from Sprint 5), **Playwright** with **@axe-core/playwright** (end-to-end and accessibility, from Sprint 6).

**AI-assisted workflow.**

- Use an AI coding assistant (Claude Code, Copilot or similar) on tickets marked "AI allowed".
- You own every line. Each PR has an AI usage note. Tickets labeled `no-ai` are written by hand.
- Prefer giving the assistant a failing test as its target.
- No paid AI review bot. Claude reviews PRs here. A bot setup is an optional exercise in Phase 4.

**DSA: practical level.** About 2 hours a week, in TypeScript, test first, tied to app tickets where possible. Each sprint below names its DSA topic. Interview-style drills can be added later if a job search comes up.

**Repo:** public, so GitHub Actions CI is free and the project doubles as a portfolio.

**Sprint rhythm:** each sprint starts with planning (Claude writes the issues, Mark asks questions) and ends with a short retro in `docs/retros/sprint-N.md`.

## Phase 1: Modern foundations (weeks 1 to 2)

### Sprint 1: Foundations, no framework (2 weeks)

Goal: a small, accessible, fully tested Task Board with no framework, and CI that blocks bad merges. Full tickets in [sprint-1-backlog.md](sprint-1-backlog.md).

- **Tools:** Node.js LTS with fnm or nvm, pnpm via Corepack, Vite 8, TypeScript (strict, `noUncheckedIndexedAccess`), ESLint (flat config, typescript-eslint) and Prettier, Vitest, GitHub Actions.
- **Topics:** modern JS and TypeScript (unions, generics, utility types), semantic HTML and accessibility (keyboard, ARIA live regions, Lighthouse, axe DevTools), modern CSS with no framework (custom properties, Grid, container queries, nesting, dark mode), DOM APIs, `fetch` and `localStorage`.
- **DSA:** arrays and hash maps (#9), stacks for undo and redo (#10).
- **Why no CSS framework yet:** styling by hand first means you'll know what Tailwind is doing for you in Sprint 4.

## Phase 2: Team setup (week 3)

### Sprint 2: Product brief and team workflow (1 week)

Goal: the repo and process look like a real team's before the real build starts.

- **#13 Migrate the toolchain to Vite+** (`vp`, Oxlint, Oxfmt) and write a before/after comparison against ESLint + Prettier.
- **Product brief** in `docs/product-brief.md`: users, core features (workspaces, boards, tasks, subtasks, dependencies, comments, AI summaries and search), non-goals.
- **Backlog:** GitHub Issues with milestones per sprint, and a **GitHub Projects** board (Todo, In progress, In review, Done).
- **Workflow hardening:** branch protection on `main`, required CI checks, Conventional Commits, PR and issue templates, Renovate or Dependabot for dependency updates.
- **Decision records:** `docs/adr/` with short Architecture Decision Records. The first ones record the stack choices in this plan.
- **AI assistant setup:** a project instructions file for your assistant (for example `CLAUDE.md`) with the repo's conventions and testing rules.
- **DSA:** queues, and a small priority queue for "what should I work on next".

## Phase 3: Build the product (weeks 4 to 14)

### Sprint 3: React with TypeScript (1 week)

Goal: rebuild the Task Board UI in React, reusing the Sprint 1 domain code unchanged.

- **Tools:** React 19, `@vitejs/plugin-react`, Vitest with **React Testing Library** and `user-event`.
- **Topics:** components and props, typed props and events, `useState`, `useReducer`, `useEffect` (and when not to use it), context, custom hooks, lists and keys, controlled inputs, React DevTools.
- **DSA:** trees, for nested subtasks (recursive rendering, depth-first traversal, counting completed subtasks).

### Sprint 4: Styling and components (1 week)

Goal: a polished, consistent UI built the way most React teams build it today.

- **Tools:** **Tailwind CSS v4** (CSS-first config with `@theme`), **shadcn/ui** (copied-in components built on Radix primitives), lucide-react icons, **dnd-kit** for drag and drop between columns.
- **Forms:** **React Hook Form** with **Zod** schemas, sharing one schema between the form and the domain validation.
- **Topics:** design tokens in Tailwind compared with your Sprint 1 custom properties, dark mode, accessible dialogs, menus and toasts, keyboard-accessible drag and drop.
- **DSA:** stable sorting and reordering (fractional indexing or position keys for drag and drop).

### Sprint 5: Server state with TanStack Query (1 week)

Goal: talk to an API the right way before there's a real backend.

- **Tools:** **TanStack Query** (queries, mutations, cache keys, invalidation, optimistic updates), **MSW** to mock the REST API in the browser and in tests, Zod to validate API responses.
- **Topics:** server state compared with client state, loading and error states, retries, pagination and infinite queries, optimistic UI with rollback. Small client-only state stays in React (Zustand is mentioned as an option, not required).
- **DSA:** debouncing for search-as-you-type, and an LRU cache.

### Sprint 6: Next.js App Router (2 weeks)

Goal: move the app to a full-stack framework.

- **Tools:** **Next.js 16** (App Router, Turbopack), TanStack Query kept for client-side interactive data, **Playwright** for end-to-end tests with **@axe-core/playwright**.
- **Topics:** Server and Client Components, layouts, loading and error boundaries, route handlers (REST endpoints), Server Actions, caching and revalidation, metadata and SEO, environment variables, when to use a route handler, a Server Action or TanStack Query.
- **API style:** REST-style route handlers and Server Actions. gRPC is not part of the core plan (see Optional tracks).
- **DSA:** binary search (finding a task in a sorted list, cursor-based pagination logic).

### Sprint 7: Postgres and Drizzle ORM (2 weeks)

Goal: real persistence with a schema you design.

- **Tools:** **PostgreSQL** running locally with **Docker Compose**, **Drizzle ORM** and **drizzle-kit** for schema, migrations and seeding, Zod schemas generated from the database schema (`drizzle-zod`), a separate test database for integration tests.
- **Topics:** relational modeling (workspaces, boards, tasks, subtasks, tags, dependencies), migrations in a team, indexes and `EXPLAIN ANALYZE`, transactions, N+1 queries, cursor pagination, seeding.
- **Why Drizzle over Prisma:** it stays close to SQL, which builds on your PHP and SQL experience and teaches what the database is actually doing. Prisma comes up in an ADR as the main alternative.
- **DSA:** graphs, for task dependencies: cycle detection and topological sort ("what's blocked by what").

### Sprint 8: Authentication and authorization (1 week)

Goal: real users, sessions and permissions.

- **Tools:** **Better Auth** with the Drizzle adapter (email and password, plus GitHub OAuth). Auth.js is now maintained as part of Better Auth, so Better Auth is the current choice for new projects.
- **Topics:** sessions and cookies, protecting routes and Server Actions, role-based access (owner, member, viewer per workspace), checking authorization on the server every time, password reset flow, CSRF, rate limiting sign-in.
- **DSA:** sets and permission checks (role and permission sets, efficient membership lookups).

### Sprint 9: Collaboration and robustness (1 week)

Goal: features that make it a team tool, with the error handling a real app needs.

- **Features:** comments, activity log, invitations to a workspace.
- **Tools:** **pino** for structured logging, Zod on every API boundary, a consistent API error format, Playwright tests for the main user journeys.
- **Topics:** error handling patterns, input validation, optimistic concurrency (editing the same task twice), background-safe operations.
- **DSA:** a tree for threaded comments, and a merge of two sorted activity feeds.

### Sprints 10 and 11: Build an AI feature (2 weeks)

Goal: ship AI features with the same quality bar as everything else.

- **Tools:** **Vercel AI SDK** (`ai` package) with the Anthropic provider (Claude API), Zod for structured output, an API key kept server-side only.
- **Sprint 10, smart task summaries:** call the LLM from the server, stream the response to the UI, structured output validated with Zod, token and cost tracking per request, rate limits per user, timeouts and fallbacks.
- **Sprint 11, natural-language search and task creation:** tool calling ("show my overdue tasks tagged design", "create three tasks for the launch"), optional semantic search with **pgvector** embeddings in Postgres, prompt-injection defenses when task text is user-supplied.
- **Testing non-deterministic output:** mock the model in unit tests, a small eval set run with Vitest (schema checks, expected tool calls, LLM-as-judge for a few cases), tracking eval scores over time.
- **DSA:** string matching and ranking for the non-AI search fallback (tokenizing, scoring, top-k with a heap).

## Phase 4: Production readiness (weeks 15 to 16)

### Sprints 12 and 13: Ship it and run it (2 weeks)

Goal: a deployed, monitored app and a portfolio write-up.

- **Deployment:** **Vercel** (free Hobby plan) with preview deployments per PR, **Neon** serverless Postgres (free tier) with a branch per preview, migrations run in CI before deploy, secrets in the platform's environment variables.
- **Monitoring:** **Sentry** for errors and performance traces, Vercel Analytics or Speed Insights for Core Web Vitals.
- **Audits:** Lighthouse CI in GitHub Actions (performance and accessibility budgets), security headers and a Content Security Policy, an OWASP Top 10 review, dependency audit.
- **Incident drill:** Claude plants a realistic production bug. You debug it from Sentry and logs, fix it with a regression test, and write a short postmortem.
- **Optional:** set up an AI review bot in CI as a "how teams do it" exercise (may cost money, check pricing first).
- **Portfolio:** README with architecture diagram, ADR index, screenshots, and a write-up of what you learned.

## Optional tracks (after the core plan, or alongside if time allows)

- **gRPC with a Go service:** a small Go service (for example a reporting or notifications service) that the Next.js app calls over gRPC with Protocol Buffers, using your Go background. Not scheduled; add it as a sprint if you want it.
- **Interview-style DSA:** a few weeks of timed, pattern-based practice (two pointers, sliding window, BFS/DFS, dynamic programming) if a job search comes up.
- **Others worth a look later:** TanStack Router or Start as an alternative to Next.js, Storybook for the component library, real-time updates with WebSockets or server-sent events.

## Tool summary

| Area                   | Choice                                                  |
| ---------------------- | ------------------------------------------------------- |
| Runtime and packages   | Node.js LTS, pnpm                                       |
| Language               | TypeScript, strict                                      |
| Build and dev server   | Vite 8, then Next.js 16 (Turbopack)                     |
| Lint and format        | ESLint + Prettier, then Vite+ (Oxlint, Oxfmt) after #13 |
| UI                     | React 19                                                |
| Styling                | Plain modern CSS (Sprint 1), then Tailwind CSS v4       |
| Components             | shadcn/ui (Radix), lucide-react, dnd-kit                |
| Forms and validation   | React Hook Form, Zod                                    |
| Server state           | TanStack Query                                          |
| Database               | PostgreSQL (Docker locally, Neon in production)         |
| ORM                    | Drizzle ORM, drizzle-kit                                |
| Auth                   | Better Auth                                             |
| AI                     | Vercel AI SDK with the Claude API, optional pgvector    |
| Testing                | Vitest, Testing Library, MSW, Playwright, axe           |
| CI                     | GitHub Actions                                          |
| Hosting and monitoring | Vercel, Sentry                                          |

Version numbers are the current ones as of December 2026. Each sprint's planning checks for newer releases before tickets are written.

## Change log

- **2026-12-21:** Created this file as the single source of truth. Named concrete tools for every sprint. Added TanStack Query, Tailwind CSS, shadcn/ui, React Hook Form + Zod, Drizzle, Better Auth, Vercel + Neon and Sentry. Recorded gRPC as an optional track.
- **2026-12-19 to 2026-12-20:** Original four-step plan agreed in the planning thread: AI workflow and AI features both included, pragmatic TDD, practical DSA, public repo with no paid review bot.
