import { test } from 'node:test';
import assert from 'node:assert/strict';
import { drawAssignments, cleanNames, randomToken } from '../src/draw.js';

test('nobody draws themselves and everyone is drawn exactly once', () => {
  for (let n = 2; n <= 12; n++) {
    for (let k = 0; k < 500; k++) {
      const r = drawAssignments(n);
      assert.equal(r.length, n);
      r.forEach((v, i) => assert.notEqual(v, i));
      assert.deepEqual([...r].sort((a, b) => a - b), [...Array(n).keys()]);
    }
  }
});

test('draw is spread across all valid assignments (n=4 has 9)', () => {
  const counts = new Map();
  for (let k = 0; k < 9000; k++) {
    const key = drawAssignments(4).join('');
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  assert.equal(counts.size, 9);
  for (const c of counts.values()) assert.ok(c > 800 && c < 1200, `count ${c}`);
});

test('cleanNames trims, drops blanks and rejects duplicates', () => {
  assert.deepEqual(cleanNames([' Ann ', '', 'Bob  Smith']).names, ['Ann', 'Bob Smith']);
  assert.match(cleanNames(['Ann']).error, /at least 2/);
  assert.match(cleanNames(['Ann', 'ann']).error, /twice/);
  assert.match(cleanNames('Ann').error, /list/);
});

test('tokens are url-safe and unique', () => {
  const s = new Set(Array.from({ length: 1000 }, () => randomToken()));
  assert.equal(s.size, 1000);
  for (const t of s) assert.match(t, /^[A-Za-z0-9_-]{22}$/);
});
