# How we work

## Flow for every ticket

1. Assign the issue to yourself and move it to **In progress**.
2. Create a branch from `main`: `feat/12-short-name`, `fix/12-short-name` or `chore/12-short-name` (12 = issue number).
3. Work in small commits using [Conventional Commits](https://www.conventionalcommits.org/): `feat: add task filter`, `test: cover empty list`, `fix: ...`, `chore: ...`.
4. Open a pull request early as a **draft** if you want feedback. Mark it ready when the acceptance criteria are met.
5. Fill in the PR template, including the AI usage section.
6. Request review from the tech lead (Claude). Address every comment with a change or a reply.
7. Merge with **squash and merge** once approved and CI is green. Delete the branch.

## Definition of done

- All acceptance criteria in the issue are met.
- Tests are included (see Testing below) and pass in CI.
- `pnpm lint` and `pnpm typecheck` pass.
- No `any`, no commented-out code, no stray `console.log`.
- The PR description explains what changed and why.

## Testing (pragmatic TDD)

- **Logic** (pure functions, data transforms, validation, later API handlers): write the failing test first, make it pass, then refactor. Your commit history should show it (`test:` commit before `feat:`).
- **UI**: build it, then add tests once it works.
- CI blocks merging if any test fails.

## AI usage policy

AI assistants (Claude Code, Copilot, etc.) are allowed, like on most teams, with these rules:

- **You own every line.** If you can't explain it in review, it doesn't merge.
- **Disclose in the PR** what the AI helped with and what you changed or rejected.
- **Tickets labeled `no-ai`** must be done without AI code generation. You may ask an AI to explain a concept, but not to write the solution.
- Never paste secrets, keys or private data into an AI tool.
- Prefer giving the AI a failing test as the target rather than an open-ended prompt.

## Labels

- `sprint-1`, `sprint-2`, ... which sprint the ticket belongs to
- `no-ai` no AI code generation
- `dsa` data structures and algorithms practice
- `tdd` test-first required
- `a11y`, `css`, `tooling`, `typescript` topic areas
