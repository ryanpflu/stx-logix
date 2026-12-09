---
name: brief-from-discovery
description: Turn discovery call transcripts, the client's asset-request answers and competitor research into brand/brand-brief.md and brand/proof.yaml. Use after the discovery call, or when new client material arrives that changes what we know about the business.
---

## Inputs
- Everything in `discovery/transcripts/`, plus any notes or files the client sent.
- `brand/industry.md` (copied from the industry pack).
- The current `brand/brand-brief.md` and `brand/proof.yaml`, if already partly filled.

## Steps
1. Read every transcript and file in full before writing anything. List, for yourself, each
   fact, customer question, story, promise and number you find, with where it came from.
2. Fill `brand/brand-brief.md` section by section, keeping its headings and comments.
   - Use the customer's words from the transcripts for §2 ("Words they use"), not marketing language.
   - §4 "Why them": only differences the owner can back up. Put "friendly", "personalized",
     "experienced" and similar under table stakes.
   - §5 Competitors: only facts checked on each competitor's live site, with URL and date. If you
     can't check one, leave the cell `[NOT CHECKED]`. Never infer a competitor's capability from
     what their site doesn't mention.
   - §8 and §9: start from `brand/industry.md`'s required notices and typical pages.
   - Anything you don't know: `[NEEDS CLIENT]`. Never guess.
3. Add every provable fact to `brand/proof.yaml` with its source ("Owner, discovery call
   YYYY-MM-DD, ~minute 23") and leave `approved_by` empty for the client to confirm.
4. Collect every question customers ask (transcript, reviews, the owner's list) into
   `brand/brand-brief.md` §10 under a "Customer questions" heading; they become FAQs.
5. Add a line to `brand/decisions.md` for any decision the owner stated outright.

## Done
Report in plain words: what's filled, the `[NEEDS CLIENT]` items as a short list of questions
to send the client, and any contradictions between sources (quote both). Don't send anything to
the client yourself.
