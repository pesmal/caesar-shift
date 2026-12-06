export type Alphabet = 'latin' | 'cyrillic' | 'mixed' | 'unknown';

export type AlphabetChoice = 'auto' | 'latin' | 'cyrillic';

const LATIN_LOWER = 'abcdefghijklmnopqrstuvwxyz';
const LATIN_UPPER = LATIN_LOWER.toUpperCase();
const CYRILLIC_LOWER = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
const CYRILLIC_UPPER = CYRILLIC_LOWER.toUpperCase();

interface Tables {
  lower: string;
  upper: string;
}

const TABLES: Record<'latin' | 'cyrillic', Tables> = {
  latin: { lower: LATIN_LOWER, upper: LATIN_UPPER },
  cyrillic: { lower: CYRILLIC_LOWER, upper: CYRILLIC_UPPER },
};

function isLatin(ch: string): boolean {
  return LATIN_LOWER.includes(ch.toLowerCase());
}

function isCyrillic(ch: string): boolean {
  return CYRILLIC_LOWER.includes(ch.toLowerCase());
}

export function detectAlphabet(text: string): Alphabet {
  let latin = 0;
  let cyrillic = 0;

  for (const ch of text) {
    if (isLatin(ch)) latin += 1;
    if (isCyrillic(ch)) cyrillic += 1;
  }

  if (latin > 0 && cyrillic > 0) return 'mixed';
  if (latin > 0) return 'latin';
  if (cyrillic > 0) return 'cyrillic';
  return 'unknown';
}

function shiftChar(ch: string, shift: number, tables: Tables): string {
  const index = tables.lower.indexOf(ch.toLowerCase());
  if (index === -1) return ch;

  const size = tables.lower.length;
  const next = ((index + shift) % size + size) % size;
  const upper = ch !== ch.toLowerCase();
  return (upper ? tables.upper : tables.lower)[next];
}

function shiftInTables(text: string, shift: number, tables: Tables): string {
  return Array.from(text, (ch) => shiftChar(ch, shift, tables)).join('');
}

export interface ShiftOptions {
  shift: number;
  decode?: boolean;
  alphabet?: AlphabetChoice;
}

export function shiftText(text: string, options: ShiftOptions): string {
  const { shift, decode = false, alphabet = 'auto' } = options;
  const effectiveShift = decode ? -shift : shift;

  if (alphabet !== 'auto') {
    return shiftInTables(text, effectiveShift, TABLES[alphabet]);
  }

  const detected = detectAlphabet(text);
  if (detected === 'mixed') {
    throw new Error('mixed Latin and Cyrillic text needs an explicit alphabet');
  }
  if (detected === 'unknown') return text;
  return shiftInTables(text, effectiveShift, TABLES[detected]);
}

export function encode(text: string, shift: number, alphabet: AlphabetChoice = 'auto'): string {
  return shiftText(text, { shift, alphabet });
}

export function decode(text: string, shift: number, alphabet: AlphabetChoice = 'auto'): string {
  return shiftText(text, { shift, decode: true, alphabet });
}
