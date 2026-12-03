/*
 * May the intake Action merge this push on its own?
 *
 *   node scripts/intake-guard.ts <base> <head>
 *
 * Exit 0 when every change is a new stub record or an answer under `.intake/`.
 * A stub stays out of the register, the counts and search, so it can ship
 * without a person; listing one, or touching an existing record, cannot.
 */
import { execFileSync } from 'node:child_process';

const [base, head] = process.argv.slice(2);
if (!base || !head) {
  console.error('usage: node scripts/intake-guard.ts <base> <head>');
  process.exit(2);
}

const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8' });
const lines = git('diff', '--name-status', '--no-renames', `${base}...${head}`).trim().split('\n').filter(Boolean);

const refused: string[] = [];
for (const line of lines) {
  const [state, path] = line.split('\t');
  if (state === 'A' && !git('ls-tree', head, '--', path).startsWith('100644 ')) {
    refused.push(`${path}: not a plain file`);
    continue;
  }
  if (state === 'A' && /^\.intake\/\d+\.md$/.test(path)) {
    const first = git('show', `${head}:${path}`).split('\n')[0].trim();
    if (first !== 'close' && first !== 'keep') refused.push(`${path}: first line must be close or keep`);
    continue;
  }
  if (state === 'A' && /^src\/content\/providers\/[a-z0-9-]+\.md$/.test(path)) {
    const frontmatter = git('show', `${head}:${path}`).split(/^---$/m)[1] ?? '';
    if (!/^status: stub$/m.test(frontmatter)) refused.push(`${path}: a new record must be a stub`);
    continue;
  }
  refused.push(`${path}: ${state === 'A' ? 'added' : 'changed'}, and only new stubs and answers merge on their own`);
}

if (refused.length) {
  console.error(refused.join('\n'));
  process.exit(1);
}
console.log(`${lines.length} files, all new stubs or answers.`);
