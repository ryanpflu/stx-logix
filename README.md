# Website Starter Kit

A repeatable process for building small-business websites with Claude, adapted from the
engage2learn Marketing OS and cut down for one operator (you) and one client at a time.

The idea it keeps from e2L: **Claude writes well only when it already knows the business.**
So the order is knowledge first, design second, pages third, and every piece of copy or
imagery goes through a separate critic before the client sees it.

What it drops: the library buckets, GitHub roles, claims-logging hooks, evals, multi-operator
publishing, owner-voice corpora and video/deck suites. A small business doesn't need them.

---

## What's in here

```
website-starter/
  README.md            ← this file: the process, phase by phase
  template/            ← copy this folder once per client; it becomes the client's repo
    CLAUDE.md          ← always-loaded instructions for Claude
    brand/             ← brand-brief.md, proof.yaml, voice-samples.md, decisions.md
    discovery/         ← interview guide, voice calibration, asset request list
    design/            ← tokens.json (colors/type), VISID.md (visual rules), directions/
    images/            ← STYLE.txt, NEG.txt, prompts/, shot-list.md, build-prompt.sh
    review/            ← rubric.md (what the critic grades against)
    _claude/agents/    ← critic.md: the independent reviewer subagent
    _claude/skills/    ← brief-from-discovery, write-page, make-images, review-page
                         (renamed to .claude/ when you start a client; see below)
    site/              ← Astro site, static output, deploys to Cloudflare
  industries/          ← drop-in notes per vertical: compliance, image rules, pages, FAQs
    dental.md  counseling.md  property-management.md  _template.md
```

## Starting a new client

```sh
cp -R ~/Claude/website-starter/template ~/Claude/clients/<client-slug>
cd ~/Claude/clients/<client-slug>
mv _claude .claude          # activates the critic agent and the four skills
chmod +x images/build-prompt.sh
git init && git add -A && git commit -m "Start from website-starter"
```

Then open the folder in Claude Code (or a Claude session linked to it) and work through the
phases below. Each phase ends with a short checklist; don't start the next phase until the
current one is checked off.

---

## Phase 1 · Discovery (week 1)

**Goal:** everything Claude needs to know about the business, written down and confirmed.

1. Send the client `discovery/asset-request.md` before the first call.
2. Run the discovery call with `discovery/interview-guide.md` (45–60 min). Record and
   transcribe it; save the transcript to `discovery/transcripts/`.
3. Copy the industry pack from `../industries/<vertical>.md` into `brand/industry.md`.
4. Research 3–5 local competitors. **Check every claim against the competitor's live site**
   and note the URL and date. Don't trust summaries, tools or memory for competitor facts.
5. Ask Claude: *"Run brief-from-discovery."* It drafts `brand/brand-brief.md` and
   `brand/proof.yaml` from the transcript, marking gaps `[NEEDS CLIENT]`.
6. Run voice calibration (`discovery/voice-calibration.md`) with the client: they pick one of
   four sample paragraphs. Save the pick and one rejected version in `brand/voice-samples.md`.

**Done when:** the brief has no `[NEEDS CLIENT]` left in sections 1–5, every proof item has a
source, the client has approved the brief in writing, and voice samples are saved.

## Phase 2 · Design (week 1–2)

**Goal:** a visual system the client chose, before any real page is built.

1. Fill in `design/tokens.json` (2 brand colors, neutrals, 2 fonts) and `design/VISID.md`
   (invariants, judgment, references).
2. Fill in `images/STYLE.txt` and `images/NEG.txt` from the industry pack.
3. Ask Claude to build **two or three homepage directions** as standalone HTML in
   `design/directions/YYYY-MM-DD/`, each a different visual idea (not three layouts of one),
   using real draft copy from the brief and a few generated images per direction.
4. Screenshot each direction at 1440px and 390px; send them to the client. They pick one,
   or pick parts. Record the choice and why in `brand/decisions.md`.

**Done when:** the client has picked a direction, and tokens + VISID reflect it.

## Phase 3 · Build (week 2–3)

**Goal:** the site, built page by page, every page through the critic.

1. `cd site && npm install && npm run dev`. Fill `src/data/site.ts` (name, address, phone,
   hours) **once**; every page, the footer and the schema read it from there.
2. For each page: *"Run write-page for the services page."* Claude writes an editorial brief,
   drafts the copy, builds the page, and hands it to the critic subagent. At most two revisions,
   then it comes to you with the critic's verdict.
3. Images: *"Run make-images for the services page."* Claude writes scene prompts into
   `images/prompts/`, you generate (or pick stock), and Claude registers each image in
   `site/src/data/photos.ts` with alt text and source.
4. Real-photo gaps (team, office, properties, the building): send the client
   `images/shot-list.md`. Phone photos in daylight, graded to match, beat AI for these.
5. *"Run review-page on the whole site."* Screenshots at 1280 and 375, the build checks, and
   the critic's page review.

**Done when:** `npm run build` passes its checks, every page has a critic `pass` (or your
override written in `decisions.md`), and the client approves the preview URL.

## Phase 4 · Launch (week 3–4)

1. Deploy to Cloudflare (see `site/README.md`). Point the domain.
2. Old site? Map every old URL to its closest new page in `site/public/_redirects`.
3. Google Business Profile: name, address and phone **character for character** the same as
   `site.ts`. Same on Yelp, Facebook, industry directories.
4. Search Console + GA4 (or Cloudflare Web Analytics). Submit the sitemap.
5. Check `robots.txt` allows the AI search crawlers you want, and that nothing at Cloudflare's
   edge (Bot Fight Mode, WAF rules) is blocking them.

## After launch

- Content: one article a month from a real customer question, through write-page and the critic.
- Every client correction goes into `brand/decisions.md` with a date. If it's a pattern, move it
  into the brief, the rubric or VISID so it holds on every future page.
- When you improve a template file for one client, copy the improvement back into
  `website-starter/template/` so the next client gets it.

---

## Why each piece exists (the short version of what e2L taught)

| Piece | Why |
|---|---|
| Brand brief read before writing | Copy written from positioning alone comes out generic; copy written from the customer's situation doesn't. |
| Proof list | AI invents stats and testimonials. Anything not in `proof.yaml` doesn't go on the site. |
| Voice samples | Adjectives ("warm, professional") don't steer Claude; an approved paragraph does. |
| Separate critic | The writer can't grade its own work. A second agent with only the rubric catches what the writer talked itself into. |
| Two-revision cap | Stops endless polishing loops; a human decides after two. |
| Tokens + VISID | No one-off colors; every page looks like the same site. |
| STYLE + NEG prompt blocks | Twenty AI images look like one photo shoot instead of twenty. |
| Photo registry | Alt text written once, and you always know where an image came from and whether it's licensed. |
| `decisions.md` | Clients repeat feedback; writing it down once means you never re-ask. |
