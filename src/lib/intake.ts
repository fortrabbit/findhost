/**
 * What the intake run may merge on its own. Pure, so `node --test` holds it to
 * the record format without git; `scripts/intake-guard.ts` feeds it the files.
 *
 * The run reads issue bodies and provider pages, both written by strangers, and
 * nobody reads its output before it ships. So the rules check shape, never
 * truth: a provider whose own pages lie gets listed, and the after-the-fact
 * read of `node scripts/landed.ts` is where that is caught. What the rules do
 * stop is a run that was talked into something else — a record for a domain the
 * register already has, links to a third party, a favorite, prose that sells.
 */
import { parse as parseYaml } from 'yaml';

export const maxRecords = 5;
const maxBodyWords = 350;
const maxAnswerLength = 2000;

/** Fields an intake record never carries: the register's own judgments and the scripts' output. */
const forbidden = ['favorite', 'favoriteNote', 'caveat', 'logo', 'referringSubnets', 'greenWebId'];

/** Fields every record carries without a citation. */
const uncited = new Set([
  'id',
  'name',
  'urls',
  'description',
  'figure',
  'addedAt',
  'checkedAt',
  'ai',
  'status',
  'criterion',
  'boundedSearch',
  'sources',
]);

/** Second-level labels under which a registrable domain takes three labels, as in example.co.uk. */
const secondLevel = new Set(['co', 'com', 'net', 'org', 'ac', 'gov', 'edu', 'ne', 'or']);

/** The registrable domain of a host, close enough for telling a provider from a third party. */
export function siteOf(host: string): string {
  const labels = host.toLowerCase().replace(/\.$/, '').split('.');
  const take = labels.length > 2 && secondLevel.has(labels[labels.length - 2]) ? 3 : 2;
  return labels.slice(-take).join('.');
}

function hostOf(url: string): string | null {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

function split(file: string): { frontmatter: Record<string, unknown>; body: string } | null {
  const match = file.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return null;
  const frontmatter = parseYaml(match[1]);
  return frontmatter && typeof frontmatter === 'object' ? { frontmatter, body: match[2] } : null;
}

const urlsIn = (text: string) => text.match(/https?:\/\/[^\s)<>"'\]]+/g) ?? [];

function daysApart(date: unknown, today: Date): number {
  const day = new Date(`${String(date)}T00:00:00Z`);
  return Number.isNaN(day.getTime()) ? Infinity : Math.abs(day.getTime() - today.getTime()) / 86_400_000;
}

/**
 * Problems with one new record, empty when it may merge. `existingSites` holds
 * the registrable domain of every record already on `main`.
 */
export function recordProblems(id: string, file: string, existingSites: Set<string>, today: Date): string[] {
  const parts = split(file);
  if (!parts) return ['no frontmatter'];
  const { frontmatter: record, body } = parts;
  const problems: string[] = [];
  const urls = (record.urls ?? {}) as Record<string, unknown>;
  const home = typeof urls.home === 'string' ? urls.home : '';
  const homeHost = hostOf(home);
  const site = homeHost ? siteOf(homeHost) : '';
  const onSite = (url: string) => {
    const host = hostOf(url);
    return host !== null && siteOf(host) === site;
  };

  if (record.id !== id) problems.push(`id is not the file name ${id}`);
  if (record.ai !== 'authored') problems.push('ai must be authored');
  if (!record.figure) problems.push('figure missing');
  if (!home.startsWith('https://') || !homeHost) problems.push('urls.home must be an https address');
  else if (existingSites.has(site)) problems.push(`${site} already has a record`);
  for (const field of ['addedAt', 'checkedAt'])
    if (daysApart(record[field], today) > 1) problems.push(`${field} must be today`);
  for (const field of forbidden) if (field in record) problems.push(`${field} is not written by intake`);

  if (body.split(/\s+/).filter(Boolean).length > maxBodyWords) problems.push(`body over ${maxBodyWords} words`);
  if (/<[a-zA-Z!/]/.test(body)) problems.push('raw HTML in the body');
  if (/!\[/.test(body)) problems.push('image in the body');
  for (const url of urlsIn(body)) if (!onSite(url)) problems.push(`body links off the provider's site: ${url}`);

  if (record.status === undefined) {
    if ('criterion' in record) problems.push('a listed record names no criterion');
    if (!Array.isArray(record.category) || record.category.length === 0) problems.push('category missing');
    for (const key of ['pricing', 'docs', 'terms']) if (!urls[key]) problems.push(`urls.${key} missing`);
    const sources = Array.isArray(record.sources) ? (record.sources as { field?: string; url?: string }[]) : [];
    for (const url of [...Object.values(urls), ...sources.map((source) => source.url)])
      if (typeof url !== 'string' || !onSite(url)) problems.push(`off the provider's site: ${String(url)}`);
    const cited = new Set(sources.map((source) => source.field));
    for (const key of Object.keys(record))
      if (!uncited.has(key) && !cited.has(key)) problems.push(`${key} has no sources entry`);
  } else if (record.status === 'stub') {
    if (typeof record.criterion !== 'number') problems.push('a stub from intake names the criterion it failed');
  } else {
    problems.push(`status ${String(record.status)} is not written by intake`);
  }
  return problems;
}

/** Problems with one answer, empty when the Action may post it. `sites` are the new records' domains. */
export function answerProblems(file: string, sites: Set<string>): string[] {
  const problems: string[] = [];
  const lines = file.trim().split('\n');
  if (lines[0] !== 'close' && lines[0] !== 'keep') problems.push('first line must be close or keep');
  if (lines[1] !== '🤖' || lines[lines.length - 1] !== '🤖') problems.push('the comment must open and close with 🤖');
  if (file.length > maxAnswerLength) problems.push(`over ${maxAnswerLength} characters`);
  if (file.includes('@')) problems.push('an @ notifies someone');
  for (const url of urlsIn(file)) {
    const host = hostOf(url);
    const ours =
      host === 'www.findhost.app' ||
      (host === 'github.com' && new URL(url).pathname.startsWith('/fortrabbit/findhost/'));
    if (!ours && !(host && sites.has(siteOf(host)))) problems.push(`links to a third party: ${url}`);
  }
  return problems;
}
