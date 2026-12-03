import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse = "At 1:47 a.m., I wrote a sincere three-paragraph reply in my notes app, a full 2,848 characters, then panic-cut all 2,847 that cared; the survivor was k.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), excuse, 'utf8');
