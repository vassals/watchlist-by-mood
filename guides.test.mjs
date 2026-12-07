import { strict as assert } from 'node:assert';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');

test('all five linked December guides can be read without JavaScript', () => {
  const guides = [...read('./index.html').matchAll(/href="(\.\/guides\/[a-z-]+\/)"/g)].map(([, path]) => path);
  assert.equal(new Set(guides).size, 5);
  assert.equal(guides.length, 5);
  for (const path of guides) {
    const html = read(`${path}index.html`);
    assert.equal([...html.matchAll(/<h1>/g)].length, 1);
    assert.match(html, /<meta name="description" content="[^"]+">/);
    assert.match(html, /datetime="2026-12-07"/);
    assert.match(html, /href="https:\/\/addictin\.online\/"/);
    assert.match(html, /href="https:\/\/(flixpatrol\.com|w2tch\.com)\//);
    assert.match(html, /href="https:\/\/(movies\.disney\.com|www\.(netflix|primevideo|aboutamazon|crunchyroll)\.com)\//);
    assert.doesNotMatch(html, /<script/);
    for (const [, href] of html.matchAll(/href="(\.\.\/\.\.\/[^"#]*)/g)) {
      assert.ok(existsSync(new URL(href, new URL(`${path}index.html`, import.meta.url))), href);
    }
  }
});
