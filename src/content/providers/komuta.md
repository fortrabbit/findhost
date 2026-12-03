---
id: komuta
name: Komuta
urls:
  home: https://www.komuta.io
  pricing: https://www.komuta.io/pricing
  status: https://status.komuta.io
  terms: https://www.komuta.io/terms
  docs: https://www.komuta.io/docs
category:
  - paas
  - dbaas
description: A platform that builds apps from a Dockerfile in a git repository and runs them beside managed PostgreSQL, Valkey and RabbitMQ.
hqCountry: GB
whoManagesOs: managed
useCases:
  - web-app
  - api
  - background-jobs
audience:
  - startup
  - agency
  - enterprise
runtimes:
  - docker
deployMethods:
  - git
managedDatabases:
  - postgres
  - valkey
persistentStorage: true
pricingModel: hourly
priceFrom: sm
entryPrice: { amount: 9, currency: USD, period: month }
currencies:
  - USD
billingPeriods:
  - monthly
billingTiming: arrears
paymentMethods:
  - card
exitWithin: a-day
freeTier: permanent
regions:
  - DE
gdprDpa: standard
supportChannels:
  - email
sla: false
testDomain: included
collaboration: team
mcpServer: official
addedAt: 2026-12-03
checkedAt: 2026-12-03
sources:
  - { field: hqCountry, url: 'https://www.komuta.io/terms', checkedAt: 2026-12-03 }
  - { field: urls, url: 'https://www.komuta.io/llms.txt', checkedAt: 2026-12-03 }
  - { field: category, url: 'https://www.komuta.io/docs/getting-started/concepts', checkedAt: 2026-12-03 }
  - { field: whoManagesOs, url: 'https://www.komuta.io/docs/getting-started/concepts', checkedAt: 2026-12-03 }
  - { field: useCases, url: 'https://www.komuta.io/docs/getting-started/concepts', checkedAt: 2026-12-03 }
  - { field: audience, url: 'https://www.komuta.io', checkedAt: 2026-12-03 }
  - { field: runtimes, url: 'https://www.komuta.io/docs/getting-started/concepts', checkedAt: 2026-12-03 }
  - { field: deployMethods, url: 'https://www.komuta.io/llms.txt', checkedAt: 2026-12-03 }
  - { field: managedDatabases, url: 'https://www.komuta.io/pricing', checkedAt: 2026-12-03 }
  - { field: persistentStorage, url: 'https://www.komuta.io/docs/getting-started/concepts', checkedAt: 2026-12-03 }
  - { field: pricingModel, url: 'https://www.komuta.io/docs/account/billing', checkedAt: 2026-12-03 }
  - { field: priceFrom, url: 'https://www.komuta.io/pricing', checkedAt: 2026-12-03 }
  - { field: entryPrice, url: 'https://www.komuta.io/pricing', checkedAt: 2026-12-03 }
  - { field: currencies, url: 'https://www.komuta.io/docs/account/billing', checkedAt: 2026-12-03 }
  - { field: billingPeriods, url: 'https://www.komuta.io/docs/account/billing', checkedAt: 2026-12-03 }
  - { field: billingTiming, url: 'https://www.komuta.io/docs/account/billing', checkedAt: 2026-12-03 }
  - { field: paymentMethods, url: 'https://www.komuta.io/docs/account/billing', checkedAt: 2026-12-03 }
  - { field: exitWithin, url: 'https://www.komuta.io/terms', checkedAt: 2026-12-03 }
  - { field: freeTier, url: 'https://www.komuta.io/pricing', checkedAt: 2026-12-03 }
  - { field: regions, url: 'https://www.komuta.io/docs/getting-started/concepts', checkedAt: 2026-12-03 }
  - { field: gdprDpa, url: 'https://www.komuta.io/dpa', checkedAt: 2026-12-03 }
  - { field: supportChannels, url: 'https://www.komuta.io/docs/support/support-tickets', checkedAt: 2026-12-03 }
  - { field: sla, url: 'https://www.komuta.io/sla', checkedAt: 2026-12-03 }
  - { field: testDomain, url: 'https://www.komuta.io/docs/getting-started/concepts', checkedAt: 2026-12-03 }
  - { field: collaboration, url: 'https://www.komuta.io/docs/getting-started/concepts', checkedAt: 2026-12-03 }
  - { field: mcpServer, url: 'https://www.komuta.io/docs/mcp/mcp-setup', checkedAt: 2026-12-03 }
  - { field: 'legal entity', url: 'https://find-and-update.company-information.service.gov.uk/company/17461011', checkedAt: 2026-12-03 }
  - { field: 'Stacks manifest', url: 'https://www.komuta.io/docs/stacks/stack-manifest-reference', checkedAt: 2026-12-03 }
figure:
  emoji: 🎛️
  color: rgb(20, 52, 60)
  textColor: rgb(232, 244, 246)
  text: Builds from a Dockerfile, or writes one and asks first.
ai: authored
---

Komuta builds services from a Dockerfile in a GitHub, GitLab or Azure DevOps repository and runs them with autoscaling replicas, persistent volumes, jobs and scheduled jobs. Where a repository has no Dockerfile, the [concepts page](https://www.komuta.io/docs/getting-started/concepts) describes an AI-generated one arriving as a pull request. Beside the services it runs managed PostgreSQL, Valkey, RabbitMQ, a MongoDB-compatible document database and an API gateway. A whole setup can be declared in one YAML file, a Stack, which shows a plan with an estimated monthly cost before anything is created, as the [manifest reference](https://www.komuta.io/docs/stacks/stack-manifest-reference) describes. An official MCP server lets AI assistants deploy, read logs and create databases.

Usage is metered by the hour and charged to a card in a monthly statement. One service per organization runs free on a small package that sleeps without traffic and has a monthly cap on awake hours. The contracting party in the [terms](https://www.komuta.io/terms) is SAGE TECHNOLOGY LTD, a company registered in England and Wales, and the site names SAGE TEKNOLOJİ A.Ş. in Antalya, Türkiye, as headquarters.

## Worth knowing

Services run in a single region in Germany. Neither the [DPA](https://www.komuta.io/dpa) nor the [SLA page](https://www.komuta.io/sla) names the infrastructure provider; the DPA offers the subprocessor list on request. The SLA page states that self-serve plans carry no contractual uptime commitment. The UK company was incorporated in 2026, per its [Companies House record](https://find-and-update.company-information.service.gov.uk/company/17461011).
