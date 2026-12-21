# Sprint 1 backlog: Modern foundations (2 weeks, about 24 hours)

**Sprint goal:** a small, accessible, fully tested Task Board built with TypeScript, Vite and modern CSS, with CI that blocks bad merges. No framework yet. You'll appreciate React more in Sprint 3 after doing it by hand.

Each ticket below becomes a GitHub issue.

---

## #1 Set up your development environment

Labels: `sprint-1`, `tooling` · Estimate: 1.5h

**Task:** Install Node.js (current LTS) with a version manager (fnm or nvm), enable pnpm via Corepack, set up Git with your name and email, and set up your editor (VS Code or similar) with the ESLint and Prettier extensions. Install and sign in to an AI coding assistant of your choice.

**Acceptance criteria**

- [ ] `node -v`, `pnpm -v` and `git --version` work
- [ ] Repo cloned locally
- [ ] A short `docs/setup-notes.md` listing your versions and anything that tripped you up
- [ ] PR opened and merged following CONTRIBUTING.md (this is your practice PR)

---

## #2 Scaffold the app with Vite and strict TypeScript

Labels: `sprint-1`, `tooling`, `typescript` · Estimate: 2h · AI allowed

**Task:** Scaffold with `pnpm create vite` using the `vanilla-ts` template into the repo root. Turn on strict TypeScript, add ESLint (flat config, typescript-eslint) and Prettier, and add `dev`, `build`, `lint`, `typecheck`, `format` scripts.

**Acceptance criteria**

- [ ] `tsconfig.json` has `"strict": true` and `"noUncheckedIndexedAccess": true`
- [ ] `pnpm lint`, `pnpm typecheck` and `pnpm build` all pass
- [ ] PR explains in your own words what each config file does

---

## #3 Add Vitest and do your first TDD kata

Labels: `sprint-1`, `tdd`, `no-ai` · Estimate: 2h

**Task:** Add Vitest with a `test` script. Then, test first, write `src/lib/format.ts` with:

- `slugify(title: string): string` ("Buy Milk!" -> "buy-milk")
- `formatDueDate(date: Date, now: Date): string` ("Today", "Tomorrow", "In 3 days", "2 days overdue")

**Acceptance criteria**

- [ ] Commit history shows a failing test committed before each implementation
- [ ] Edge cases covered: empty strings, extra spaces, unicode, same day, past dates
- [ ] `pnpm test --run` passes

---

## #4 Add CI with GitHub Actions

Labels: `sprint-1`, `tooling` · Estimate: 1.5h · AI allowed

**Task:** Add `.github/workflows/ci.yml` that runs on every pull request and push to `main`: install with pnpm (with caching), then lint, typecheck, test and build.

**Acceptance criteria**

- [ ] CI runs on your PR and shows green
- [ ] Deliberately push a failing test on a branch, confirm CI goes red, then fix it (mention this in the PR)
- [ ] Branch protection on `main`: require PR and passing CI before merging

---

## #5 Model the Task domain with TypeScript

Labels: `sprint-1`, `typescript`, `tdd`, `no-ai` · Estimate: 3h

**Task:** In `src/domain/task.ts` define a `Task` type (id, title, status, priority, dueDate?, tags). Use a union for `status` (`"todo" | "doing" | "done"`), and write pure, test-first functions:

- `createTask(input): Task` with validation (title required, max 120 chars)
- `filterTasks(tasks, filter)` by status, tag and text search
- `sortTasks(tasks, by)` by priority or due date, stable sort
- `groupByStatus(tasks): Record<Status, Task[]>`

**Acceptance criteria**

- [ ] No `any`. Uses at least one generic, one union and one utility type (`Partial`, `Pick`, `Omit`, etc.)
- [ ] Functions never mutate their input (tests prove it)
- [ ] Coverage of `src/domain` is at least 90%

---

## #6 Build the Task Board page with semantic, accessible HTML

Labels: `sprint-1`, `a11y` · Estimate: 3h

**Task:** Build the static page structure: header, a form to add a task, filters, and three columns (To do, Doing, Done). Use semantic elements, proper labels, and headings in order.

**Acceptance criteria**

- [ ] Everything is usable with the keyboard alone, with visible focus styles
- [ ] Lighthouse accessibility score of 95 or more, and no serious axe DevTools issues
- [ ] Form errors are announced to screen readers (`aria-live` or `aria-describedby`)
- [ ] Screenshot of the Lighthouse result in the PR

---

## #7 Style it with modern CSS

Labels: `sprint-1`, `css` · Estimate: 3h · AI allowed

**Task:** Style the board with no CSS framework. Use CSS custom properties for a design token set, Grid for the column layout, a container query so task cards adapt to column width, native CSS nesting, and light/dark themes via `prefers-color-scheme` plus a toggle.

**Acceptance criteria**

- [ ] Works from 320px wide phones up to wide desktops
- [ ] Respects `prefers-reduced-motion`
- [ ] Color contrast passes WCAG AA in both themes

---

## #8 Make it interactive with modern DOM APIs

Labels: `sprint-1`, `typescript` · Estimate: 4h

**Task:** Wire the UI to your domain functions from #5. Add, edit, move between columns, delete and filter tasks. Use event delegation, persist to `localStorage`, and load a starter set of tasks with `fetch` from `public/seed.json` using async/await with proper error handling.

**Acceptance criteria**

- [ ] UI code is separate from domain logic (domain has zero DOM imports)
- [ ] Malformed `localStorage` data doesn't crash the app (tested)
- [ ] A failed seed fetch shows a friendly error message

---

## #9 DSA 1: Arrays and hash maps

Labels: `sprint-1`, `dsa`, `tdd`, `no-ai` · Estimate: 2h

**Task:** In `src/dsa/`, test first:

1. `findDuplicateTitles(tasks)` in O(n) using a `Map` or `Set`
2. `tagFrequency(tasks)` returning tags sorted by count
3. `mergeTaskLists(a, b)` merging two lists sorted by due date in O(n + m)

**Acceptance criteria**

- [ ] Each function has a comment stating its time and space complexity, and why
- [ ] For #1, also write the naive O(n²) version and a small benchmark showing the difference with 10,000 tasks

---

## #10 DSA 2: Stacks, and an undo feature

Labels: `sprint-1`, `dsa`, `tdd`, `no-ai` · Estimate: 2h

**Task:** Implement a generic `Stack<T>` class test first, then use two stacks to add **Undo** and **Redo** (Ctrl+Z and Ctrl+Shift+Z) to the Task Board.

**Acceptance criteria**

- [ ] `Stack<T>` has `push`, `pop`, `peek`, `size`, `isEmpty`, all O(1)
- [ ] Undo and redo work for add, move and delete
- [ ] Doing a new action after undo clears the redo stack (tested)

---

## #11 Sprint 1 retro

Labels: `sprint-1` · Estimate: 0.5h

**Task:** Write `docs/retros/sprint-1.md` answering: what went well, what was hard, what you'd do differently, and how AI helped or got in the way.
