---
id: sitehost
name: SiteHost
urls:
  home: https://sitehost.nz
  pricing: https://sitehost.nz/hosting/cloud-containers
  terms: https://sitehost.nz/about/terms
category:
  - paas
  - caas
  - vps
  - bare-metal
  - gpu
description: New Zealand host that owns its Auckland data center and sells Cloud Containers, a product that runs prebuilt or custom Docker images.
founded: 2004
hqCountry: NZ
ownership: independent
status: active
whoManagesOs: self-managed
infraContract:
  - owns-metal
useCases:
  - cms
  - e-commerce
  - web-app
  - api
  - headless-cms
  - background-jobs
audience:
  - agency
  - smb
  - government
  - enterprise
software:
  - wordpress
runtimes:
  - php
  - node
  - ruby
  - dotnet
  - docker
gpuCapacity:
  - instances
  - model-api
backupsIncluded: included
deployMethods:
  - git
  - file-transfer
  - docker-image
sshAccess: root
managedDatabases:
  - mysql
  - postgres
  - mongodb
  - redis
pricingModel: fixed-tier
priceFrom: md
priceTo: 2xl
currencies:
  - NZD
billingPeriods:
  - monthly
billingTiming: advance
exitWithin: a-quarter
entryPrice: { amount: 35, currency: NZD, period: month }
moneyBack: a-week
paymentMethods:
  - card
freeTier: none
regions:
  - NZ
  - AU
  - SG
  - GB
  - US
  - DE
supportChannels:
  - phone
  - email
supportHours: 24-7
sla: true
apiAvailable: public
iacSupport:
  - terraform
social:
  github: https://github.com/sitehostnz
  linkedin: https://www.linkedin.com/company/sitehost/
  facebook: https://www.facebook.com/SiteHost/
  x: https://twitter.com/sitehostnz
  bluesky: https://bsky.app/profile/sitehost.nz
domainRegistration: paid-addon
emailHosting: paid-addon
certifications:
  - iso-27001
collaboration: clients
referringSubnets: { now: 268, before: 278 }
addedAt: 2026-07-31
checkedAt: 2026-12-03
sources:
  - { field: referringSubnets, url: 'https://majestic.com/reports/majestic-million', checkedAt: 2026-09-07 }
  - { field: regions, url: 'https://sitehost.nz/hosting/cloud-containers', checkedAt: 2026-12-03 }
  - { field: regions, url: 'https://sitehost.nz/about', checkedAt: 2026-12-03 }
  - { field: founded, url: 'https://sitehost.nz/about', checkedAt: 2026-12-03 }
  - { field: hqCountry, url: 'https://sitehost.nz/about', checkedAt: 2026-12-03 }
  - { field: ownership, url: 'https://sitehost.nz/about', checkedAt: 2026-12-03 }
  - { field: supportHours, url: 'https://sitehost.nz/about', checkedAt: 2026-12-03 }
  - { field: entryPrice, url: 'https://sitehost.nz/hosting/cloud-containers', checkedAt: 2026-12-03 }
  - { field: priceFrom, url: 'https://sitehost.nz/hosting/cloud-containers', checkedAt: 2026-12-03 }
  - { field: priceTo, url: 'https://sitehost.nz/hosting/cloud-containers', checkedAt: 2026-12-03 }
  - { field: currencies, url: 'https://sitehost.nz/about/policies-compliance/terms-and-conditions', checkedAt: 2026-12-03 }
  - { field: billingPeriods, url: 'https://sitehost.nz/about/policies-compliance/terms-and-conditions', checkedAt: 2026-12-03 }
  - { field: billingTiming, url: 'https://sitehost.nz/about/policies-compliance/terms-and-conditions', checkedAt: 2026-12-03 }
  - { field: exitWithin, url: 'https://sitehost.nz/about/terms', checkedAt: 2026-08-02 }
  - { field: urls, url: 'https://sitehost.nz/about/policies-compliance/terms-and-conditions', checkedAt: 2026-12-03 }
  - { field: domainRegistration, url: 'https://sitehost.nz/about', checkedAt: 2026-12-03 }
  - { field: emailHosting, url: 'https://sitehost.nz/about', checkedAt: 2026-12-03 }
  - { field: category, url: 'https://sitehost.nz/about', checkedAt: 2026-12-03 }
  - { field: category, url: 'https://sitehost.nz/hosting/dedicated-servers', checkedAt: 2026-12-03 }
  - { field: gpuCapacity, url: 'https://sitehost.nz/services/ai-platform', checkedAt: 2026-12-03 }
  - { field: gpuCapacity, url: 'https://sitehost.nz/hosting/gpu-hosting', checkedAt: 2026-12-03 }
  - { field: backupsIncluded, url: 'https://sitehost.nz/hosting/cloud-containers', checkedAt: 2026-12-03 }
  - { field: moneyBack, url: 'https://sitehost.nz/hosting/cloud-containers', checkedAt: 2026-12-03 }
  - { field: paymentMethods, url: 'https://sitehost.nz/about/policies-compliance/terms-and-conditions', checkedAt: 2026-12-03 }
  - { field: sla, url: 'https://sitehost.nz/about/policies-compliance/terms-and-conditions', checkedAt: 2026-12-03 }
  - { field: certifications, url: 'https://sitehost.nz/about/policies-compliance/compliance-certifications', checkedAt: 2026-12-03 }
  - { field: collaboration, url: 'https://kb.sitehost.nz/account/account-contacts', checkedAt: 2026-12-03 }
  - { field: collaboration, url: 'https://kb.sitehost.nz/account/sub-accounts', checkedAt: 2026-12-03 }
figure:
  emoji: 🥝
  color: rgb(63, 172, 109)
  textColor: rgb(22, 52, 37)
  text: Containers, out of an Auckland data center.
ai: authored
---

SiteHost was founded in 2004, is still independently owned, and owns and operates its Auckland data center rather than renting rack space. It has since added hardware in Australia, Asia and the northern hemisphere. Besides Cloud Containers it sells Linux and Windows virtual servers and dedicated servers, unmanaged or with a managed service on top, and a GPU line that covers rented GPU servers and a hosted inference API with an OpenAI-compatible endpoint.

Cloud Containers is the part that makes it a platform rather than a host. Prebuilt stack images cover Nginx and Apache with a choice of PHP, Node.js, Ruby and .NET runtimes, plus WordPress and Silverstripe images and a set of database and search containers. Each container gets its own SSH and SFTP user, cron and environment variables; custom Docker images can be pushed through the company's own registry and build pipeline. Containers are sold in unmanaged and managed variants. There is a public API, a Terraform provider, and independent API clients written by New Zealand agencies and individuals.

## Worth knowing

Prices on the site are quoted excluding GST, so the figure a New Zealand customer pays is higher than the one shown.
