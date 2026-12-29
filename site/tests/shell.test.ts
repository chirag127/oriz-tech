// Build-output check: the Tech site uses the shared kit shell (oriz-kit oriz-shell).
// Run after `pnpm build`: `pnpm test`.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const out = join(import.meta.dirname, '..', 'out');
const html = readFileSync(join(out, 'index.html'), 'utf8');
const header = html.match(/<header\b[^>]*\bdata-oriz-header[\s\S]*?<\/header>/)?.[0] ?? '';
const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';

test('kit header: no pills, current page marked', () => {
  assert.ok(header.length > 0, 'kit header missing');
  assert.doesNotMatch(header, /rounded-full/);
  const sections = header.match(/<nav\b[^>]*\baria-label="Sections"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
  const techLink = [...sections.matchAll(/<a\b[^>]*>/g)]
    .map(([tag]) => tag)
    .find((tag) => /\bhref="\/tech\/"/.test(tag));
  assert.ok(techLink, 'Tech section link missing');
  assert.match(techLink, /\baria-current="page"/, 'Tech section link must mark the current page');
});

test('kit sidebar marks the current Tech page', () => {
  const sidebar = html.match(/<nav\b[^>]*\baria-label="Sidebar"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? '';
  assert.ok(sidebar, 'kit sidebar missing');
  const techLink = [...sidebar.matchAll(/<a\b[^>]*>/g)]
    .map(([tag]) => tag)
    .find((tag) => /\bhref="\/tech\/"/.test(tag));
  assert.ok(techLink, 'Tech sidebar link missing');
  assert.match(techLink, /\baria-current="page"/, 'Tech sidebar link must mark the current page');
});

test('kit link cards with descriptions', () => {
  const cards = html.match(/data-oriz-card-description/g) ?? [];
  assert.ok(cards.length >= 3, `expected at least 3 kit cards, got ${cards.length}`);
});

test('kit footer: MIT, Cookies', () => {
  assert.match(footer, /href="\/"[^>]*>Oriz home<\/a>/);
  assert.match(footer, /© \d{4} Oriz by Chirag Singhal\. Open source under/);
  assert.match(footer, /href="https:\/\/github\.com\/chirag127\/oriz-tech"[^>]*>MIT<\/a>/);
  assert.match(footer, /<a\b(?=[^>]*\bhref="\/legal\/cookies\/")[^>]*>Cookies<\/a>/);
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
