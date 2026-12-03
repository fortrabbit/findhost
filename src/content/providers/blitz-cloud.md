---
id: blitz-cloud
name: blitz.cloud
urls:
  home: https://blitz.cloud
  pricing: https://blitz.cloud/pricing/
  terms: https://blitz.cloud/terms/
  docs: https://blitz.cloud/docs/
  status: https://status.blitz.cloud/
category:
  - paas
  - static
  - caas
  - dbaas
description: A German platform for apps deployed from a git repository, a container image, an uploaded folder or a catalog of open-source apps, with managed databases beside them.
hqCountry: DE
whoManagesOs: managed
infraContract:
  - resells-iaas
runsOn:
  - hetzner
useCases:
  - web-app
  - api
  - static-site
runtimes:
  - node
  - python
  - php
  - go
  - java
  - static
  - docker
software:
  - wordpress
  - laravel
  - django
  - nextjs
  - astro
  - hugo
deployMethods:
  - git
  - docker-image
  - control-panel
sshAccess: none
managedDatabases:
  - postgres
  - mariadb
  - redis
  - valkey
persistentStorage: true
backupsIncluded: included
pricingModel: fixed-tier
entryPrice: { amount: 3, currency: EUR, period: month }
priceFrom: xs
priceTo: md
currencies:
  - EUR
  - USD
  - GBP
  - CHF
  - CAD
  - AUD
  - SEK
  - DKK
  - PLN
billingPeriods:
  - monthly
  - yearly
exitWithin: a-month
freeTier: permanent
regions:
  - DE
  - FI
gdprDpa: standard
domainRegistration: paid-addon
dnsHosting: included
testDomain: included
collaboration: team
mcpServer: official
cliTool: official
addedAt: 2026-12-03
checkedAt: 2026-12-03
sources:
  - { field: hqCountry, url: 'https://blitz.cloud/imprint/', checkedAt: 2026-12-03 }
  - { field: category, url: 'https://blitz.cloud/docs/', checkedAt: 2026-12-03 }
  - { field: infraContract, url: 'https://blitz.cloud/eu-data/', checkedAt: 2026-12-03 }
  - { field: runsOn, url: 'https://blitz.cloud/eu-data/', checkedAt: 2026-12-03 }
  - { field: regions, url: 'https://blitz.cloud/eu-data/', checkedAt: 2026-12-03 }
  - { field: gdprDpa, url: 'https://blitz.cloud/eu-data/', checkedAt: 2026-12-03 }
  - { field: Cloudflare, url: 'https://blitz.cloud/eu-data/', checkedAt: 2026-12-03 }
  - { field: runtimes, url: 'https://blitz.cloud/docs/deploy-from-github.md', checkedAt: 2026-12-03 }
  - { field: software, url: 'https://blitz.cloud/docs/deploy-from-github.md', checkedAt: 2026-12-03 }
  - { field: deployMethods, url: 'https://blitz.cloud/docs/', checkedAt: 2026-12-03 }
  - { field: sshAccess, url: 'https://blitz.cloud/docs/cli.md', checkedAt: 2026-12-03 }
  - { field: cliTool, url: 'https://blitz.cloud/docs/cli.md', checkedAt: 2026-12-03 }
  - { field: mcpServer, url: 'https://blitz.cloud/docs/ai-assistants.md', checkedAt: 2026-12-03 }
  - { field: managedDatabases, url: 'https://blitz.cloud/docs/databases.md', checkedAt: 2026-12-03 }
  - { field: persistentStorage, url: 'https://blitz.cloud/docs/settings-and-files.md', checkedAt: 2026-12-03 }
  - { field: backupsIncluded, url: 'https://blitz.cloud/pricing/', checkedAt: 2026-12-03 }
  - { field: pricingModel, url: 'https://blitz.cloud/pricing/', checkedAt: 2026-12-03 }
  - { field: entryPrice, url: 'https://blitz.cloud/pricing/', checkedAt: 2026-12-03 }
  - { field: priceFrom, url: 'https://blitz.cloud/pricing/', checkedAt: 2026-12-03 }
  - { field: priceTo, url: 'https://blitz.cloud/pricing/', checkedAt: 2026-12-03 }
  - { field: currencies, url: 'https://blitz.cloud/pricing/', checkedAt: 2026-12-03 }
  - { field: billingPeriods, url: 'https://blitz.cloud/pricing/', checkedAt: 2026-12-03 }
  - { field: exitWithin, url: 'https://blitz.cloud/pricing/', checkedAt: 2026-12-03 }
  - { field: freeTier, url: 'https://blitz.cloud/pricing/', checkedAt: 2026-12-03 }
  - { field: collaboration, url: 'https://blitz.cloud/pricing/', checkedAt: 2026-12-03 }
  - { field: domainRegistration, url: 'https://blitz.cloud/docs/addresses-and-https.md', checkedAt: 2026-12-03 }
  - { field: dnsHosting, url: 'https://blitz.cloud/docs/addresses-and-https.md', checkedAt: 2026-12-03 }
  - { field: testDomain, url: 'https://blitz.cloud/docs/addresses-and-https.md', checkedAt: 2026-12-03 }
figure:
  emoji: ⚡
  color: rgb(22, 26, 44)
  textColor: rgb(250, 218, 94)
  text: A repo, an image or a folder, put online from Regensburg.
ai: authored
---

blitz.cloud runs applications deployed from a git repository, a container image, an uploaded folder of static files or a catalog of open-source apps, with managed PostgreSQL, MariaDB and Redis-compatible databases beside them. A repository without a Dockerfile gets one from fixed recipes for common stacks, and otherwise from a language model, as the [GitHub deployment docs](https://blitz.cloud/docs/deploy-from-github.md) describe. A CLI and an MCP server operate the apps. The company is BlitzWorks UG (haftungsbeschränkt) in Regensburg, per its [imprint](https://blitz.cloud/imprint/).

Plans are fixed monthly or yearly prices with hard limits and no metered overage: a free plan whose apps sleep when idle, a per-app upgrade that keeps a single app running, and account plans that keep every app running. The [EU data page](https://blitz.cloud/eu-data/) places the servers at Hetzner in Germany, backups on Hetzner storage in Finland, and Cloudflare in front of the platform's own addresses but not of domains a customer connects.

## Worth knowing

There is no shell access; the CLI runs single commands inside an app with a time limit. No public HTTP API is documented apart from the CLI and MCP server.
