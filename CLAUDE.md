# STX Logix: brand, messaging and website

STX Logix is a Corpus Christi AI automation, consulting and marketing agency for South Texas small businesses.
The owner is also the client: "client" in these files means the STX Logix owner. Everything in `brand/` is a collaborative draft until `brand/brand-brief.md` is marked approved.

The repo started from a generic website starter kit (`docs/starter-kit-process.md`). Treat its templates, skills and site code as unverified: review each piece before relying on it, and record what we keep or change in `brand/decisions.md`. `reference/industries/` holds the kit's notes on some STX Logix *target* verticals; they are background, not STX Logix's own industry rules.

## Read before you work
- `brand/brand-brief.md` — the business: positioning, customer, services, differences, voice. Read it before writing anything.
- `brand/proof.yaml` — the only facts, numbers, credentials and quotes you may state. If it isn't there, don't write it; mark it `[NEEDS PROOF]` instead.
- `brand/industry.md` — compliance and industry rules. These are not optional.
- `brand/decisions.md` — dated client decisions. Newer lines override older ones and override the brief.
- `brand/voice-samples.md` — read **last**, immediately before drafting.
- `design/VISID.md` and `design/tokens.json` — before building or changing anything visible.

## Rules
- Never invent testimonials, reviews, statistics, years in business, awards, credentials or customer stories. Never write placeholder quotes.
- Business name, address, phone and hours live only in `site/src/data/site.ts`. Pages read them from there; never type them into a page.
- No color, font or spacing value typed into the site. Use the CSS variables from `tokens.json`.
- AI-generated or stock images never depict anything presented as real: "our team," "our office," a specific property, a patient result. See `images/README.md`.
- Every page and every article goes through the `critic` subagent before it's presented as done (the `write-page` and `review-page` skills say how). Never grade your own work.
- When the client gives feedback, add a dated line to `brand/decisions.md` in the same session.

## Skills
- `brief-from-discovery` — turn discovery transcripts and notes into the brief and proof list.
- `write-page` — write or revise a page or article, with the critic loop.
- `make-images` — plan, prompt and register images for a page.
- `review-page` — rendered review of pages at desktop and mobile, plus the build checks.

## Commands
- `cd site && npm run dev` — local preview at http://localhost:4321
- `cd site && npm run build` — builds and runs the page checks; fix any failure before deploying
