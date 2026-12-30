// Generates the 5 screens missing from the Stitch export, matching the
// existing glass-theme/tailwind-token system already used by the other 14.
const fs = require("fs");
const path = require("path");

const HEAD = (title) => `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} — Conclave</title>
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
  <script id="tailwind-config" src="../../tailwind.config.js"></script>
  <link rel="stylesheet" href="../../glass-theme.css">
  <link href="https://fonts.googleapis.com/css2?family=Afacad+Flux:wght@600;700&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@500;600&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet">
  <style>
    .material-symbols-outlined { display: inline-block; width: 1em; height: 1em; line-height: 1 !important; box-sizing: content-box; overflow: hidden; white-space: nowrap; direction: ltr; vertical-align: middle; }
    [hidden] { display: none !important; }
  </style>
</head>
<body class="bg-light-surface dark:bg-dark-surface frost-backdrop text-light-on-surface dark:text-dark-on-surface font-body antialiased transition-colors duration-state-change ease-state-change">
  <div class="min-h-screen flex">`;

const SIDEBAR = (active) => {
  const item = (href, icon, label, key, badge) => `
          <a href="${href}" class="flex items-center ${badge ? "justify-between" : ""} gap-gutter-sm px-gutter-md py-gutter-sm rounded ${active === key ? "bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container" : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high"} font-label text-label-lg transition-colors duration-state-change ease-state-change">
            <span class="flex items-center gap-gutter-sm">
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">${icon}</span>
              <span data-design-text-token="label-lg">${label}</span>
            </span>${badge ? `<span class="font-mono text-mono-sm text-light-primary dark:text-dark-primary" data-design-text-token="mono-sm">${badge}</span>` : ""}
          </a>`;
  return `
    <aside class="w-[220px] shrink-0 min-h-screen border-r border-light-outline-variant/70 dark:border-dark-outline-variant/70 bg-light-surface-container-low/80 dark:bg-dark-surface-container-low/75 frost-panel flex flex-col justify-between p-gutter-md">
      <div class="flex flex-col gap-gutter-lg">
        <a href="../tickets-board/TicketsBoard.html" class="flex items-center gap-gutter-sm px-gutter-sm py-gutter-xs">
          <span class="w-6 h-6 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center font-mono text-mono-sm font-semibold">C</span>
          <span class="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="headline-md">Conclave</span>
        </a>
        <nav class="flex flex-col gap-gutter-xs" aria-label="Primary navigation">${item("../tickets-board/TicketsBoard.html", "view_kanban", "Tickets", "tickets")}${item("../document-graph/DocumentGraph.html", "account_tree", "Doc Graph", "docgraph", "CON-142")}${item("../orchestration/Orchestration.html", "terminal", "Orchestration", "orchestration")}${item("../pr-reviews/PRReviews.html", "rate_review", "PR Reviews", "prreviews")}
          <div class="my-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant"></div>${item("../roles/Roles.html", "badge", "Roles", "roles")}${item("../secrets/Secrets.html", "key", "Secrets", "secrets")}${item("../settings/Settings.html", "settings", "Settings", "settings")}
          <div class="my-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant"></div>${item("../style-guide/StyleGuide.html", "palette", "Style Guide", "styleguide")}${item("../component-catalog/ComponentCatalog.html", "widgets", "Components", "components")}
        </nav>
      </div>
      <div class="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-gutter-sm px-gutter-xs">
        <span class="w-7 h-7 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center font-label text-label-sm">AK</span>
        <div class="min-w-0">
          <div class="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface" data-design-text-token="label-sm">Alex Kim</div>
          <div class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="mono-sm">bili :8787</div>
        </div>
      </div>
    </aside>`;
};

const PAGE_HEADER = (title, sub) => `
      <header class="flex flex-wrap items-center justify-between gap-gutter-lg pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div>
          <h1 class="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="headline-lg">${title}</h1>
          <p class="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">${sub}</p>
        </div>
      </header>`;

const FOOT = `
  <script>
    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        document.documentElement.classList.toggle("dark");
      });
    }
  </script>
</body>
</html>
`;

function write(relPath, html) {
  fs.mkdirSync(path.dirname(relPath), { recursive: true });
  fs.writeFileSync(relPath, html, "utf8");
  console.log(relPath, html.length, "bytes");
}

// ---------------------------------------------------------------------------
// 1. PR Reviews — the incoming-review queue, missing entirely (nav pointed
//    straight at a single PR before this). Maps to FR11.
// ---------------------------------------------------------------------------
{
  const row = (key, title, repo, agent, verdict, verdictClass, claimed) => `
        <a href="../pr-detail/PRDetail.html" class="group flex items-center gap-gutter-lg px-gutter-lg py-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change ease-state-change">
          <span class="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant w-20 shrink-0" data-design-text-token="mono-md">${key}</span>
          <div class="min-w-0 flex-1">
            <div class="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate" data-design-text-token="title-md">${title}</div>
            <div class="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">${repo}</div>
          </div>
          <span class="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm shrink-0" data-design-text-token="label-sm">${agent}</span>
          <span class="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full ${verdictClass} font-label text-label-sm shrink-0" data-design-text-token="label-sm">${verdict}</span>
          <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant w-28 text-right shrink-0" data-design-text-token="mono-sm">${claimed}</span>
          <a href="#" aria-label="Open in Azure DevOps" class="shrink-0 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary" onclick="event.stopPropagation()">
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">open_in_new</span>
          </a>
        </a>`;

  const html = `${HEAD("PR Reviews")}${SIDEBAR("prreviews")}
    <main class="flex-1 min-w-0 px-gutter-xl py-gutter-xl flex flex-col gap-gutter-lg">${PAGE_HEADER("PR Reviews", "Incoming PRs where you're a required reviewer · FR11 · one ReviewCycle per (PR, source revision)")}
      <div role="tablist" aria-label="Filter by verdict" class="flex items-center gap-gutter-sm">
        <button role="tab" aria-selected="true" tabindex="0" class="px-gutter-md py-gutter-xs rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg">All <span class="font-mono text-mono-sm">4</span></button>
        <button role="tab" aria-selected="false" tabindex="-1" class="px-gutter-md py-gutter-xs rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high font-label text-label-lg transition-colors duration-state-change ease-state-change">Reviewing <span class="font-mono text-mono-sm">2</span></button>
        <button role="tab" aria-selected="false" tabindex="-1" class="px-gutter-md py-gutter-xs rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high font-label text-label-lg transition-colors duration-state-change ease-state-change">Changes requested <span class="font-mono text-mono-sm">1</span></button>
        <button role="tab" aria-selected="false" tabindex="-1" class="px-gutter-md py-gutter-xs rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high font-label text-label-lg transition-colors duration-state-change ease-state-change">Conflicts <span class="font-mono text-mono-sm">1</span></button>
      </div>
      <div class="flex flex-col gap-gutter-sm" role="list" aria-label="Pull requests awaiting review">
        ${row("!412", "Claim ReviewCycle uniquely on PR + source revision", "conclave/server", "Codex", "Reviewing", "bg-light-accent-container dark:bg-dark-accent-container text-light-on-accent-container dark:text-dark-on-accent-container", "claimed 4m ago")}
        ${row("!409", "Add fencing token to worktree lease sweeper", "conclave/cli", "Claude", "Reviewing", "bg-light-accent-container dark:bg-dark-accent-container text-light-on-accent-container dark:text-dark-on-accent-container", "claimed 11m ago")}
        ${row("!403", "Secrets screen: write-through to Windows Credential Manager", "conclave/server", "Claude", "Changes requested", "bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container", "replied 1h ago")}
        ${row("!398", "bili proxy: prefix-cache stats endpoint", "conclave/context-mcp", "Codex", "Conflicts", "bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container", "stale 3h ago")}
      </div>
    </main>
  </div>${FOOT}`;
  write("screens/pr-reviews/PRReviews.html", html);
}

// ---------------------------------------------------------------------------
// 2. Run Detail — single AgentRun drill-down, missing entirely. Orchestration
//    only had the live table (FR16); this is what a table row should open
//    into: token/compression stats (NFR6), the Decision Log (FR21), logs.
// ---------------------------------------------------------------------------
{
  const tab = (id, label, selected) => `<button role="tab" id="tab-${id}" aria-selected="${selected}" aria-controls="panel-${id}" tabindex="${selected ? "0" : "-1"}" class="px-gutter-md py-gutter-sm rounded-md font-label text-label-lg transition-colors duration-state-change ease-state-change ${selected ? "bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container" : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high"}">${label}</button>`;

  const decision = (chose, over, why) => `
          <li class="p-gutter-lg rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
            <div><span class="font-label text-label-sm text-light-primary dark:text-dark-primary" data-design-text-token="label-sm">Chose</span> <span class="text-body-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="body-md">${chose}</span></div>
            <div><span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Over</span> <span class="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-md">${over}</span></div>
            <div><span class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="label-sm">Why</span> <span class="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-md">${why}</span></div>
          </li>`;

  const html = `${HEAD("Run Detail")}${SIDEBAR("orchestration")}
    <main class="flex-1 min-w-0 px-gutter-xl py-gutter-xl flex flex-col gap-gutter-lg">
      <header class="flex flex-wrap items-center justify-between gap-gutter-lg pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div class="flex items-center gap-gutter-md">
          <a href="../orchestration/Orchestration.html" aria-label="Back to Orchestration" class="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_back</span>
          </a>
          <div>
            <h1 class="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="headline-lg">Run · a7f0e21</h1>
            <p class="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">CON-142 · Task &quot;Claim ReviewCycle uniquely&quot; · claude · worktree <span class="font-mono">/worktrees/con-142-t3</span></p>
          </div>
        </div>
        <span class="inline-flex items-center gap-gutter-xs font-mono text-mono-sm text-light-secondary dark:text-dark-secondary">
          <span class="w-2 h-2 rounded-full bg-light-secondary dark:bg-dark-secondary"></span>
          <span data-design-text-token="mono-sm">running · 00:14:32</span>
        </span>
      </header>

      <div role="tablist" aria-label="Run detail sections" class="flex items-center gap-gutter-xs">
        ${tab("overview", "Overview", true)}
        ${tab("logs", "Logs", false)}
        ${tab("context", "Context", false)}
        ${tab("decisions", "Decisions", false)}
      </div>

      <section role="tabpanel" id="panel-overview" aria-labelledby="tab-overview" class="grid grid-cols-1 lg:grid-cols-4 gap-gutter-lg">
        <div class="lg:col-span-3 p-gutter-xl rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
          <h2 class="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mb-gutter-md" data-design-text-token="title-md">Timeline</h2>
          <ol class="flex flex-col gap-gutter-sm font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <li data-design-text-token="mono-sm">00:00 — spawned · role=reviewer · account=acc-2</li>
            <li data-design-text-token="mono-sm">00:02 — retrieved 6 Finding rows via local RAG</li>
            <li data-design-text-token="mono-sm">00:09 — posted 3 inline findings</li>
            <li data-design-text-token="mono-sm">00:14 — awaiting reply (running)</li>
          </ol>
        </div>
        <div class="flex flex-col gap-gutter-md">
          <div class="p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
            <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase" data-design-text-token="mono-sm">Tokens</span>
            <div class="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="headline-md">18,204</div>
          </div>
          <div class="p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
            <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase" data-design-text-token="mono-sm">bili prefix-cache hit</span>
            <div class="font-headline text-headline-md text-light-secondary dark:text-dark-secondary" data-design-text-token="headline-md">93%</div>
          </div>
        </div>
      </section>

      <section role="tabpanel" id="panel-decisions" hidden aria-labelledby="tab-decisions">
        <ul class="flex flex-col gap-gutter-sm" aria-label="Decision log for this run">
          ${decision("Scope the fix to the shared merge-task guard.", "a per-caller guard in each of the 3 callers.", "one lazy fix at the shared choke point covers every caller; patching call sites individually leaves siblings unguarded.")}
          ${decision("Re-run the stale validation inside the setState updater.", "trusting the render-scoped snapshot.", "a check split from its write across two statements is a TOCTOU gap under concurrent calls.")}
        </ul>
      </section>
      <section role="tabpanel" id="panel-logs" hidden aria-labelledby="tab-logs">
        <pre class="p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant overflow-x-auto" data-design-text-token="mono-sm">[00:00:01] codex exec --resume con-142-t3
[00:00:04] mcp: get_ticket_context(ticket=CON-142) -> 6 requirements, 2 decisions
[00:02:11] rag: retrieved 6 Finding rows (threshold 0.78)</pre>
      </section>
      <section role="tabpanel" id="panel-context" hidden aria-labelledby="tab-context">
        <p class="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-md">Context passed to this run at spawn time: RoleDef (reviewer.md), 6 Requirement rows, 2 prior Decision rows, retrieved Finding rows above threshold.</p>
      </section>
    </main>
  </div>
  <script>
    document.querySelectorAll('[role="tab"]').forEach((tabEl) => {
      tabEl.addEventListener("click", () => {
        document.querySelectorAll('[role="tab"]').forEach((t) => {
          t.setAttribute("aria-selected", "false");
          t.setAttribute("tabindex", "-1");
          t.classList.remove("bg-light-primary-container", "dark:bg-dark-primary-container", "text-light-on-primary-container", "dark:text-dark-on-primary-container");
          t.classList.add("text-light-on-surface-variant", "dark:text-dark-on-surface-variant");
        });
        document.querySelectorAll('[role="tabpanel"]').forEach((p) => p.setAttribute("hidden", ""));
        tabEl.setAttribute("aria-selected", "true");
        tabEl.setAttribute("tabindex", "0");
        tabEl.classList.add("bg-light-primary-container", "dark:bg-dark-primary-container", "text-light-on-primary-container", "dark:text-dark-on-primary-container");
        document.getElementById(tabEl.getAttribute("aria-controls")).removeAttribute("hidden");
      });
    });
  </script>${FOOT}`;
  write("screens/run-detail/RunDetail.html", html);
}

// ---------------------------------------------------------------------------
// 3. Roles — one RoleDef markdown per agent role, missing entirely. FR15.
// ---------------------------------------------------------------------------
{
  const perm = (ok) => ok
    ? `<span class="material-symbols-outlined text-[16px] text-light-secondary dark:text-dark-secondary" aria-hidden="true">check</span><span class="sr-only">Allowed</span>`
    : `<span class="material-symbols-outlined text-[16px] text-light-on-surface-variant dark:text-dark-on-surface-variant" aria-hidden="true">close</span><span class="sr-only">Not allowed</span>`;
  const gated = () => `<span class="material-symbols-outlined text-[16px] text-light-accent dark:text-dark-accent" aria-hidden="true">lock</span><span class="sr-only">Gated</span>`;

  const card = (name, desc, read, write, merge, secrets, gatedMerge) => `
        <article class="p-gutter-lg rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
          <div>
            <h3 class="font-title text-title-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-md">${name}</h3>
            <p class="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">${desc}</p>
          </div>
          <table class="text-body-sm w-full" aria-label="${name} permissions">
            <thead class="text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <tr><th class="text-left font-label text-label-sm" data-design-text-token="label-sm">Read</th><th class="text-left font-label text-label-sm" data-design-text-token="label-sm">Write</th><th class="text-left font-label text-label-sm" data-design-text-token="label-sm">Merge</th><th class="text-left font-label text-label-sm" data-design-text-token="label-sm">Secrets</th></tr>
            </thead>
            <tbody><tr><td>${perm(read)}</td><td>${perm(write)}</td><td>${gatedMerge ? gated() : perm(merge)}</td><td>${perm(secrets)}</td></tr></tbody>
          </table>
          <button type="button" class="self-start px-gutter-md py-gutter-xs rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change ease-state-change">Edit markdown</button>
        </article>`;

  const html = `${HEAD("Roles")}${SIDEBAR("roles")}
    <main class="flex-1 min-w-0 px-gutter-xl py-gutter-xl flex flex-col gap-gutter-lg">${PAGE_HEADER("Roles", "One markdown file per agent role · injected automatically on every spawn of that role · FR15")}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        ${card("Planner", "Plan-mode: captures problem statement, FR/NFR list, success criteria as Requirement rows.", true, true, false, false, false)}
        ${card("Coder", "Implements a Task inside its own worktree; invokes ponytail for every coding decision.", true, true, false, false, false)}
        ${card("Reviewer", "Cross-review gate (FR7): the opposite CLI provider from the author. Approves or blocks merge.", true, false, true, false, true)}
        ${card("Tester", "Runs the ticket's e2e suite before conclave open-pr is allowed to fire.", true, false, false, false, false)}
      </div>
      <button type="button" class="self-start inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change">
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
        <span data-design-text-token="label-lg">New role</span>
      </button>
    </main>
  </div>${FOOT}`;
  write("screens/roles/Roles.html", html);
}

// ---------------------------------------------------------------------------
// 4. Secrets — FR22 / NFR8: credentials go straight to the OS credential
//    store, never a file or Postgres. Missing entirely.
// ---------------------------------------------------------------------------
{
  const row = (name, scope, rotated) => `
        <tr class="border-b border-light-outline-variant dark:border-dark-outline-variant">
          <td class="py-gutter-sm font-title text-title-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-md">${name}</td>
          <td class="py-gutter-sm font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="mono-sm">••••••••••••${Math.floor(Math.random() * 90 + 10)}</td>
          <td class="py-gutter-sm"><span class="px-gutter-sm py-0.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm" data-design-text-token="label-sm">${scope}</span></td>
          <td class="py-gutter-sm font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="mono-sm">${rotated}</td>
          <td class="py-gutter-sm text-right">
            <button type="button" class="px-gutter-sm py-0.5 rounded font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high" data-design-text-token="label-sm">Rotate</button>
            <button type="button" class="px-gutter-sm py-0.5 rounded font-label text-label-sm text-light-error dark:text-dark-error hover:bg-light-error-container dark:hover:bg-dark-error-container" data-design-text-token="label-sm">Revoke</button>
          </td>
        </tr>`;

  const html = `${HEAD("Secrets")}${SIDEBAR("secrets")}
    <main class="flex-1 min-w-0 px-gutter-xl py-gutter-xl flex flex-col gap-gutter-lg">${PAGE_HEADER("Secrets", "Written straight into the OS credential store, keyed by name · never a file, never Postgres · FR22 / NFR8")}
      <div class="p-gutter-md rounded-md bg-light-accent-container dark:bg-dark-accent-container text-light-on-accent-container dark:text-dark-on-accent-container flex items-center gap-gutter-sm">
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">shield_lock</span>
        <p class="text-body-sm" data-design-text-token="body-sm">Claude Code's and Codex's own sign-in is untouched — <span class="font-mono">claude login</span> / <span class="font-mono">codex login</span> keep their own storage. This page is only for credentials Conclave itself needs.</p>
      </div>
      <table class="w-full text-body-md" aria-label="Stored secrets">
        <thead>
          <tr class="border-b border-light-outline-variant dark:border-dark-outline-variant text-left font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <th class="py-gutter-sm" data-design-text-token="label-sm">Name</th><th data-design-text-token="label-sm">Value</th><th data-design-text-token="label-sm">Scope</th><th data-design-text-token="label-sm">Rotated</th><th class="text-right" data-design-text-token="label-sm">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${row("JIRA_API_TOKEN", "Global", "2026-11-02")}
          ${row("AZURE_DEVOPS_PAT", "Global", "2026-10-28")}
          ${row("EMBEDDING_API_KEY", "CON-142", "2026-12-20")}
        </tbody>
      </table>
      <button type="button" class="self-start inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change">
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
        <span data-design-text-token="label-lg">Add secret</span>
      </button>
    </main>
  </div>${FOOT}`;
  write("screens/secrets/Secrets.html", html);
}

// ---------------------------------------------------------------------------
// 5. Settings — FR17: phase→skill mapping, poll intervals, account pool,
//    worktree root; plus the HITL default toggle. Missing entirely.
// ---------------------------------------------------------------------------
{
  const section = (title, rows) => `
        <section class="p-gutter-xl rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
          <h2 class="font-title text-title-md text-light-on-surface dark:text-dark-on-surface" data-design-text-token="title-md">${title}</h2>
          ${rows}
        </section>`;
  const toggleRow = (label, desc, checked, id) => `
          <div class="flex items-center justify-between gap-gutter-lg py-gutter-xs">
            <div>
              <div class="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="label-lg">${label}</div>
              <div class="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="body-sm">${desc}</div>
            </div>
            <button type="button" role="switch" aria-checked="${checked}" aria-labelledby="${id}-label" id="${id}" class="shrink-0 w-11 h-6 rounded-full relative transition-colors duration-state-change ease-state-change ${checked ? "bg-light-primary dark:bg-dark-primary" : "bg-light-outline-variant dark:bg-dark-outline-variant"}">
              <span id="${id}-label" class="sr-only">${label}</span>
              <span class="absolute top-0.5 ${checked ? "left-[22px]" : "left-0.5"} w-5 h-5 rounded-full bg-white transition-all duration-state-change ease-state-change"></span>
            </button>
          </div>`;
  const inputRow = (label, value) => `
          <div class="flex items-center justify-between gap-gutter-lg py-gutter-xs">
            <label class="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="label-lg">${label}</label>
            <input type="text" value="${value}" class="w-64 px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm text-right text-light-on-surface dark:text-dark-on-surface focus-visible:outline-none" />
          </div>`;

  const html = `${HEAD("Settings")}${SIDEBAR("settings")}
    <main class="flex-1 min-w-0 px-gutter-xl py-gutter-xl flex flex-col gap-gutter-lg max-w-[900px]">${PAGE_HEADER("Settings", "Phase→skill mapping, poll intervals, account pool, worktree root · edited live, no redeploy · FR17")}

      <div class="p-gutter-md rounded-md bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container flex items-center gap-gutter-sm">
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">warning</span>
        <p class="text-body-sm" data-design-text-token="body-sm">Turning HITL off lets agents merge without your sign-off between review and merge. Mandatory cross-review and e2e gates still apply either way.</p>
      </div>

      ${section("Autonomy", toggleRow("Human-in-the-loop (default)", "Pause for your approval between review approval and merge.", true, "hitl"))}

      ${section("Account pool", `
          <div class="p-gutter-sm rounded bg-light-surface-container-low dark:bg-dark-surface-container-low text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-gutter-sm" data-design-text-token="body-sm">
            OAuth accounts are solo/manual use only per each CLI's own terms — never pooled for automatic dispatch. Only Console API keys are poolable.
          </div>
          <div class="flex items-center justify-between gap-gutter-lg py-gutter-xs">
            <div class="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="label-lg">acc-1 · Claude Console key</div>
            <span class="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary" data-design-text-token="mono-sm">4h 12m / 5h window</span>
          </div>
          <div class="flex items-center justify-between gap-gutter-lg py-gutter-xs">
            <div class="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface" data-design-text-token="label-lg">acc-2 · Codex Console key</div>
            <span class="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant" data-design-text-token="mono-sm">1h 03m / 5h window</span>
          </div>`)}

      ${section("Orchestration", `
          ${inputRow("Poll interval (PR reviews)", "90s")}
          ${inputRow("Worktree root", "/worktrees")}
          ${inputRow("Phase → skill: plan", "brainstorming, grilling")}
          ${inputRow("Phase → skill: coding", "ponytail")}`)}

      ${section("Notifications", toggleRow("Notify on HITL pause", "Desktop notification whenever a run is waiting on your approval.", true, "notify-hitl"))}
    </main>
  </div>
  <script>
    document.querySelectorAll('[role="switch"]').forEach((sw) => {
      sw.addEventListener("click", () => {
        const next = sw.getAttribute("aria-checked") !== "true";
        sw.setAttribute("aria-checked", String(next));
        sw.classList.toggle("bg-light-primary", next);
        sw.classList.toggle("dark:bg-dark-primary", next);
        sw.classList.toggle("bg-light-outline-variant", !next);
        sw.classList.toggle("dark:bg-dark-outline-variant", !next);
        const knob = sw.querySelector("span:last-child");
        knob.classList.toggle("left-[22px]", next);
        knob.classList.toggle("left-0.5", !next);
      });
    });
  </script>${FOOT}`;
  write("screens/settings/Settings.html", html);
}

console.log("--- part 2 of 2 done ---");
