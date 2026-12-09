---
name: make-images
description: Plan, write prompts for, pick and register the images for a page or article — AI-generated, stock, or client-supplied. Use when a page needs images or its placeholders need replacing.
---

## Inputs
- `images/README.md` (the real-vs-AI rule), `images/STYLE.txt`, `images/NEG.txt`.
- `design/VISID.md` imagery section, `brand/industry.md` image rules.
- The page in `site/src/pages/` and `site/src/data/photos.ts`.

## Steps
1. **List the slots.** For each section on the page that needs an image: what the reader should
   take from it, the aspect ratio, and whether it **must be real** (team, building, office,
   the client's actual work or properties — see `images/README.md`). Reuse an image already in
   `photos.ts` if it fits.
2. **Real slots:** don't generate. Add the needed shots to `images/shot-list.md` and tell the
   person to request them. Until they arrive, leave the slot empty or use a neutral texture,
   never a stand-in person.
3. **AI slots:** write one scene file per slot in `images/prompts/<page>-<slot>.txt`: who, doing
   what, where, camera position and lens, light, where the open space for text is, aspect ratio.
   No style or negative language in the scene file; `build-prompt.sh` adds those. Give the person
   the command: `./images/build-prompt.sh images/prompts/<page>-<slot>.txt`.
   If an image-generation tool is available in this session, generate three per slot instead and
   show them.
4. **Stock slots:** suggest search terms and what to look for (light, warmth, composition from
   STYLE.txt), and what to avoid.
5. **Check picks.** For each image the person chooses, view it at full size and check it against
   NEG.txt and the industry rules: hands, faces, teeth, text on signs/screens, warped lines, and
   whether it could be mistaken for the client's real people or place.
6. **Register.** Save the file to `site/src/assets/img/<page>/`, add an entry to
   `src/data/photos.ts` (alt text describing what's in the picture; `source` with the prompt file,
   stock URL and license, or who supplied it and when), and use `<Photo>` in the page. The first
   image in the page's first view gets `eager`. If it replaces the page's share image, update
   the `image` passed to `Base` too.
7. Run `npm run build`.

## Done
Report which slots are filled (and from what source), which wait on client photos, and any image
that's in use with a known compromise.
