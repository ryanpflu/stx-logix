# Voice calibration

About 10 minutes of client time. It replaces a page of voice adjectives with one approved
example, which steers Claude far better than adjectives do.

## How to run it

1. After the brief is drafted, ask Claude:

   > Read brand/brand-brief.md. Write the homepage's opening paragraph (60–90 words) four ways:
   > A) calm and reassuring, B) direct and no-nonsense, C) warm and neighborly,
   > D) polished and premium. Same facts in all four, from proof.yaml only. Label them A–D
   > with no explanation.

2. Send the four to the client (email is fine). Ask:
   - Which one sounds most like you?
   - What would you change in it?
   - Which one sounds least like you, and why?

3. Save their pick (with their edits) as "This" in `brand/voice-samples.md`, and the one they
   liked least as "Not this", with their reasons in their words.

4. If they can't choose, pick the closest two and run one more round blending them.

## Optional second round

Once the first service page is drafted, do the same with one FAQ answer. FAQ answers have a
different rhythm than a homepage opening, and a second sample keeps them consistent.
