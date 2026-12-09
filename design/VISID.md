# [Client] visual identity

<!--
Under 120 lines. Read before building or reviewing anything visible.
Three tiers: invariants (hard, checkable), judgment (soft, written as contrasts), references
(examples). Values live in tokens.json; this file names roles only, never hex codes.
Test: two designers given this file should make the same brand with different layouts.
-->

## Notes (not decisions)
- 2026-12-09 · Claude · Contrast check of the current palette: Electric Mint on white is 1.5:1, too faint for text (needs 4.5:1). Mint on Charcoal is 6.2:1 and Charcoal on white is 9.2:1, both fine for text.

## 1. Invariants
<!-- Hard rules. Each one checkable by eye in a second or by a script. -->
- Colors: semantic tokens only (`--color-action-primary`, `--color-surface-base`...). Never a hex value, never a primitive.
- Logo: files in `site/src/assets/brand/`. Never recolored, stretched, put on a busy photo, or given effects. Minimum [120]px wide.
- Accessibility: WCAG 2.1 AA. Body text 4.5:1 on its background; large text and buttons 3:1. Body text at least 16px. Visible focus ring in `--color-action-focus`.
- `--color-accent-cta` is for the main conversion action ([Book a visit]) only, never decoration.
- One primary action per section. Buttons in sentence case.
- Two font families total: heading and body. Three weights at most.
- Each section has either a photo or a graphic composition, not both competing.
- No image shows text, a fake logo, or a person presented as staff unless it is a real photo of them.
- Banned imagery: [from industry pack, e.g. tooth close-ups, handshakes, people pointing at laptops, head-in-hands].

## 2. Judgment
<!-- Soft. Write as "this, not that". -->
Personality: [calm, not sleepy] · [warm, not cute] · [professional, not clinical] · [local, not small-town kitsch].

Principles:
1. The customer's situation first. The hero talks about their problem before it talks about the business.
2. Proof beside the claim. A credential or promise sits next to the sentence it supports.
3. One idea per section, with one action.
4. Generous space. When in doubt, more whitespace and fewer words.
5. [Local cue, e.g. "Coastal light and warm neutrals, no anchors or seashell clichés."]

Color use:
- `--color-text-heading` for headings and the one inverse band per page.
- `--color-surface-tint` marks the one highlighted section on a page; `--color-surface-subtle` alternates quiet ones.
- `--color-action-primary` for links and secondary buttons.

Imagery (details in `images/STYLE.txt`):
- Subjects: [e.g. adults in calm, real-looking spaces, mid-moment, not posing].
- Light: [natural window light, warm-neutral grade, true skin tones].
- Real photos (phone or supplied) for: team, building, office, [properties]. AI or stock for: atmosphere, generic situations, section backgrounds.

Layout:
- Left-aligned text; centered only for one short statement.
- Running text held to `--content-measure`.
- Hierarchy through size and weight, not color.

## 3. References
<!-- 3–5 sites or screenshots the client liked, 1–2 they didn't. Save screenshots in design/references/. -->
Like:
- [URL or file] — what to take from it: [the spacing / the photo style / the calm hero]

Not like:
- [URL or file] — why: [cluttered, stock-heavy, too corporate]
