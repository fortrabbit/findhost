---
layout: ../layouts/Article.astro
title: Listing criteria
published: 2026-10-18
updated: 2026-12-09
description: How a hosting provider gets listed on FindHost. An AI research pass checks five criteria against the provider's own pages, and a provider that meets all five is listed.
lead: A research pass against five criteria. Meeting all five gets a provider listed.
---

FindHost lists a few hundred hosting providers, each with a reason to be here. Getting in takes one pass.

## Research pass

An AI agent reads the provider's own pages, fills in the record and checks five criteria:

1. **Runs an app, serves a site, or sells one of the things a site needs.** Code the customer deploys and can change — a managed instance of one product they cannot alter is software as a service, not hosting. Static hosting counts too, and so do the services a site depends on: a [registrar](/categories/domains-dns/), a mail host, a database service.
2. **Sold to the public.** Purchasable without sales call or invitation.
3. **Public pricing.** A price for at least one plan is published without login.
4. **Public technical documentation.** Documentation a developer could work from, not a billing FAQ.
5. **A named business.** The site names the legal entity behind it, such as a company with its legal form or a sole trader, in an imprint, the terms or on the contact page. Hosts that sell sign-up without identification have [a list of their own](/anonymous/).

A provider that meets all five is listed. Nobody reviews the record before it goes live, so every field cites the provider's own page it was read from. A mistake found later is corrected like any other, in a [GitHub issue](https://github.com/fortrabbit/findhost/issues/new?template=add-provider.yml).

The list stays alphabetical. The hearts are my own pick and have nothing to do with getting listed.

## Stubs

A provider that fails a criterion is a [stub](/stubs/) and names the number of the one it failed. The page stays up, out of the counts, the filters, the site search and search engines. Stubs get checked again from time to time. New evidence is welcome in a [GitHub issue](https://github.com/fortrabbit/findhost/issues/new?template=add-provider.yml).
