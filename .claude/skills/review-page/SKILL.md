---
name: review-page
description: Rendered review of one page or the whole site — build checks, screenshots at desktop and mobile, and the critic's page review. Use before sending a preview to the client and before launch.
---

## Steps
1. `cd site && npm run build`. Fix any failing check before going on (the checks are listed in
   `site/README.md`).
2. `npm run preview` in the background, then `npm run shots` (optionally with page paths:
   `npm run shots -- / /services/`). Screenshots land in `review/screenshots/<date>/` at 1280px
   and 375px, full page.
3. Look at every screenshot yourself first and fix anything plainly broken (overflow, overlapping
   text, missing images, broken layout). Rebuild and reshoot.
4. Start the `critic` subagent with only: the page files, the screenshot paths, and the copy
   drafts in `review/drafts/` if they exist. Ask for rubric sections A–C.
5. Fix findings, at most two rounds, as in `write-page`.
6. Stop the preview server.

## Done
Report per page: verdict, anything still failing, and anything you couldn't check (for example,
screenshots that didn't render). An unchecked item is reported as pending, never as passed.
