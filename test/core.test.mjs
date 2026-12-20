import test from 'node:test';
import assert from 'node:assert/strict';
import {parseLengths, inspectSequence} from '../core.mjs';
test('a zero message terminates a nonempty file', () => {
  const r = inspectSequence(parseLengths('24, 16\n0'));
  assert.equal(r.acceptedBits, 40); assert.equal(r.eofIndex, 2); assert.equal(r.complete, true);
});
test('EOF alone represents an explicitly empty file', () => {
  const r = inspectSequence([0]); assert.equal(r.acceptedBits, 0); assert.equal(r.complete, true); assert.match(r.status, /Empty file/);
});
test('no messages is waiting, not an empty completed file', () => {
  const r = inspectSequence(parseLengths(' \n')); assert.equal(r.complete, false); assert.equal(r.eofIndex, null); assert.match(r.status, /Waiting/);
});
test('closing a connection does not fabricate EOF', () => {
  const r = inspectSequence([24], true); assert.equal(r.complete, false); assert.equal(r.acceptedBits, 24); assert.match(r.status, /not established/);
});
test('text after EOF is excluded', () => {
  const r = inspectSequence([8, 0, 999]); assert.equal(r.acceptedBits, 8); assert.equal(r.trailing, 1); assert.match(r.rows[2].outcome, /excluded/);
});
test('repeated zero does not create a second file', () => {
  const r = inspectSequence([0, 0]); assert.equal(r.eofIndex, 0); assert.equal(r.trailing, 1);
});
test('explicit EOF remains completion when connection is closed', () => assert.equal(inspectSequence([8, 0], true).complete, true));
test('safe large aggregate remains exact', () => assert.equal(inspectSequence(Array(128).fill(1000000000)).acceptedBits, 128000000000));
test('negative, fractional, exponent, text and out-of-bound tokens fail', () => {
  for (const s of ['-1','1.5','1e2','EOF','1000000001',',']) assert.throws(() => parseLengths(s));
});
test('bounded inputs and invalid direct calls fail', () => {
  assert.throws(() => parseLengths('1 '.repeat(129))); assert.throws(() => parseLengths(' '.repeat(10001)));
  for (const input of [null, [NaN], [Infinity], [-1], [0.5]]) assert.throws(() => inspectSequence(input));
  assert.throws(() => inspectSequence([], 'false'));
});
