# Pick-up prompt for a new session

Paste this as your first message in the new Claude Code session (same machine, different account) to resume the Quorum work with full context.

---

I'm resuming work on **Quorum** — a local, single-user control plane that centralizes a ticket's requirements, decisions, tests, tasks and agent runs in one database, so Claude Code and Codex CLI agents work from shared context instead of re-derived prose, mechanical work runs as deterministic scripts instead of model calls, and a cross-agent review council (Claude reviews Codex's work, Codex reviews Claude's) gates every merge. Nothing is scaffolded on disk yet — this is still the planning/design phase.

Everything from the prior session is exported at **`D:\quorum`** — read `D:\quorum\README.md` first, it's the authoritative status index. In short:

**Architecture plan** — settled. Live at https://claude.ai/artifact/LPdTRarQSWrduFEq8uWp7X (if this account can't open it, the full HTML is at `D:\quorum\architecture-plan\index.html`). It went through two rounds of adversarial review by the local `codex` CLI and all three diagrams were redrawn by Codex (grid-aligned, labeled arrows, one accent color `#D97757`). Covers FR1–FR22/NFR1–NFR10, system architecture, ticket lifecycle (ticket branch → per-task worktrees forked from it → opposite-provider cross-review → serialized merge → ticket e2e → PR → gated Jira write-back), incoming-PR-review orchestration with dedup-safe `ReviewCycle` claiming, a lifecycle-wide local RAG (pgvector) scope, data model, code structure, and a 7-phase rollout. Treat it as the source of truth for what Quorum actually is.

**Dashboard design** — in progress, live at https://claude.ai/artifact/414XYvfk7sraZL18kpGc8U (a Design-canvas artifact; source files also at `D:\quorum\design\project\`). Only one artboard exists (`Main.dc.html`, the Ticket Board), and **it has a known information-architecture bug to fix first**:

- **Tickets screen** should be a plain registry (ticket key, title, status, last activity) — strip out the task-count/agent-avatar rollup currently baked into each card.
- **Document Graph** (ticket-scoped, not yet built) is where the `Task` breakdown belongs: each task's worktree, which agent authored it, branch, cross-review status.
- **Orchestration** is a **global** screen (not ticket-scoped, not yet built): a live table of every running `AgentRun` across every ticket, with the ability to spawn a new one — this is the actual "create/view ongoing orchestration" screen, still missing.
- PR Reviews, Roles, Secrets, Settings stay global/system-wide (not ticket-scoped).

Design direction: minimalist, dark-mode default, strict three-tone palette (near-black background, off-white ink, one clay accent `#D97757`), inspired by Claude's own product UI and the Stripe dashboard. Built using the `taste-skill:minimalist-skill` skill, adapted for a dense dashboard (skip its marketing-site bento/hero/serif guidance, keep the warm-monochrome restraint and no-heavy-shadow rules).

**What I need you to do next:**
1. Read `D:\quorum\README.md` and the architecture plan for full context.
2. Fix the Tickets artboard (`Main.dc.html`) per the IA correction above.
3. Build the Orchestration artboard next (global live-run table + spawn action), then continue with Document Graph, PR Reviews, Roles, Secrets, Settings, and a Components-library artboard (every component, every state) — per the original two-part design brief (component library + full pages).
4. A reusable `/codex-loop` skill exists at `D:\quorum\codex-review-loop-skill\SKILL.md` for driving an iterative Codex CLI review loop against any document/artifact/diff — copy it to `~/.claude/skills/codex-review-loop/` if this account doesn't already have it, and use it again once the design or plan needs another adversarial pass.

Project name is **Quorum** (not finally confirmed — Anvil/Forge/Loomwork were alternatives discussed, feel free to revisit).
