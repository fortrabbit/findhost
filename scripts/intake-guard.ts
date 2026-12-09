/*
 * May the intake Action merge these commits on its own?
 *
 *   node scripts/intake-guard.ts <base> <head>
 *
 * Exit 0 when every change is a new record or an answer under `.intake/`, and
 * each passes the rules in src/lib/intake.ts. The merge job runs this copy, the
 * one on `main`, never the one in the commits it judges.
 */
import { execFileSync } from 'node:child_process';
import { answerProblems, maxRecords, recordProblems, siteOf } from '../src/lib/intake.ts';

const [base, head] = process.argv.slice(2);
if (!base || !head) {
  console.error('usage: node scripts/intake-guard.ts <base> <head>');
  process.exit(2);
}

const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8' });
const lines = git('diff', '--name-status', '--no-renames', `${base}...${head}`).trim().split('\n').filter(Boolean);
const record = /^src\/content\/providers\/([a-z0-9-]+)\.md$/;
const answer = /^\.intake\/\d+\.md$/;

const refused: string[] = [];
const records: string[] = [];
const answers: string[] = [];
for (const line of lines) {
  const [state, path] = line.split('\t');
  if (state !== 'A') refused.push(`${path}: changed, and only new records and answers merge on their own`);
  else if (!git('ls-tree', head, '--', path).startsWith('100644 ')) refused.push(`${path}: not a plain file`);
  else if (record.test(path)) records.push(path);
  else if (answer.test(path)) answers.push(path);
  else refused.push(`${path}: added, and only new records and answers merge on their own`);
}
if (records.length > maxRecords) refused.push(`${records.length} records, at most ${maxRecords}`);
if (answers.length > maxRecords) refused.push(`${answers.length} answers, at most ${maxRecords}`);

const homeOf = (file: string) => file.match(/^ {2}home: (\S+)$/m)?.[1];
const existingSites = new Set<string>();
for (const path of git('ls-tree', '--name-only', base, 'src/content/providers/').trim().split('\n')) {
  const home = homeOf(git('show', `${base}:${path}`));
  if (home) existingSites.add(siteOf(new URL(home).hostname));
}

const today = new Date(new Date().toISOString().slice(0, 10) + 'T00:00:00Z');
const newSites = new Set<string>();
for (const path of records) {
  const file = git('show', `${head}:${path}`);
  for (const problem of recordProblems(path.match(record)![1], file, existingSites, today))
    refused.push(`${path}: ${problem}`);
  const home = homeOf(file);
  if (home) newSites.add(siteOf(new URL(home).hostname));
}
for (const path of answers)
  for (const problem of answerProblems(git('show', `${head}:${path}`), newSites)) refused.push(`${path}: ${problem}`);

if (refused.length) {
  console.error(refused.join('\n'));
  process.exit(1);
}
console.log(`${records.length} records and ${answers.length} answers, all within the intake rules.`);
