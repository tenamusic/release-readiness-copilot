# Release Readiness Copilot

An assignable Rovo agent (Atlassian Forge) that answers one question for a
software team: **"Are we actually ready to ship this release?"**

Assign a "Release readiness check" Jira issue to the agent (or @mention it).
It runs structured checks via reusable `rovo:action` tools and posts a
readiness report as a comment, with a clear **GO / GO-WITH-RISKS / NO-GO**
verdict and an evidence table linking every claim:

1. `getReleaseBlockers` — open blocker/critical issues in the fixVersion, incl. stale ones
2. `getLinkedWorkStatus` — linked issues and "is blocked by" chains across projects
3. `getPullRequestStatus` — linked Bitbucket PRs: unmerged, unreviewed, failing builds
4. `getReleaseNotesCoverage` — done issues missing from the Confluence release-notes page
5. `draftReleaseNotes` — generates a formatted release-notes draft from done issues
6. `postReadinessReport` — writes the verdict + evidence table back to the Jira issue

Because the checks are standalone actions, other Rovo agents and Rovo Chat can
invoke them individually.

## Status (2026-11-25)

Skeleton only: `manifest.yml` structure + folder layout. Implementation is
Phase 1 (Nov 28 – Dec 4) in `../PLAN.md`. Deployment requires the user's own
Atlassian Cloud developer site and Forge CLI (`forge register` / `deploy` /
`install`) — exact commands will be provided.

## Layout

```
manifest.yml   Forge manifest (rovo:agent + actions)
src/index.js   Action dispatcher stub (handlers land in Phase 1)
```

Entry for **Codegeist 2026** (Devpost), category *Apps for Software Teams*,
bonus track *Best Agents*. Submission deadline: **Dec 23, 2026, 05:00 JST**.
