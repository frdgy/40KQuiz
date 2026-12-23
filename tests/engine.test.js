import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, ROLES } from '../js/data.js';
import { ART } from '../js/art.js';
import { assign, isComplete, isValid, score } from '../js/engine.js';

const ids = Object.keys(ROLES);
const optionFor = (role) => QUESTIONS.map((q) => q.answers.findIndex((x) => x.role === role));

test('every answer points at a real role and has clerk notes', () => {
  for (const q of QUESTIONS) {
    assert.equal(new Set(q.answers.map((x) => x.role)).size, q.answers.length, q.ask);
    for (const x of q.answers) {
      assert.ok(ROLES[x.role], x.role);
      assert.ok(x.text && x.heard);
    }
  }
});

test('kinships are mutual pairs', () => {
  for (const id of ids) {
    assert.notEqual(ROLES[id].kin, id);
    assert.equal(ROLES[ROLES[id].kin].kin, id);
  }
});

test('every role has the same number of answers', () => {
  const counts = ids.map((id) => QUESTIONS.flatMap((q) => q.answers).filter((x) => x.role === id).length);
  assert.equal(new Set(counts).size, 1, JSON.stringify(Object.fromEntries(ids.map((id, i) => [id, counts[i]]))));
});

test('every role has complete copy and an illustration', () => {
  for (const id of ids) {
    const r = ROLES[id];
    assert.ok(r.title && r.short && r.verdict && r.about && ART[id], id);
    assert.equal(r.facts.length, 4, id);
  }
});

test('no role title leaks into the questions or answers', () => {
  const copy = QUESTIONS.flatMap((q) => [q.ask, ...q.answers.map((x) => x.text)]).join(' ');
  for (const word of ['servitor', 'cape', 'lantern', 'skull', 'starch', 'purity', 'kindling', 'footstool', 'lectern', 'commissar', 'sandbag', 'cherub',
    'autoloader', 'cannon', 'ablative', 'hull', 'spare', 'mine detector', 'mines', 'grox', 'ork', '’umie', 'blotter', 'relic', 'reliquary', 'finger', 'bone']) {
    assert.doesNotMatch(copy, new RegExp(`(?<!\\p{L})${word}s?(?!\\p{L})`, 'iu'));
  }
});

for (const id of ids) {
  test(`choosing every "${id}" answer assigns ${id}`, () => {
    // Where the role is not on offer, vary the filler so nothing else piles up.
    assert.equal(assign(optionFor(id).map((o, q) => (o === -1 ? q % 4 : o))), id);
  });
}

test('direct answers score 2 and kin score 1', () => {
  const points = score([0]);
  const { role } = QUESTIONS[0].answers[0];
  assert.equal(points[role], 2);
  assert.equal(points[ROLES[role].kin], 1);
  assert.equal(Object.values(points).reduce((x, y) => x + y), 3);
});

test('random answers spread fairly across roles', () => {
  let seed = 40000; // fixed seed: this test must never flake
  const rand = (n) => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32 * n) | 0;
  const runs = 60000;
  const tally = Object.fromEntries(ids.map((id) => [id, 0]));
  for (let i = 0; i < runs; i++) tally[assign(QUESTIONS.map((q) => rand(q.answers.length)))]++;
  // Within 0.6 to 1.5 times an even share, however many roles there are.
  const even = 1 / ids.length;
  for (const id of ids) {
    const share = tally[id] / runs;
    assert.ok(share > even * 0.6 && share < even * 1.5, `${id}: ${(share * 100).toFixed(1)}%`);
  }
});

test('incomplete or malformed answers are rejected', () => {
  assert.ok(isValid([]));
  assert.ok(isValid([0, 3]));
  for (const bad of [null, 'x', [4], [-1], [1.5], ['0'], [null], Array(QUESTIONS.length + 1).fill(0)]) {
    assert.ok(!isValid(bad), JSON.stringify(bad));
  }
  assert.ok(!isComplete([0]));
  assert.throws(() => assign([0, 1]));
});
