import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { answerProblems, recordProblems, siteOf } from './intake.ts';

const today = new Date('2026-12-09T00:00:00Z');
const existing = new Set(['hetzner.com']);

const listed = [
  '---',
  'id: example-host',
  'name: Example Host',
  'urls:',
  '  home: https://www.example.com',
  '  pricing: https://www.example.com/pricing',
  '  terms: https://www.example.com/terms',
  '  docs: https://docs.example.com',
  'category:',
  '  - vps',
  'description: A host selling virtual servers.',
  'hqCountry: DE',
  'addedAt: 2026-12-09',
  'checkedAt: 2026-12-09',
  'sources:',
  "  - { field: category, url: 'https://www.example.com/', checkedAt: 2026-12-09 }",
  "  - { field: hqCountry, url: 'https://www.example.com/imprint', checkedAt: 2026-12-09 }",
  'figure:',
  '  emoji: 🖥️',
  '  color: rgb(0, 0, 0)',
  '  textColor: rgb(255, 255, 255)',
  '  text: Virtual servers.',
  'ai: authored',
  '---',
  '',
  'Example Host sells virtual servers, as its [pricing](https://www.example.com/pricing) shows.',
].join('\n');

const stub = listed
  .replace('ai: authored', 'status: stub\ncriterion: 3\nai: authored')
  .replace('  - { field: hqCountry', '  - { field: other')
  .replace('category:\n  - vps\n', '');

const check = (file: string) => recordProblems('example-host', file, existing, today);

describe('a new listed record', () => {
  it('passes when it is cited and stays on the provider site', () => {
    assert.deepEqual(check(listed), []);
  });

  it('needs pricing, docs and terms', () => {
    assert.ok(check(listed.replace(/^ {2}docs: .*\n/m, '')).includes('urls.docs missing'));
  });

  it('needs a sources entry for every researched field', () => {
    assert.ok(check(listed.replace('field: hqCountry', 'field: founded')).includes('hqCountry has no sources entry'));
  });

  it('cites only the provider site', () => {
    const problems = check(listed.replace("'https://www.example.com/imprint'", "'https://evil.test/'"));
    assert.ok(problems.some((problem) => problem.includes('evil.test')));
  });

  it('names no criterion', () => {
    assert.ok(
      check(listed.replace('ai: authored', 'criterion: 2\nai: authored')).includes(
        'a listed record names no criterion',
      ),
    );
  });
});

describe('every new record', () => {
  it('matches its file name', () => {
    assert.ok(recordProblems('other', listed, existing, today).includes('id is not the file name other'));
  });

  it('is not a second record for a domain the register has', () => {
    const problems = recordProblems('example-host', listed, new Set(['example.com']), today);
    assert.ok(problems.includes('example.com already has a record'));
  });

  it('is dated today', () => {
    assert.ok(check(listed.replace('addedAt: 2026-12-09', 'addedAt: 2026-01-01')).includes('addedAt must be today'));
  });

  it('carries none of the register judgments', () => {
    assert.ok(
      check(listed.replace('ai: authored', 'favorite: true\nai: authored')).includes(
        'favorite is not written by intake',
      ),
    );
  });

  it('keeps links, HTML and images off its prose', () => {
    const problems = check(
      `${listed}\n\nSee [a review](https://evil.test/) <script>x</script> ![x](https://www.example.com/a.png)`,
    );
    assert.ok(problems.some((problem) => problem.includes('evil.test')));
    assert.ok(problems.includes('raw HTML in the body'));
    assert.ok(problems.includes('image in the body'));
  });

  it('sets no status but stub', () => {
    assert.ok(
      check(listed.replace('ai: authored', 'status: active\nai: authored')).includes(
        'status active is not written by intake',
      ),
    );
  });
});

describe('a new stub', () => {
  it('passes with the criterion it failed', () => {
    assert.deepEqual(check(stub), []);
  });

  it('names that criterion', () => {
    assert.ok(check(stub.replace('criterion: 3\n', '')).includes('a stub from intake names the criterion it failed'));
  });
});

describe('an answer', () => {
  const sites = new Set(['example.com']);
  const answer = [
    'close',
    '🤖',
    'Example Host is on FindHost, at https://www.findhost.app/example-host/',
    '',
    'New evidence goes in https://github.com/fortrabbit/findhost/issues/new and https://www.example.com is read again.',
    '🤖',
  ].join('\n');

  it('passes when it links FindHost, its issues and the provider', () => {
    assert.deepEqual(answerProblems(answer, sites), []);
  });

  it('says close or keep first', () => {
    assert.ok(answerProblems(answer.replace('close', 'merge'), sites).includes('first line must be close or keep'));
  });

  it('notifies nobody and links no third party', () => {
    const problems = answerProblems(
      answer.replace('New evidence', '@someone see https://evil.test/ New evidence'),
      sites,
    );
    assert.ok(problems.includes('an @ notifies someone'));
    assert.ok(problems.some((problem) => problem.includes('evil.test')));
  });
});

describe('the site of a host', () => {
  it('is the registrable domain', () => {
    assert.equal(siteOf('docs.example.com'), 'example.com');
    assert.equal(siteOf('www.example.co.uk'), 'example.co.uk');
  });
});
