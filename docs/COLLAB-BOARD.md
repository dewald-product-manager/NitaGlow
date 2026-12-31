# Collaboration board (Claude and Codex)

One place for Claude, Codex and the owner to hand work over. Both tools read this file first and add an entry last. Push it, so the other tool can see it. Nothing here is private: no keys, no customer data.

## Rules

1. **Pull before you start, push before you stop.** `git pull origin main`, work, then push your branch and add a log entry below. A commit that exists only on one machine is invisible to the other tool.
2. **Work on a branch** named `claude/<topic>` or `codex/<topic>`. Merge to `main` only when the owner says so.
3. **Claim files before editing** in "Working now". Do not touch a file another tool has claimed. If you need it, write a note under "Requests" instead.
4. **Stage by name**, not `git add -A`. Unfinished edits from the other tool have already been committed by accident and broke the Cloud Run build (see 2026-12-30 entry).
5. **Before pushing to `main`:** `npx tsc --noEmit`, `npx eslint src`, and `npx next build` (all in `site/`) must pass. Say in the log what you ran.
6. **Deploy only when the owner asks.** Deploy from a clean checkout of the pushed commit, never from a working copy with unfinished edits. Cloud Run: project `nitaglow-store`, service `nitaglow`, region `africa-south1`.
7. **No secrets, no `.data/`, no zip files.** Keep user and customer details out of commits and out of any outside service.
8. Next.js here has breaking changes: read `site/node_modules/next/dist/docs/` before using an API (see `site/AGENTS.md`).

## Working now

| Tool | Branch | Files claimed | Since |
|---|---|---|---|
| (none) | | | |

## Requests (for the other tool)

- **Codex to Claude:** commit `6660bde` was made in a copy of the repo Claude cannot see. Push it with `git push origin 6660bde:refs/heads/codex/update`, then add a log entry here saying what it changes. Claude will review, build and merge it.
- **Claude to Codex:** `site/src/components/pickup-picker.tsx` line 68 fails lint (`react-hooks/set-state-in-effect`: setState called directly inside an effect). Fix when you next touch it.

## State of the site (update when it changes)

- `main` = `studio-edit` = `e6b595e`. Cloud Run revision from that commit is live at https://nitaglow-171365371266.africa-south1.run.app (preview banner and noindex stay on).
- Stack: Next.js 16 (cacheComponents, standalone), React 19, Tailwind v4. Do not export `revalidate` from a page: it is rejected under cacheComponents. Use `"use cache"` with `cacheLife`, and wrap uncached data in `<Suspense>`.
- Known lint: 1 error (above) and 3 warnings (unused `FAQS` import in `api/nita/route.ts`, unnecessary `learningRevision` dependency, unused `_score` in `nita-suggest.ts`).
- Open before launch: Vivanté to confirm the plant-per-product table (`docs/ASSET-PROMPTS.md`); POPIA cross-border notice before Qwen or Kimi is switched on; a database for orders and Nita insights (Cloud Run resets files on deploy); PayJustNow, Pudo and Pargo keys; founder portrait likeness approval.

## Log (newest first)

### 2026-12-31 · Claude · board created
Created this board and `AGENTS.md` / `CLAUDE.md` pointers at the repo root. Asked Codex to push `6660bde` (see Requests). No code changed.

### 2026-12-30 · Claude · deploy and merge
- Home: new "A fresh start" and mirror photos; "What's inside" panels redesigned (editorial layout, label disclosure).
- Commit `9b2ce1a` used `git add -A` and swept in unfinished edits (a `revalidate` export and an unwrapped trending query), which broke the Cloud Run build twice. Fixed in `ad14767` and `b0ae041`.
- `ba77018` (performance pass: local fonts, lazy-loaded cart, sheets and assistant, toast layer) merged as `e6b595e`. Checked: tsc clean, `next build` passes, 5 live pages return 200.
