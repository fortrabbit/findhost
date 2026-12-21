---
id: mapledeploy
name: MapleDeploy
urls:
  home: https://mapledeploy.ca/
  pricing: https://mapledeploy.ca/#pricing
  docs: https://mapledeploy.ca/docs/deploy-your-first-app
  terms: https://mapledeploy.ca/legal/terms
category:
  - paas
description: A Canadian app hosting service that runs a dedicated Coolify server in Toronto for each customer.
hqCountry: CA
regions:
  - CA
deployMethods:
  - git
currencies:
  - CAD
billingPeriods:
  - monthly
entryPrice: { amount: 45, currency: CAD, period: month }
addedAt: 2026-12-21
checkedAt: 2026-12-21
sources:
  - { field: hqCountry, url: 'https://mapledeploy.ca/legal/terms', checkedAt: 2026-12-21 }
  - { field: category, url: 'https://mapledeploy.ca/', checkedAt: 2026-12-21 }
  - { field: regions, url: 'https://mapledeploy.ca/', checkedAt: 2026-12-21 }
  - { field: deployMethods, url: 'https://mapledeploy.ca/docs/deploy-your-first-app', checkedAt: 2026-12-21 }
  - { field: currencies, url: 'https://mapledeploy.ca/#pricing', checkedAt: 2026-12-21 }
  - { field: billingPeriods, url: 'https://mapledeploy.ca/#pricing', checkedAt: 2026-12-21 }
  - { field: entryPrice, url: 'https://mapledeploy.ca/#pricing', checkedAt: 2026-12-21 }
figure:
  emoji: 🍁
  color: rgb(122, 28, 28)
  textColor: rgb(255, 240, 236)
  text: One server per customer, in Toronto.
ai: authored
---

MapleDeploy is operated by Lawrence Digital Inc., a corporation formed in Ontario, as its [terms](https://mapledeploy.ca/legal/terms) state. Each customer gets a dedicated virtual server in Toronto running Coolify, an open-source deployment dashboard. Apps and databases share that server under one monthly price in Canadian dollars, which the [pricing section](https://mapledeploy.ca/#pricing) lists by server size.

Customers deploy from a Git repository using a Dockerfile or an automatically detected project, as the [first-app guide](https://mapledeploy.ca/docs/deploy-your-first-app) describes. The home page says MapleDeploy maintains the server, including operating system and Coolify updates, monitoring and weekly snapshots.
