# Review rubric

What the `critic` subagent grades against. Keep it short; a rubric nobody can hold in their head
doesn't get applied. Add a line when the client corrects the same thing twice (and note it in
`brand/decisions.md`). Industry checks come from `brand/industry.md`.

Each check is **pass**, **fail**, or **n/a**. A draft passes only if no check fails.

## A. Copy (every page and article)
1. **Customer first.** The opening names the reader's situation in their own words (brief §2) before it talks about the business.
2. **One job.** The page does the job the brief's page list gives it, and every section moves toward its primary action.
3. **Real differences.** It leads with a difference from brief §4, not a table-stakes claim ("friendly", "personalized", "state-of-the-art").
4. **Proof only.** Every fact, number, credential, promise and quote traces to an id in `proof.yaml`. Nothing invented, no placeholder testimonials. Anything unproven is marked `[NEEDS PROOF]`, not written as fact.
5. **Voice.** Reads like the "This" sample in `voice-samples.md` and unlike the "Not this" sample: sentence length, warmth, formality. Cite a passage from each.
6. **Plain words.** About 8th-grade reading level, short paragraphs, no words from the brief's never-use list, no filler ("In today's world", "We pride ourselves").
7. **Local and specific.** At least one detail that wouldn't survive swapping in another business's name or city.
8. **Clear next step.** The call to action uses the brief's exact wording and says what happens after the click or call.
9. **Compliance.** Meets every rule in `brand/industry.md` that applies to this page.

## B. Search and AI answers (pages with search intent)
10. **Title and description.** Title under ~60 characters with the service and place; meta description under ~155 characters that a person would click.
11. **Answer-first FAQs.** Each FAQ answer's first sentence stands alone as the answer. 3–8 questions, drawn from real questions in the discovery transcript.
12. **Headings carry the argument.** Someone reading only the headings understands what's offered and what to do.

## C. Rendered page (review-page only; needs screenshots at 1280px and 375px)
13. **First view.** On both widths, the first screen shows what the business is, who it's for, and the primary action, without scrolling.
14. **Tokens and VISID.** No off-palette colors; invariants in `design/VISID.md` hold (one CTA color use, one primary action per section, photo or graphic, not both).
15. **Images.** Consistent with `images/STYLE.txt`; none breaks `NEG.txt`; none presents AI/stock as the client's real team, place or work; alt text describes the picture.
16. **Mobile.** No horizontal scroll, tap targets comfortable, text readable without zooming, nothing overlapping.

## Verdict format (the critic returns exactly this)
```
verdict: pass | revise
checks_failed: [numbers]
1. [check #] [quote or screenshot location] → [what to change]
2. ...
3. ...
```
At most three findings, the strongest first. The critic never rewrites the draft.
