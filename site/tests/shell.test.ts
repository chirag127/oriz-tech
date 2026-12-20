// Build-output check: the Tech site uses the shared kit shell (oriz-kit oriz-shell).
// Run after `pnpm build`: `pnpm test`.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const out = join(import.meta.dirname, '..', 'out');
const html = readFileSync(join(out, 'index.html'), 'utf8');
const header = html.match(/<header data-oriz-header[\s\S]*?<\/header>/)?.[0] ?? '';
const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';

test('kit header: no pills, current page marked', () => {
  assert.ok(header.length > 0, 'kit header missing');
  assert.doesNotMatch(header, /rounded-full/);
  assert.match(header, /<a href="\/tech\/" aria-current="page"/);
});

test('kit sidebar on the left', () => {
  assert.match(html, /<nav aria-label="Sidebar" class="hidden w-56 shrink-0 border-r p-3 md:block"/);
});

test('kit link cards with descriptions', () => {
  const cards = html.match(/data-oriz-card-description/g) ?? [];
  assert.ok(cards.length >= 3, `expected at least 3 kit cards, got ${cards.length}`);
});

test('kit footer: AGPL, Cookies, no MIT', () => {
  assert.match(footer, /AGPL-3\.0-or-later/);
  assert.match(footer, /href="\/legal\/cookies\/">Cookies</);
  assert.doesNotMatch(html, /\bMIT\b/);
});

test('shell classes are generated in the site CSS', () => {
  const dir = join(out, 'tech', '_astro');
  const css = readdirSync(dir)
    .filter((f) => f.endsWith('.css'))
    .map((f) => readFileSync(join(dir, f), 'utf8'))
    .join('\n');
  assert.match(css, /\.h-9\{/);
  assert.match(css, /\.rounded-\\\[0\\\.5rem\\\]\{/);
});
