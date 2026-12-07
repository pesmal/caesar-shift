import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { shiftText } from './caesar.ts';
import type { AlphabetChoice } from './caesar.ts';

const USAGE = [
  'Usage: caesar <text> [options]',
  '',
  'Options:',
  '  -s, --shift <n>       integer shift, default 3',
  '  -d, --decode          decode instead of encode',
  '      --alphabet <name> auto, latin, or cyrillic',
  '  -h, --help            print this help',
].join('\n');

function parseShift(value: string): number {
  if (!/^-?\d+$/.test(value)) {
    throw new Error(`invalid shift: ${value}`);
  }
  return Number(value);
}

function parseAlphabet(value: string): AlphabetChoice {
  if (value === 'auto' || value === 'latin' || value === 'cyrillic') {
    return value;
  }
  throw new Error(`invalid alphabet: ${value}`);
}

export function main(argv: string[] = process.argv.slice(2)): number {
  let parsed;
  try {
    parsed = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        shift: { type: 'string', short: 's', default: '3' },
        decode: { type: 'boolean', short: 'd', default: false },
        alphabet: { type: 'string', default: 'auto' },
        help: { type: 'boolean', short: 'h', default: false },
      },
    });
  } catch (error) {
    console.error((error as Error).message);
    console.error(USAGE);
    return 2;
  }

  if (parsed.values.help) {
    console.log(USAGE);
    return 0;
  }

  const text = parsed.positionals.join(' ');
  if (!text) {
    console.error('missing text');
    console.error(USAGE);
    return 2;
  }

  let shift: number;
  let alphabet: AlphabetChoice;
  try {
    shift = parseShift(parsed.values.shift);
    alphabet = parseAlphabet(parsed.values.alphabet);
  } catch (error) {
    console.error((error as Error).message);
    console.error(USAGE);
    return 2;
  }

  try {
    console.log(shiftText(text, { shift, decode: parsed.values.decode, alphabet }));
    return 0;
  } catch (error) {
    console.error((error as Error).message);
    return 1;
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = main();
}
