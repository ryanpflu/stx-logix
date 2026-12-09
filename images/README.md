# Images

Most small-business sites run on AI-generated and stock images. That works if three things hold:
every image looks like it came from the same shoot, none of them pretends to be something real,
and you always know where each one came from.

## The files
- `STYLE.txt` — the look, appended to every AI prompt and used to judge stock picks.
- `NEG.txt` — what must never appear, appended to every AI prompt.
- `prompts/` — one scene file per image slot, e.g. `prompts/home-hero.txt`. Kept so you can regenerate or make variations later.
- `shot-list.md` — phone photos to request from the client for anything that must be real.
- `build-prompt.sh` — joins a scene file + STYLE + NEG into one paste-ready prompt.
- `generated/` and `stock/` — originals before they go into the site (optional; large files can live outside the repo).

## Real vs. AI/stock: the one rule

**An AI or stock image may show a situation. It may never be presented as a specific real thing.**

| Fine for AI or stock | Must be a real photo, or left out |
|---|---|
| Atmosphere: a calm room, light through a window, a neighborhood street | Anything captioned or implied as "our team", "our office", "our building" |
| Generic people in the customer's situation (a family unpacking, two people talking) | Staff headshots and bios |
| Section backgrounds, textures, detail shots (hands, a coffee cup, keys) | The client's actual properties, work, results, before/afters |
| Illustrations and diagrams | Anything a regulator or a customer could call misleading (see `brand/industry.md`) |

## Making AI images look like one shoot
1. Write the scene: who, doing what, where, camera position and lens, light. Be specific; vague prompts get stock-photo poses.
2. `./build-prompt.sh prompts/home-hero.txt | pbcopy` and paste into your image tool.
3. Generate at least 3 per slot; pick one. Save the prompt file even if you tweak it in the tool.
4. Check every pick against `NEG.txt` at full size: hands, teeth, text on signs and screens, extra fingers, odd jewelry, warped furniture lines.
5. Crop to the slot's ratio (hero 16:9 or 4:5 mobile, cards 4:3, portraits 4:5).

## Making stock match
- Pick stock against `STYLE.txt`: same light direction, same warmth, no studio-white backgrounds next to window-lit AI images.
- Apply one consistent color adjustment (warmth, contrast) to all stock and AI images so they read as a set.
- Avoid the overused: if the first page of results on the stock site shows the same photo, skip it.
- Keep the license info. Pexels and Unsplash are free; Adobe Stock and iStock need a paid license per image.

## Registering an image on the site
Every image goes in `site/src/assets/img/` and gets one entry in `site/src/data/photos.ts`:
alt text (what the picture shows, written once), and `source` (`ai`, `stock`, `client`) with the
prompt file, stock URL + license, or who supplied it and when. Pages use the `<Photo>` component,
which makes responsive AVIF/WebP copies. Nothing links to a raw file in `public/`.
