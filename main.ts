// The Monday Morning Commit Message — a make.fun one-line entry
// (Node 22, standard library only).
//
// This entrypoint writes the graded output: a single sentence, in the
// voice of a git commit message, explaining why production broke on
// Monday morning, into entry.txt under the output directory.
//
// The grader runs as an unprivileged user with the repository read-only,
// so this program only ever writes under the output directory it is
// given, and never changes any mode: it reads MAKEFUN_OUTPUT_DIR
// (falling back to /output) and writes nothing anywhere else. It never
// chmods the output directory itself.
//
// The output is deterministic: the same fixed sentence on every run,
// with no random data and no timestamp, so two runs are byte-identical.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The chosen line (141 characters, one sentence, no trailing newline).
 *
 * Grading gate it must stay inside: the bounty caps the entry at 200
 * characters, and the judge scores it as a single commit message, so
 * the sentence is fixed verbatim — do not reword it, do not add a
 * trailing newline, and do not append anything else to entry.txt.
 */
const CHOSEN_LINE =
  "fix: revert Friday's one-line change that swapped the live payment key for the test key, so every Monday order charged $0.00 and shipped free";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), CHOSEN_LINE, 'utf8');

process.stdout.write(`monday commit: wrote ${join(outDir, 'entry.txt')} (${CHOSEN_LINE.length} characters)\n`);
