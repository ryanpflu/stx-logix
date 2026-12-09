# Design directions

Before building the real site, show the client two or three **finished-looking homepage
options**, each a different visual idea. Clients can't react to a mood board or a wireframe;
they can react to a page.

## How to ask for them

> Read CLAUDE.md, brand/brand-brief.md, brand/voice-samples.md and design/VISID.md.
> Build three homepage directions as self-contained HTML files in
> design/directions/YYYY-MM-DD/. Each direction gets one visual idea (a device, a photo style,
> a layout logic) and keeps it through the whole page; they should be three different visual
> systems, not three layouts of one. Use real draft copy from the brief and proof.yaml only.
> Use the token values from tokens.json, but each direction may adjust them; note what it
> changed. Write a README.md naming each direction, its one-line idea, and the risk.

## For each direction
- One line: the idea ("Calm room: the page feels like the waiting room should").
- The visual device it uses throughout.
- 2–4 generated images using `images/STYLE.txt` (adjusted per direction if needed). Save the
  prompts beside the images.
- Screenshots at 1440px and 390px wide in `screenshots/`.

## After the client picks
- Record the pick and their reasons in `brand/decisions.md`.
- Update `tokens.json`, `VISID.md` and `images/STYLE.txt` to match the chosen direction.
- Keep the folder: it's the record of what was shown.
