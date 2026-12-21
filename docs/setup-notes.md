# Setup notes

My local development environment for task-board.

## Tools

| Tool    | Version        | Installed with |
| ------- | -------------- | -------------- |
| Node.js | v26.15.1 (LTS) | fnm            |
| pnpm    | 10.32.1        | Corepack       |
| Git     | 2.56.0         | Homebrew       |

The Node version is pinned in `.node-version` at the repo root.

## Editor

- VS Code with the ESLint and Prettier extensions

## AI assistant

- Claude Code, signed in and working in this repo

## What tripped me up

- Node v23 wasn't LTS.

## How to check your setup

```bash
node -v
pnpm -v
git --version
```
