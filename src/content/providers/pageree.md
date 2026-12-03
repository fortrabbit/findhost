---
id: pageree
name: Pageree
urls:
  home: https://pageree.com
  pricing: https://pageree.com/pricing
  docs: https://pageree.com/docs
  terms: https://pageree.com/terms
category:
  - lcnc
  - static
description: A hosted MCP server through which an AI assistant writes, publishes and measures single landing pages.
hqCountry: RS
sshAccess: none
pricingModel: fixed-tier
entryPrice: { amount: 5, currency: USD, period: month }
priceFrom: sm
currencies:
  - USD
billingPeriods:
  - monthly
  - yearly
freeTier: permanent
moneyBack: none
mcpServer: official
addedAt: 2026-12-03
checkedAt: 2026-12-03
sources:
  - { field: hqCountry, url: 'https://pageree.com/terms', checkedAt: 2026-12-03 }
  - { field: category, url: 'https://pageree.com/guides/claude-code-landing-page.md', checkedAt: 2026-12-03 }
  - { field: sshAccess, url: 'https://pageree.com/docs', checkedAt: 2026-12-03 }
  - { field: pricingModel, url: 'https://pageree.com/pricing', checkedAt: 2026-12-03 }
  - { field: entryPrice, url: 'https://pageree.com/pricing', checkedAt: 2026-12-03 }
  - { field: priceFrom, url: 'https://pageree.com/pricing', checkedAt: 2026-12-03 }
  - { field: currencies, url: 'https://pageree.com/pricing', checkedAt: 2026-12-03 }
  - { field: billingPeriods, url: 'https://pageree.com/pricing', checkedAt: 2026-12-03 }
  - { field: freeTier, url: 'https://pageree.com/pricing', checkedAt: 2026-12-03 }
  - { field: moneyBack, url: 'https://pageree.com/terms', checkedAt: 2026-12-03 }
  - { field: mcpServer, url: 'https://pageree.com/docs', checkedAt: 2026-12-03 }
  - { field: 'infrastructure', url: 'https://pageree.com/subprocessors', checkedAt: 2026-12-03 }
figure:
  emoji: 📄
  color: rgb(34, 70, 62)
  textColor: rgb(236, 246, 242)
  text: One page at a time, written by your assistant.
ai: authored
---

Pageree is run by Aleksandr Shelestov PR JustOneDev, a sole trader in Belgrade, Serbia, as its [terms](https://pageree.com/terms) state. It is a hosted MCP server: an AI assistant connects over OAuth, writes a page as one HTML file with inline CSS and JavaScript, previews it and publishes it, as the [Claude Code guide](https://pageree.com/guides/claude-code-landing-page.md) describes. Form submissions, submission rules and per-page analytics come with it. There is no shell and no deployment of server-side code.

Plans are sized by the number of pages and a monthly allowance of AI-generated images. A free plan publishes a few pages without a custom domain; paid plans add one and start with a trial. Per the [subprocessor list](https://pageree.com/subprocessors), Cloudflare stores and serves the published pages and DigitalOcean hosts the servers and database for form submissions in the EU.

## Worth knowing

The [terms](https://pageree.com/terms) exclude discretionary refunds, and payments run through a merchant of record rather than Pageree itself.
