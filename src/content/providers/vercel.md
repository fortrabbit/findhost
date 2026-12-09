---
id: vercel
name: Vercel
urls:
  home: https://vercel.com
  pricing: https://vercel.com/docs/plans
  status: https://www.vercel-status.com/
  terms: https://vercel.com/legal/terms
  docs: https://vercel.com/docs
category:
  - serverless
description: Vercel is a frontend platform for Javascript people. It's formerly known as Zeit and venture backed and high on the AI wave.
favorite: true
favoriteNote: Common choice among JS devs.
ownership: vc-backed
whoManagesOs: managed
useCases:
  - web-app
  - ai-app
audience:
  - enterprise
software:
  - nextjs
  - sveltekit
  - nuxt
  - astro
  - remix
social:
  x: https://x.com/vercel
  linkedin: https://linkedin.com/company/vercel
  github: https://github.com/vercel
  youtube: https://youtube.com/@VercelHQ
runtimes:
  - node
  - bun
  - python
  - ruby
  - go
  - rust
  - docker
persistentStorage: false
pricingModel: credit
priceFrom: md
priceTo: xl
currencies:
  - USD
billingPeriods:
  - monthly
exitWithin: a-month
freeTier: permanent
regions:
  - US
  - CA
  - BR
  - IE
  - GB
  - FR
  - DE
  - SE
  - AE
  - ZA
  - IN
  - SG
  - HK
  - JP
  - KR
  - AU
supportChannels:
  - email
supportTiering: paid-upgrade
apiAvailable: public
cliTool: official
domainRegistration: paid-addon
dnsHosting: included
cdnIncluded: included
staging: included
testDomain: included
collaboration: team
sla: true
referringSubnets: { now: 10343, before: 10201 }
wikidata: Q56069184
status: active
agentSignup: agent
addedAt: 2026-07-31
checkedAt: 2026-08-12
sources:
  - { field: wikidata, url: 'https://www.wikidata.org/wiki/Q56069184', checkedAt: 2026-09-09 }
  - { field: referringSubnets, url: 'https://majestic.com/reports/majestic-million', checkedAt: 2026-09-07 }
  - { field: apiAvailable, url: 'https://vercel.com/docs/rest-api', checkedAt: 2026-08-09 }
  - { field: ownership, url: 'https://vercel.com/about', checkedAt: 2026-08-01 }
  - { field: urls, url: 'https://vercel.com/legal/terms', checkedAt: 2026-08-01 }
  - { field: runtimes, url: 'https://vercel.com/docs/functions/runtimes', checkedAt: 2026-07-31 }
  - { field: persistentStorage, url: 'https://vercel.com/docs/functions/runtimes', checkedAt: 2026-07-31 }
  - { field: regions, url: 'https://vercel.com/docs/regions', checkedAt: 2026-07-31 }
  - { field: freeTier, url: 'https://vercel.com/docs/plans', checkedAt: 2026-07-31 }
  - { field: priceFrom, url: 'https://vercel.com/docs/plans/pro-plan', checkedAt: 2026-08-02 }
  - { field: priceTo, url: 'https://vercel.com/docs/plans/pro-plan', checkedAt: 2026-08-02 }
  - { field: currencies, url: 'https://vercel.com/legal/terms', checkedAt: 2026-08-02 }
  - { field: billingPeriods, url: 'https://vercel.com/docs/plans/pro-plan', checkedAt: 2026-08-02 }
  - { field: exitWithin, url: 'https://vercel.com/legal/terms', checkedAt: 2026-08-02 }
  - { field: pricingModel, url: 'https://vercel.com/docs/plans', checkedAt: 2026-07-31 }
  - { field: supportChannels, url: 'https://vercel.com/docs/plans', checkedAt: 2026-07-31 }
  - { field: supportTiering, url: 'https://vercel.com/docs/plans', checkedAt: 2026-07-31 }
  - { field: cliTool, url: 'https://vercel.com/docs/plans', checkedAt: 2026-07-31 }
  - { field: audience, url: 'https://vercel.com/docs/plans', checkedAt: 2026-07-31 }
  - { field: software, url: 'https://vercel.com/docs/frameworks', checkedAt: 2026-07-31 }
  - { field: useCases, url: 'https://vercel.com/', checkedAt: 2026-07-31 }
  - { field: domainRegistration, url: 'https://vercel.com/docs/domains/working-with-domains', checkedAt: 2026-08-12 }
  - { field: dnsHosting, url: 'https://vercel.com/docs/domains', checkedAt: 2026-08-12 }
  - { field: cdnIncluded, url: 'https://vercel.com/docs', checkedAt: 2026-08-12 }
  - { field: staging, url: 'https://vercel.com/docs/deployments/environments', checkedAt: 2026-08-12 }
  - { field: testDomain, url: 'https://vercel.com/docs/deployments/generated-urls', checkedAt: 2026-08-12 }
  - { field: collaboration, url: 'https://vercel.com/docs/accounts', checkedAt: 2026-08-12 }
  - { field: sla, url: 'https://vercel.com/legal/sla', checkedAt: 2026-08-30 }
  - { field: agentSignup, url: 'https://vercel.com/docs/cli/deploy', checkedAt: 2026-12-09 }
figure:
  emoji: 🔺
  color: rgb(77, 77, 157)
  textColor: rgb(234, 234, 245)
  text: The frontend cloud.
---

Vercel is a serverless platform for frontend frameworks and functions. Its official function runtimes cover Node.js, Bun, Python, Go, Ruby and Rust, alongside WebAssembly and an edge runtime; custom OCI container images can also be deployed through Vercel's own container registry. The build system detects and configures common frontend frameworks, among them Next.js, SvelteKit, Nuxt, Astro and Remix.

Functions execute in a microVM with a read-only filesystem and a writable temporary directory, and nothing written there persists. A function runs in one default compute region unless multi-region execution is enabled, which is a paid-plan feature, and functions left uninvoked in production are archived, which lengthens the next cold start.

## Worth knowing

Account plans run from a permanent free tier through usage-billed paid plans to a quoted enterprise tier. The free tier does not bill overage: it pauses once the included allowance is spent. Paid plans move to credit-based usage billing, so the monthly figure follows consumption rather than a fixed rate. Support is by email, with faster handling available as a paid upgrade. The [enterprise service level agreement](https://vercel.com/legal/sla) names 99.99% availability as a commercially reasonable effort, and credits 10% to 50% of the monthly fee when it is missed, claimed in writing within thirty days.
