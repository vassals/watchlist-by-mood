import { test } from 'node:test';
import assert from 'node:assert/strict';
import { picks, filterPicks, randomPick } from './app-data.mjs';

test('each editorial entry has metadata and a unique title URL', () => {
  assert.equal(picks.length, 9);
  assert.equal(new Set(picks.map(item => item[4])).size, picks.length);
  assert.ok(picks.every(([name, kind, mood, why, path]) => name && kind && mood && why && /^\/(movie|series)\//.test(path)));
});
test('filtering by mood and format intersects both choices', () => {
  assert.equal(filterPicks(picks).length, 9);
  assert.deepEqual(filterPicks(picks, 'Cozy', 'Anime').map(item => item[0]), ['My Neighbor Totoro']);
  assert.equal(filterPicks(picks, 'Transportive', 'Series').length, 0);
});
test('random pick handles empty and non-empty lists', () => {
  assert.equal(randomPick([]), undefined);
  assert.equal(randomPick(picks, () => 0), picks[0]);
  assert.equal(randomPick(picks, () => .9999), picks.at(-1));
});
