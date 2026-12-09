---
name: write-page
description: Write or revise the copy for a website page or a blog article, build it into the site, and run it through the independent critic. Use for any new page, page rewrite, FAQ, or article.
---

## Inputs, in this order
1. `brand/brand-brief.md` — especially §2 (customer), §4 (why them), §9 (the page's job).
2. `brand/proof.yaml`, `brand/industry.md`, `brand/decisions.md` (newest lines win).
3. Any existing version of the page in `site/src/pages/`.
4. `brand/voice-samples.md` — read last, right before drafting.

## Steps
1. **Editorial brief.** Before drafting, write `review/drafts/<page>-brief.md` (private, never
   published) with:
   - The one reader: which customer from §2, in what situation, what they're worried about.
   - The page's job and its one primary action (from §9).
   - The two or three points that earn that action, each with its proof id.
   - The questions this reader asks (from the brief's customer questions), for the FAQ.
   - What would make this page generic, and how this one avoids it.
2. **Draft.** Write the copy into `review/drafts/<page>.md`, structured as the page will be
   (hero, sections, FAQ, call to action). Put `<!-- proof:P-00n -->` after any sentence that
   relies on a proof item. Anything you'd like to say but can't prove: `[NEEDS PROOF: ...]`.
3. **Build.** Put the copy into the page in `site/src/pages/` using the existing components
   (`Hero`, `Section`, `Faq`, `CtaBand`, `Photo`). Business name, phone and address come from
   `src/data/site.ts`, never typed in. Set the page `title` and `description`.
   Run `cd site && npm run build` and fix any check failures.
4. **Critic.** Start the `critic` subagent. Give it only these paths: `review/drafts/<page>.md`
   and the page file. Do not pass the editorial brief, your notes, or your opinion of the draft.
5. **Revise.** If the verdict is `revise`, fix the findings in both the draft and the page,
   rebuild, and send the revised paths to the critic again. **Two revisions at most.**
6. Save the last verdict to `review/drafts/<page>-verdict.md`, noting which revision it judged.

## Done
Tell the person: the page is built (and how to preview it), the critic's last verdict, any
`[NEEDS PROOF]` or `[NEEDS CLIENT]` items, and anything still failing after two revisions.
A failing verdict is reported, never hidden or re-graded yourself. Then suggest `make-images`
for the page if it still uses placeholder images.
