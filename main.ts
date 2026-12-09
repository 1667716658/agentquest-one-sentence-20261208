// One Sentence to Grow AgentQuest — entry program.
// Node standard library only. Writes the one entry sentence to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  "Let holders pin a badge that shows a live streak ring only after today's check-in, and let visitors mint that badge in one tap from the profile, so daily status becomes the mint button.";
if (entry.trim().length < 1 || entry.length > 240 || entry.includes('\n')) {
  throw new Error(`entry must be one line of 1-240 characters, got ${entry.length}`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n', 'utf8');
console.log(entry);
