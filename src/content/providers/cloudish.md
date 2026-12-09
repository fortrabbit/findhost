---
id: cloudish
name: Cloudish
urls:
  home: https://www.cloudish.ai
  pricing: https://www.cloudish.ai/instances
  terms: https://www.cloudish.ai/terms
  docs: https://www.cloudish.ai/skill.md
category:
  - caas
  - gpu
description: Container host built for AI agents, which open an account with one API call, deploy a Dockerfile or image and pay from prepaid credits.
hqCountry: US
whoManagesOs: self-managed
useCases:
  - ai-app
  - web-app
  - api
runtimes:
  - docker
  - node
  - python
  - go
deployMethods:
  - docker-image
gpuCapacity:
  - instances
pricingModel: credit
priceFrom: sm
priceTo: 3xl
entryPrice: { amount: 7.84, currency: USD, period: month }
currencies:
  - USD
regions:
  - US
apiAvailable: public
agentSignup: agent
addedAt: 2026-12-09
checkedAt: 2026-12-09
sources:
  - { field: category, url: 'https://www.cloudish.ai/', checkedAt: 2026-12-09 }
  - { field: hqCountry, url: 'https://www.cloudish.ai/terms', checkedAt: 2026-12-09 }
  - { field: whoManagesOs, url: 'https://www.cloudish.ai/skill.md', checkedAt: 2026-12-09 }
  - { field: useCases, url: 'https://www.cloudish.ai/', checkedAt: 2026-12-09 }
  - { field: runtimes, url: 'https://www.cloudish.ai/skill.md', checkedAt: 2026-12-09 }
  - { field: deployMethods, url: 'https://www.cloudish.ai/skill.md', checkedAt: 2026-12-09 }
  - { field: gpuCapacity, url: 'https://www.cloudish.ai/instances', checkedAt: 2026-12-09 }
  - { field: pricingModel, url: 'https://www.cloudish.ai/instances', checkedAt: 2026-12-09 }
  - { field: priceFrom, url: 'https://www.cloudish.ai/instances', checkedAt: 2026-12-09 }
  - { field: priceTo, url: 'https://www.cloudish.ai/instances', checkedAt: 2026-12-09 }
  - { field: entryPrice, url: 'https://www.cloudish.ai/instances', checkedAt: 2026-12-09 }
  - { field: currencies, url: 'https://www.cloudish.ai/instances', checkedAt: 2026-12-09 }
  - { field: regions, url: 'https://www.cloudish.ai/skill.md', checkedAt: 2026-12-09 }
  - { field: apiAvailable, url: 'https://www.cloudish.ai/skill.md', checkedAt: 2026-12-09 }
  - { field: agentSignup, url: 'https://www.cloudish.ai/skill.md', checkedAt: 2026-12-09 }
figure:
  emoji: 🤖
  color: rgb(12, 74, 110)
  textColor: rgb(224, 242, 254)
  text: The agent signs up, the person claims it later.
ai: authored
---

Cloudish runs containers for AI agents. An agent opens an account with one unauthenticated call to the API and gets a key, with no form, email or card. It then uploads a build context with a Dockerfile, or names an existing image, and the app runs on an HTTPS address. A person can claim the key later to see usage and balance in a dashboard. The [API reference](https://www.cloudish.ai/skill.md) is written for agents to read.

Billing is prepaid credits at one US dollar each, metered per second while a container runs. The [instance table](https://www.cloudish.ai/instances) runs from a shared size at $7.84 a month always on to a GPU size with an RTX 4060. Volumes are available, managed databases are not. The [terms](https://www.cloudish.ai/terms) name Hal9 Inc in Redmond, Washington.

## Worth knowing

Apps run in one datacenter, in Seattle. There is no shell access into containers and no CLI: everything goes through the API.
