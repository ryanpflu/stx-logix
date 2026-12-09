// Build checks, run after every `astro build`. Failures stop the build; warnings are printed.
// Each check enforces a rule from CLAUDE.md, review/rubric.md or design/VISID.md, so the rule
// holds on every page without anyone remembering it.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const walk = (dir, ext) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p, ext) : p.endsWith(ext) ? [p] : [];
  });

const count = (html, re) => (html.match(re) || []).length;
const text = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

function checkHtml(file, html, problems) {
  const page = file;
  const fail = (msg) => problems.push({ level: 'fail', page, msg });
  const warn = (msg) => problems.push({ level: 'warn', page, msg });
  const isNotFound = page.endsWith('404.html');

  // One H1 per page.
  const h1 = count(html, /<h1[\s>]/g);
  if (h1 !== 1) fail(`has ${h1} <h1> elements; every page needs exactly one`);

  // Title and description.
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim() ?? '';
  if (!title) fail('has no <title>');
  else if (title.length > 65) warn(`title is ${title.length} characters ("${title}"); aim for 60 or fewer`);
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (!desc && !isNotFound) fail('has no meta description');
  else if (desc.length > 160) warn(`meta description is ${desc.length} characters; aim for 155 or fewer`);

  // Every image has an alt attribute (alt="" is allowed for decoration).
  for (const img of html.match(/<img\b[^>]*>/g) || []) {
    if (!/\salt=/.test(img)) fail(`has an <img> with no alt attribute: ${img.slice(0, 90)}…`);
  }

  // Unfinished copy markers never reach a built page.
  const body = text(html.split('<body')[1] ?? '');
  for (const marker of ['[NEEDS PROOF', '[NEEDS CLIENT', '[TODO', 'Lorem ipsum']) {
    if (body.includes(marker)) fail(`still contains "${marker}…"`);
  }

  // FAQ: 3–10 visible questions, matched by exactly one FAQPage schema block.
  const visible = count(html, /data-faq-question/g);
  const schemas = (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || [])
    .map((s) => { try { return JSON.parse(s.replace(/<\/?script[^>]*>/g, '')); } catch { return null; } })
    .flatMap((s) => (Array.isArray(s) ? s : [s]))
    .filter(Boolean);
  const faqSchemas = schemas.filter((s) => s['@type'] === 'FAQPage');
  if (visible > 0) {
    if (visible < 3 || visible > 10) fail(`FAQ has ${visible} questions; use 3 to 10`);
    if (faqSchemas.length !== 1) fail(`FAQ needs exactly one FAQPage schema block, found ${faqSchemas.length}`);
    else if (faqSchemas[0].mainEntity?.length !== visible) fail('FAQPage schema does not match the visible questions');
  } else if (faqSchemas.length) fail('has FAQPage schema but no visible FAQ');

  // Placeholders are fine while building, not at launch.
  if (html.includes('data-placeholder-image')) warn('still uses a placeholder image');
  if (html.includes('Example Business') || html.includes('example.com')) warn('still shows the starter business details (src/data/site.ts, astro.config.mjs)');
}

function checkSourceColors(srcDir, problems) {
  // No raw color values outside the generated tokens file: colors come from design/tokens.json.
  const files = [...walk(srcDir, '.css'), ...walk(srcDir, '.astro')].filter((f) => !f.endsWith('tokens.css'));
  const colorRe = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;
  for (const f of files) {
    const src = readFileSync(f, 'utf8');
    const css = f.endsWith('.css')
      ? src
      : [...src.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g), ...src.matchAll(/style="([^"]*)"/g)].map((m) => m[1]).join('\n');
    css.split('\n').forEach((line, i) => {
      if (colorRe.test(line.replace(/\/\*.*?\*\//g, ''))) {
        problems.push({ level: 'fail', page: relative(process.cwd(), f), msg: `line ~${i + 1}: raw color value; use a token variable instead: ${line.trim()}` });
      }
    });
  }
}

export default function checkPages() {
  let srcDir;
  return {
    name: 'check-pages',
    hooks: {
      'astro:config:done': ({ config }) => { srcDir = fileURLToPath(config.srcDir); },
      'astro:build:done': ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const problems = [];
        for (const file of walk(out, '.html')) {
          checkHtml(relative(out, file), readFileSync(file, 'utf8'), problems);
        }
        checkSourceColors(srcDir, problems);
        const fails = problems.filter((p) => p.level === 'fail');
        for (const p of problems) logger[p.level === 'fail' ? 'error' : 'warn'](`${p.page}: ${p.msg}`);
        if (fails.length) throw new Error(`check-pages: ${fails.length} problem(s) to fix before this site can ship`);
        logger.info(`all pages passed (${problems.length} warning${problems.length === 1 ? '' : 's'})`);
      },
    },
  };
}
