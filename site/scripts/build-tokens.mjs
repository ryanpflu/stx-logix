// Builds src/styles/tokens.css from ../design/tokens.json.
// Only semantic tokens are written as CSS variables; primitives are resolved into them and never
// exposed, so a page can't reach for a raw brand color. {braces} reference other tokens by path.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = resolve(here, '../../design/tokens.json');
const out = resolve(here, '../src/styles/tokens.css');
const tokens = JSON.parse(readFileSync(src, 'utf8'));

const lookup = (path) => path.split('.').reduce((node, key) => node?.[key], tokens);
const resolveValue = (value, seen = []) => {
  if (typeof value !== 'string') return String(value);
  return value.replace(/\{([^}]+)\}/g, (_, ref) => {
    if (seen.includes(ref)) throw new Error(`tokens.json: circular reference at {${ref}}`);
    const target = lookup(ref);
    if (target === undefined || typeof target === 'object') {
      throw new Error(`tokens.json: {${ref}} does not point at a value`);
    }
    return resolveValue(target, [...seen, ref]);
  });
};

const lines = [];
const walk = (node, path) => {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    const next = [...path, key];
    if (value && typeof value === 'object') walk(value, next);
    else lines.push(`  --${next.join('-')}: ${resolveValue(value)};`);
  }
};
for (const [key, value] of Object.entries(tokens)) {
  if (key === 'primitive' || key.startsWith('$')) continue;
  if (value && typeof value === 'object') walk(value, [key]);
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `/* Generated from design/tokens.json by scripts/build-tokens.mjs. Do not edit. */\n:root {\n${lines.join('\n')}\n}\n`);
console.log(`tokens: ${lines.length} variables → src/styles/tokens.css`);
