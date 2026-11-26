import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_LINE: string =
  'Bubblegum pizza: hot tutti-frutti rubber in marinara gives influencers a ten-foot cheese pull, and they never eat it anyway.';

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200 || text.trim().length === 0) {
    throw new Error(`Invalid entry length: ${chars}`);
  }
  if (text.includes('\n') || text.includes('\r')) {
    throw new Error('Entry must be a single line');
  }
}

function main(): void {
  validateEntry(ENTRY_LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, 'entry.txt');
  writeFileSync(outputPath, ENTRY_LINE, { encoding: 'utf8' });
}

main();
