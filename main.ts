import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

// Run-length encode one line of capital letters: AAABBC -> 3A2B1C.
function encodeLine(line: string): string {
  return line.replace(/(.)\1*/g, (run) => run.length + run[0]);
}

const name = readdirSync('/input')[0];
const text = readFileSync('/input/' + name, 'utf8');
const lines = text.split('\n').slice(1, -1);
writeFileSync('/output/' + name.slice(0, -2) + 'out', lines.map(encodeLine).join('\n') + '\n');
