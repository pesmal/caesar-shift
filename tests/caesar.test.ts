import test from 'node:test';
import assert from 'node:assert/strict';
import { decode, detectAlphabet, encode, shiftText } from '../src/caesar.ts';

test('detects latin and cyrillic alphabets', () => {
  assert.equal(detectAlphabet('Hello'), 'latin');
  assert.equal(detectAlphabet('Привет'), 'cyrillic');
  assert.equal(detectAlphabet('123 --'), 'unknown');
  assert.equal(detectAlphabet('Aа'), 'mixed');
});

test('encodes latin text and preserves case', () => {
  assert.equal(encode('Attack at dawn', 3), 'Dwwdfn dw gdzq');
  assert.equal(encode('Zz-1!', 1), 'Aa-1!');
});

test('decodes back to the original text', () => {
  const source = 'Meet me at the bridge, 10:30.';
  assert.equal(decode(encode(source, 7), 7), source);
});

test('wraps shifts in both directions', () => {
  assert.equal(encode('abc', -1), 'zab');
  assert.equal(encode('xyz', 4), 'bcd');
  assert.equal(shiftText('abc', { shift: 29 }), 'def');
});

test('handles cyrillic letters including yo', () => {
  assert.equal(encode('Привет', 1), 'Рсйгёу');
  assert.equal(encode('ёж', 1), 'жз');
});

test('explicit alphabet leaves other scripts alone', () => {
  assert.equal(shiftText('Aа', { shift: 1, alphabet: 'latin' }), 'Bа');
  assert.equal(shiftText('Aа', { shift: 1, alphabet: 'cyrillic' }), 'Aб');
});

test('mixed input needs an explicit alphabet', () => {
  assert.throws(() => encode('Aа', 1), /explicit alphabet/);
});

test('text without letters passes through', () => {
  assert.equal(shiftText('123 -- !', { shift: 5 }), '123 -- !');
});
