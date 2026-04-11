---
name: issue-to-release-pr
description: "Work a GitHub issue end-to-end: create/update a branch from the default branch, implement and validate fixes, commit with conventional commits that trigger semantic-release when needed, open a PR, and enable auto-merge. Use when asked to work on an issue and ship it."
argument-hint: "Issue number or URL and short implementation goal"
user-invocable: true
---

# Issue To Release PR

## When To Use

- User asks to work on a GitHub issue from start to finish.
- User wants implementation + commit + PR creation.
- User wants release-aware commit messages and auto-merge.

## Inputs

- Issue reference: issue number or full URL.
- Repository owner/name if not obvious from context.
- Optional merge strategy override (default: squash + auto-merge enabled).

## Tooling Rules

- Use MCP GitHub tools for GitHub API operations.
- Do not use `gh` CLI for creating PRs, enabling auto-merge, reading/updating issues, or checking PR status.
- Use local git/terminal only for repository-local operations (branching, syncing with origin, committing, pushing, tests/build).
- If an MCP capability is unavailable, explicitly report the blocker and ask for direction before falling back.

## Procedure

1. Resolve issue context.

- Fetch the issue details (title, body, acceptance criteria, labels, state) using MCP issue tools.
- Extract requirements and non-goals.
- If requirements are unclear, ask focused clarifying questions before coding.

2. Create a fresh working branch from the remote default branch.

- Discover default branch from the repository metadata.
- Fetch origin and update local refs.
- Create/switch branch from `origin/<default-branch>` (not from stale local state).
- Ensure working tree is clean before starting implementation.

3. Implement the fix.

- Make minimal, targeted changes that satisfy acceptance criteria.
- Preserve project style and architecture.
- Avoid unrelated refactors unless explicitly requested.

4. Validate locally.

- Run relevant checks (build/tests/lint/type-check as available).
- If no tests exist, at least run build/type-check and spot-check behavior.
- Fix regressions introduced by the change.

5. Commit with a semantic-release-compatible conventional commit.

- Use `fix:` for bug fixes and `feat:` for feature work.
- Avoid `refactor:`/`chore:` as the only type when a release is expected.
- Include issue-closing footer in body: `Fixes #<issue-number>`.
- If app changes are intended to ship, ensure commit type will trigger release.

6. Push and open PR.

- Push branch with upstream.
- Create PR targeting the repository default branch using MCP pull request tools.
- Include concise summary, testing notes, and issue closing line.

7. Enable auto-merge unless user says otherwise.

- Set auto-merge on the PR (default strategy: squash) using MCP pull request tools.
- If branch protection/checks block immediate merge, keep auto-merge queued.

8. Report outcome.

- Share branch name, commit hash, PR URL, and whether auto-merge is enabled.
- Call out any blockers (required checks, approvals, conflicts).

## Decision Rules

- If issue is already closed: ask whether to create a follow-up issue/PR instead.
- If multiple issues are referenced: pick one primary issue and list secondary links.
- If no release should occur: allow non-release commit types only when user explicitly says so.
- If auto-merge is disallowed by repo policy: report policy block and stop after PR creation.

## Completion Checklist

- Issue requirements implemented.
- Branch created from up-to-date `origin/<default-branch>`.
- Validation completed or explicitly documented if skipped.
- Conventional commit used, with `Fixes #...` footer.
- PR opened against default branch.
- Auto-merge enabled (unless user opted out or policy blocked).
