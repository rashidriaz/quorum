---
description: Run an iterative Codex CLI review loop against a document, artifact, plan or diff — snapshot the target, drive `codex exec` in a read-only sandbox with a review prompt, apply the fixes that are actually warranted, and repeat until Codex approves or a round cap is reached. Trigger with /codex-loop.
command: codex-loop
---

# Codex review loop

Sets up and drives the same loop used to get an architecture plan reviewed by the local `codex`
CLI: feed it a target non-interactively, read back a structured verdict, fix what's genuinely
wrong, resubmit — until it says `VERDICT: APPROVE` or a round cap is hit. Works against a claude.ai
artifact, a local file, a git diff, or arbitrary pasted content; not specific to any one project.

## Prerequisites

- The local `codex` CLI installed and signed in — confirm with `codex --version` before anything
  else. If it fails, say so plainly and stop. Don't fall back to a different reviewer and don't
  claim a review happened when it didn't.
- A clear target to review and, where possible, an explicit checklist to review it against (a
  "Requirements"/FR-NFR section already inside the target, a project's own coding-standards or
  review-rubric file, or whatever the user names). Ask only if nothing points to one.

## Steps

1. **Resolve the target and the checklist.**
   - Artifact (a claude.ai link or slug): read it with the artifacts `read_artifact` tool.
   - Local file: read it directly — no copy needed for reading, only for what Codex consumes (step 2).
   - Git diff: `git diff <base>...HEAD` (or whatever range the user gives) captured to the snapshot.
   - Pasted/inline content: use it as-is.
   - Checklist: prefer one already inside the target over inventing one. A planning document's own
     "Functional/Non-Functional Requirements" section is usually it.

2. **Snapshot to the session scratchpad, never the live target.** Write the current content to
   `<scratchpad>/<name>-review-round-<N>.<ext>`. Codex reads this copy; every fix in step 6 is
   applied to the *real* target (the artifact, the file, the branch) — never to the snapshot itself,
   which exists only so Codex has something to read in its own sandbox.

3. **Round cap and state.** Default to at most 4 rounds unless the user asks for more. Keep a short
   `update_plan` tracking the round number and what's still open, so the loop doesn't run silently.

4. **Run Codex non-interactively, read-only:**
   ```
   codex exec --skip-git-repo-check -s read-only -o <scratchpad>/codex-verdict-<N>.txt "<prompt>"
   ```
   Build `<prompt>` to:
   - Name the checklist explicitly and say it is authoritative for this review.
   - List concretely what to check: any checklist item with no visible coverage elsewhere in the
     target, any contradiction between two sections, any concrete feasibility problem with a stated
     technical choice, anything the checklist implies that the rest of the target doesn't support.
   - Say explicitly **not** to invent new scope, new requirements, or scope additions — consistency,
     completeness and feasibility against what's already written, nothing else.
   - State the target's actual altitude up front (an architecture plan is not an implementation
     spec and shouldn't be faulted for omitting line-level detail that belongs to a later phase; a
     PR diff is not a design doc and shouldn't be faulted for not re-litigating the design).
   - End with exactly one of two lines, verbatim, so the result parses cleanly:
     `VERDICT: APPROVE`, or `VERDICT: CHANGES_NEEDED` followed by a bullet list of concrete,
     located findings (section/file + what's wrong).
   - From round 2 on, tell Codex what changed since its last pass (a short list) and ask it to
     check specifically whether those changes resolved its own prior findings — not just re-run cold
     on the whole thing again.

5. **Read the verdict file.** `VERDICT: APPROVE` → stop, report success and which round it took.

6. **`VERDICT: CHANGES_NEEDED` → triage every bullet before touching anything:**
   - **Real and in scope** (a genuine contradiction, a checklist item with no coverage, a concrete
     feasibility problem with something actually stated): fix it, on the *real* target, not the
     snapshot.
   - **Out of scope or wrong altitude** (implementation detail a planning document shouldn't carry
     yet, a requirement nobody asked for): don't apply it. Note briefly why, so round N+1's prompt
     can tell Codex it was considered and deliberately deferred, not missed.
   - Never apply a finding you can't justify against the checklist — a loop that obeys every
     reviewer comment blindly drifts from what was actually asked for.

7. **Loop:** re-snapshot the updated target, back to step 4 with the "what changed" note. Stop at
   approval or the round cap, whichever comes first.

8. **Round cap reached without approval:** report plainly what's still open and why (genuinely
   deferred vs. not yet addressed). Never report an approval that didn't happen.

## Notes

- Always `-s read-only`: this loop only ever reads and produces text through Codex, never lets it
  execute commands or touch files on its own side.
- Snapshots and verdict files live in the scratchpad only — working artifacts, not deliverables.
- If `codex` itself fails (auth, crash, timeout), report that plainly. Don't retry in a sleep loop
  and don't silently treat a tool failure as approval.
