# caesar-shift

Caesar shift encoder and decoder for Latin and Cyrillic text. It detects the alphabet from the input, keeps case and punctuation, and runs as a small Node CLI.

## Quick start

Clone the repo and run the CLI with Node 22.6 or newer. There is no install step and no runtime dependency.

```sh
git clone https://github.com/pesmal/caesar-shift.git
cd caesar-shift
node --experimental-strip-types src/cli.ts 'Attack at dawn' --shift 3
```

Output:

```text
Dwwdfn dw gdzq
```

Decode the same text by adding `--decode`:

```sh
node --experimental-strip-types src/cli.ts 'Dwwdfn dw gdzq' --shift 3 --decode
```

```text
Attack at dawn
```

## How it works

The CLI reads the positional text, detects whether the letters are Latin or Cyrillic, and shifts each letter inside that alphabet. Non-letter characters pass through unchanged.

- Latin: 26 letters, `a` through `z`.
- Cyrillic: 33 letters, including `ё`.
- Shift values wrap in both directions.
- `--decode` applies the same shift in reverse.
- Mixed Latin and Cyrillic input needs an explicit `--alphabet`.

## Options

| Flag | Default | Description |
| --- | --- | --- |
| `--shift`, `-s` | `3` | Integer shift. Negative values are allowed. |
| `--decode`, `-d` | `false` | Decode instead of encode. |
| `--alphabet` | `auto` | `auto`, `latin`, or `cyrillic`. |
| `--help`, `-h` | `false` | Print usage and exit. |

With an explicit alphabet, letters outside that alphabet are left alone:

```sh
node --experimental-strip-types src/cli.ts 'Aа' --shift 1 --alphabet latin
```

```text
Bа
```

## Examples

```sh
node --experimental-strip-types src/cli.ts 'Привет' --shift 1
node --experimental-strip-types src/cli.ts 'Рсйгёу' --shift 1 --decode
node --experimental-strip-types src/cli.ts 'abc xyz' --shift -1
```

The third command wraps backwards from `a` to `z`.

## Development

Run the test suite with the built-in Node test runner:

```sh
npm test
```

Check both TypeScript entry points without emitting files:

```sh
npm run check
```

## Limitations

The tool handles Latin and Cyrillic alphabets only. It does not attempt frequency analysis, and it does not read from stdin. Pass the text as an argument.

## License

MIT
