# Oribi collaboration board

Shared status for Codex, Claude, and anyone working from this repository. Keep active work and handoffs here; link commits instead of copying large diffs.

## Current work

| Workstream | Status | Latest update | Next step |
| --- | --- | --- | --- |
| Mobile UX and accessibility | Implemented and pushed to `main` | Commit [`6660bde`](https://github.com/dewald-product-manager/Oribi/commit/6660bde) improves mobile navigation, enquiry forms, swipe decks, focus states, and reduced-motion behavior. | Run the project build and review the main routes on phone-sized viewports before calling the work device-verified. |

## Handoff notes

- The site deploys from `main` through the Cloudflare Worker configuration in `web/wrangler.jsonc`; a successful push is not evidence that the production deployment finished.
- The latest mobile work passed `git diff --check`. No build or device review was run for that commit.
- Preserve unrelated local files and untracked assets when working in this checkout.

## Update format

When work starts, add its workstream and owner/tool. When it changes state, record the date, commit or branch, what changed, what was verified, and the next action. Keep completed items in the table until a newer update supersedes them.
