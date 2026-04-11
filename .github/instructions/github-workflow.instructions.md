---
description: "Use when working on GitHub issues, pull requests, release workflow changes, or repo automation. Enforces gh CLI-first GitHub operations and release-safe commit conventions."
name: "GitHub Workflow Rules"
---

# GitHub Workflow Rules

- Use `gh` CLI for GitHub actions:
  - issue read/update/create
  - branch create
  - pull request create/update
  - pull request review actions
- Prefer `gh` over MCP tools for issue/PR lifecycle operations.
- Use terminal/git for local repository operations:
  - fetch/sync branches
  - create/switch branches
  - commit/push
  - build/test/lint

## Release-Safe Commits

- For user-facing fixes/features expected to ship, use conventional commits that trigger semantic-release:
  - `fix:` for patch
  - `feat:` for minor
- Avoid using only `refactor:` or `chore:` when a release is expected.
- When resolving a GitHub issue, include a closing footer in commit body and/or PR body:
  - `Fixes #<issue-number>`

## Pull Request Defaults

- Open PRs against the repository default branch unless the user asks otherwise.
- Enable auto-merge by default unless the user explicitly opts out or repository policy blocks it.
- If `gh` cannot perform a required action, state the blocker and request direction before using MCP fallback.
