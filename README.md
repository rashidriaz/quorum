# Quorum — exported workspace

Exported 2026-12-07 so this can be picked up from another Claude account on this machine.

## What Quorum is

A local, single-user control plane that centralizes a ticket's requirements, decisions, tests,
tasks and agent runs in one database — so Claude Code and Codex CLI agents work from shared
context instead of re-derived prose, repetitive mechanical work runs as deterministic scripts
instead of model calls, and a cross-agent review council gates every merge. This folder holds
the architecture docs and design exports only — reference material, not the code. The code
lives at `D:\projects\quorum`.

## Live links (same Claude account that created them — open with that account, or ask a new
session to re-read these slugs if you've switched accounts)

- **Architecture plan** (reviewed by Codex twice, diagrams redrawn): https://claude.ai/artifact/LPdTRarQSWrduFEq8uWp7X
- **Dashboard design canvas — rebuilt 2026-12-07 under a different Claude account** (the original
  `414XYvfk7sraZL18kpGc8U` is not readable from this account; this is the current, complete one —
  all 9 artboards, IA fix included): https://claude.ai/artifact/RuDEWg6x9cKtAcrSvBqYB7

## What's in this folder

| Path | What it is |
|---|---|
| `architecture-plan/index.html` | Offline snapshot of the architecture plan artifact (open directly in a browser). |
| `design/project/canvas.json`, `design/project/Main.dc.html` | The design canvas's own source files (Ticket Board artboard) — these are also live on the artifact above. |
| `codex-review-loop-skill/SKILL.md` | A reusable Claude Code skill (`/codex-loop`) that drives an iterative Codex-CLI review loop against any document/artifact/diff. Copy this into `~/.claude/skills/codex-review-loop/` on the other account to reuse it there. |
| `codex-outputs/` | Raw output from the two Codex review rounds and the diagram-redraw run — kept for reference, not needed to continue. |
| `session-export/session-export.zip` | Full transcript export of this Claude Code session (conversation + subagent transcripts + metadata). |

## Where things actually stand — read this before continuing

1. **Architecture plan**: essentially settled. Two rounds of adversarial review by the local
   `codex` CLI (round 1: 14 findings, round 2: down to implementation-level detail that belongs
   in later phases, not the architecture doc). All three diagrams were redrawn by Codex with
   proper grid alignment, labeled arrows and a single accent color (`#D97757`, matching the
   dashboard design).
2. **Dashboard design — complete, 10 artboards, rebuilt + extended 2026-12-07.** The IA fix is in:
   Tickets is a plain registry (key/title/status/last activity, no task-count/agent rollups).
   **Planning** is new — reached from Tickets' "Fetch ticket" or a draft-status ticket row: shows
   the Jira summary + acceptance criteria, a chat panel to discuss scope with the agent, and a
   "propose sub-tasks" flow that hands off to Document Graph once approved. **Document Graph**
   now has 5 tabs: Sub-tasks (local-only, explicit done/not-done checkbox per row, never written
   back to Jira), Tests (ticket-level tests, then grouped per sub-task), Chat (the ticket's
   conversation with the agent, filterable by sub-task), Linked documents, Activity.
   **Orchestration** has a Table/Graph toggle — Graph renders the actual pipeline for a selected
   ticket (branch → parallel task forks, each → its cross-reviewer → merge → ticket e2e → PR) as
   boxes-and-arrows, plus the live AgentRun table with a spawn-run modal. PR Reviews, Roles,
   Secrets, Settings stay global/system-wide. Components covers every component in every state.
   A shared `Sidebar` component drives nav highlighting. Interactive throughout: toggles, modals,
   tab switches, and row actions (cancel/retry/revoke) all change real component state, not just
   link between pages.
3. **Project name**: using **Quorum** throughout; **Anvil**, **Forge**, **Loomwork** were the
   alternatives discussed, not yet finally confirmed.
4. **Code lives at `D:\projects\quorum`** (Phase 0 of the rollout plan is done there — Go
   module + Wails v2 scaffold). This folder (`D:\quorum`) stays reference-only.

## Design brief (for continuing the dashboard)

Minimalist, dark-mode-default, strict three-tone palette (near-black background, off-white ink,
one clay accent `#D97757`), inspired by Claude's own product UI and the Stripe dashboard. Full
brief and component list are in the architecture plan artifact's conversation history (see the
session export) if more detail is needed than what's on the canvas already.

## Reusable tooling

- **`/codex-loop` skill** (`codex-review-loop-skill/SKILL.md`): drives a Codex CLI review loop
  (snapshot → `codex exec --skip-git-repo-check -s read-only` → parse verdict → fix what's
  genuinely in scope → repeat) against any document, artifact or diff. Already used twice on the
  architecture plan.
