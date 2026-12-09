---
id: edgeone-makers
name: EdgeOne Makers
urls:
  home: https://pages.edgeone.ai
  pricing: https://pages.edgeone.ai/pricing
  terms: https://www.tencentcloud.com/document/product/301/9248
  docs: https://pages.edgeone.ai/document/product-introduction
category:
  - static
  - serverless
description: Tencent's static and serverless platform, formerly EdgeOne Pages, where an agent can deploy without an account and the person claims the project within an hour.
hqCountry: CN
ownership: subsidiary
useCases:
  - static-site
  - web-app
  - ai-app
runtimes:
  - static
  - node
  - python
  - go
deployMethods:
  - git
freeTier: permanent
pricingModel: plan-plus-overage
priceFrom: sm
entryPrice: { amount: 10, currency: USD, period: month }
currencies:
  - USD
billingPeriods:
  - monthly
apiAvailable: public
cliTool: official
aiSignup: true
addedAt: 2026-12-09
checkedAt: 2026-12-09
sources:
  - { field: category, url: 'https://pages.edgeone.ai/document/product-introduction', checkedAt: 2026-12-09 }
  - { field: hqCountry, url: 'https://www.tencentcloud.com/document/product/301/9248', checkedAt: 2026-12-09 }
  - { field: ownership, url: 'https://www.tencentcloud.com/document/product/301/9248', checkedAt: 2026-12-09 }
  - { field: useCases, url: 'https://pages.edgeone.ai/', checkedAt: 2026-12-09 }
  - { field: runtimes, url: 'https://pages.edgeone.ai/document/product-introduction', checkedAt: 2026-12-09 }
  - { field: deployMethods, url: 'https://pages.edgeone.ai/document/product-introduction', checkedAt: 2026-12-09 }
  - { field: freeTier, url: 'https://pages.edgeone.ai/pricing', checkedAt: 2026-12-09 }
  - { field: pricingModel, url: 'https://pages.edgeone.ai/pricing', checkedAt: 2026-12-09 }
  - { field: priceFrom, url: 'https://pages.edgeone.ai/pricing', checkedAt: 2026-12-09 }
  - { field: entryPrice, url: 'https://pages.edgeone.ai/pricing', checkedAt: 2026-12-09 }
  - { field: currencies, url: 'https://pages.edgeone.ai/pricing', checkedAt: 2026-12-09 }
  - { field: billingPeriods, url: 'https://pages.edgeone.ai/pricing', checkedAt: 2026-12-09 }
  - { field: apiAvailable, url: 'https://pages.edgeone.ai/document/edgeone-cli', checkedAt: 2026-12-09 }
  - { field: cliTool, url: 'https://pages.edgeone.ai/document/edgeone-cli', checkedAt: 2026-12-09 }
  - { field: aiSignup, url: 'https://pages.edgeone.ai/document/edgeone-cli', checkedAt: 2026-12-09 }
figure:
  emoji: ⏳
  color: rgb(8, 47, 73)
  textColor: rgb(207, 250, 254)
  text: Deploy first, claim within the hour.
ai: authored
---

EdgeOne Makers, formerly EdgeOne Pages, is Tencent Cloud's platform for static sites and framework apps such as Next.js, Nuxt and Astro, with edge functions in JavaScript and cloud functions in Node.js, Python and Go. Code arrives from a Git repository, by direct upload, or through the `edgeone` CLI, and Edge KV, blob storage and PostgreSQL sit beside it.

`edgeone makers deploy --anonymous` deploys without logging in and returns a preview link. After signing in, `edgeone makers claim` moves the project to the account; an unclaimed project is deleted after 60 minutes, as the [CLI docs](https://pages.edgeone.ai/document/edgeone-cli) describe. The free plan has fixed quotas, the Pro plan costs $10 a month, marked down from $20, on the [pricing page](https://pages.edgeone.ai/pricing).

## Worth knowing

The CLI picks the China or the global site from the IP address it runs from. Contracts are signed with the regional Tencent company named in the Tencent Cloud [terms of service](https://www.tencentcloud.com/document/product/301/9248).
