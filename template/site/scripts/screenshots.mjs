// Full-page screenshots of the running site at desktop and mobile widths, for review-page.
// usage: npm run preview (in another terminal), then: npm run shots [-- /path/ /other/]
// With no paths, it shoots every page in dist/. Output: ../review/screenshots/YYYY-MM-DD/
// Needs Playwright once: npm i -D playwright && npx playwright install chromium
import { mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const base = process.env.SITE_URL || 'http://localhost:4321';
const widths = [ { name: 'desktop', width: 1280, height: 800 }, { name: 'mobile', width: 375, height: 812 } ];

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(1);
}

const dist = resolve(here, '../dist');
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : n === 'index.html' ? [p] : [];
});
const args = process.argv.slice(2);
const paths = args.length ? args : walk(dist).map((f) => '/' + relative(dist, dirname(f)).replace(/\\/g, '/')).map((p) => (p === '/' ? p : p + '/')).sort();

const day = new Date().toLocaleDateString('en-CA'); // local YYYY-MM-DD
const out = resolve(here, `../../review/screenshots/${day}`);
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
for (const view of widths) {
  const page = await browser.newPage({ viewport: { width: view.width, height: view.height } });
  for (const p of paths) {
    const url = new URL(p, base).href;
    try {
      await page.goto(url, { waitUntil: 'networkidle' });
      const slug = p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '-');
      const file = join(out, `${slug}-${view.name}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log(`✓ ${relative(process.cwd(), file)}`);
    } catch (err) {
      console.error(`✗ ${url} (${view.name}): ${err.message}`);
    }
  }
  await page.close();
}
await browser.close();
