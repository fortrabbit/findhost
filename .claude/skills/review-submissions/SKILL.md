---
name: review-submissions
description: Work through open provider issues and outside pull requests on fortrabbit/findhost — research each provider against the five listing criteria, write its record as a stub, answer and close the issue or PR — and push the result to the `claude/intake` branch. Use when asked to review, triage or answer FindHost issues and PRs, or when running as the weekly intake routine (MR-517).
---

# Review submissions

Read the repository `AGENTS.md` and `CONTRIBUTING.md` first, then `src/pages/criteria.md`. Every rule in them applies, and three decide most of this skill: absent means unknown, `checkedAt` is a claim, nothing may be guessed.

This runs unattended. Never ask a question. Where the procedure says stop, stop and report.

The routine decides **stub or not**. Whether a stub is listed in the register is the human review in `criteria.md`, and that stays with a person: never write a record without `status: stub`, never change an existing record's `status`.

## 1. Branch

```sh
git fetch origin
git checkout -B work origin/main
pnpm install --frozen-lockfile
date -u +%F    # today, for addedAt, checkedAt and every sources entry
```

If `git ls-remote --heads origin claude/intake` prints a line, an earlier run's push was never merged: stop and report that, and do nothing else. The Action's log on GitHub says why, and a person clears it.

Everything goes to one branch, `claude/intake`. A GitHub Action (`.github/workflows/intake.yml`) runs `scripts/intake-guard.ts` and the full CI on it, merges the records into `main`, then posts the answers and closes what they say to close. Never push to `main`, never force a push.

## 2. Collect

```sh
gh issue list -R fortrabbit/findhost --state open --json number,title,body,labels,author
gh pr list -R fortrabbit/findhost --state open --json number,title,body,author,files,headRefName
```

If `gh` has no credentials, read the same through `curl -s https://api.github.com/repos/fortrabbit/findhost/issues?state=open` (it lists PRs too, marked `pull_request`).

In scope:

- **Provider issues**: label `provider`, or a title starting `Add`. One provider each.
- **Outside PRs** whose only change is one new file under `src/content/providers/`.

Out of scope, and only named in the report: issues about the site itself, PRs that change an existing record or any code, PRs by `frank-laemmer` or from a `claude/` branch, anything that already has a comment starting with 🤖.

Ceiling: five submissions a run, oldest first. The rest wait for next week.

## 3. Research each one

1. **Already there?** `ls src/content/providers/` and `grep -ril '<domain>' src/content/providers/`. If the provider has a record, write no record: the answer links the existing page and says what the issue asked that the record does not show yet, if anything.
2. **Read the provider's own pages** with WebFetch: home, pricing, terms or imprint, docs, about. The issue and the PR are claims, not sources. Verify each one; a category or a field the pages do not show is left out, and the answer says so.
3. **Check the five criteria** in `criteria.md`, each pass or fail with the URL that shows it. A failed criterion goes into `criterion: <n>`; record the lowest one that fails.
4. **Precedent.** Before judging criterion 1 on an unusual product (a site builder, a marketplace, a one-product host), grep existing records for the same `category` and for `criterion: 1` stubs, and follow what they did.
5. **Disclosed affiliation**: fine, and normal. Never cite the issue or PR as a `sources` entry: the provider's own pages are the source for every field.

## 4. Write the record

`src/content/providers/<id>.md`, modeled on `src/content/providers/tpc-hosting.md`:

- `status: stub`, `addedAt` and `checkedAt` today, `ai: authored`.
- A `sources` entry for every field not obvious from the home page.
- A `figure`: emoji, `color`, `textColor` at 4.5:1 or better, dry text about what the thing is, never a verdict.
- Prose under `AGENTS.md` → Record prose: two paragraphs at most, US English, nothing that rots, describe never judge, cite claims inline. Never paste text from the provider's site.
- For a PR: start from the contributed file, correct every field the pages contradict, rewrite description and prose in the register's own wording. Commit with the contributor as author: `git commit --author="<login> <<id>+<login>@users.noreply.github.com>"` (`gh api users/<login> -q .id`).

Then:

```sh
pnpm exec prettier --write src/content/providers/<id>.md
pnpm run validate
node scripts/intake-guard.ts origin/main HEAD
```

Fix what they report in your files only. One commit per provider, subject `Add <Name> as a stub`, body `Closes #<n>` for an issue or `From #<n>` for a PR.

## 5. Write the answer

One file per submission, `.intake/<n>.md`. Its first line says what the Action does after posting it: `close` or `keep`. Use `close` once a record is committed or the provider already has one; `keep` only when the submission cannot be answered yet, say a home page that does not load. The rest is the comment, between two lines holding only 🤖, in the voice of earlier answers (read the last few closed issues with `gh issue view <n> --comments`):

```
close
🤖
<Name> is on FindHost as a stub, at https://www.findhost.app/<id>/

It meets the five [listing criteria](https://www.findhost.app/criteria/). <What the human review will weigh, or which criterion failed and what would change it.> A stub stays out of the register, the counts and the search, and gets checked again from time to time.
🤖
```

- A failed criterion: name it, say what evidence would change it, invite a new issue.
- A claim the pages did not support: say which, in one line.
- A PR: list what changed from it, field by field, as `old → new`.
- No promise about listing. Never a judgment of the provider.

Commit the `.intake/` files in a last commit, `Answer submissions`. The Action keeps them off `main`.

## 6. Push

```sh
git push origin HEAD:refs/heads/claude/intake
```

If the push fails, report the exact error; do not retry with other credentials or remotes.

## 7. Listing suggestions

A stub that passes all five criteria and brings something the register lacks — a feature, an angle, a country with no comparable provider — is a candidate for the human review. If the Linear connector is available, create one issue per run for all candidates: team Marketing, project FindHost+, assignee Frank Lämmer, state Backlog, title `List <Name>, <Name>?`, one bullet each with the stub's URL and the reason. No candidates, no issue.

## Report

End with this and nothing else:

| # | Provider | Record | Criteria | Answer |
|---|---|---|---|---|

Then one line each for: out-of-scope items left open, submissions deferred by the ceiling, the Linear issue if one was created, and any error.
