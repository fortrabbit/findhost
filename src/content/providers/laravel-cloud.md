---
id: laravel-cloud
name: Laravel Cloud
urls:
  home: https://laravel.com/cloud
  pricing: https://laravel.com/cloud/pricing
category:
  - paas
description: Laravel Cloud is the official platform by Laravel Holdings — managed, scale-to-zero hosting for Laravel and Symfony applications, billed by subscription plus usage.
whoManagesOs: managed
useCases:
  - web-app
  - e-commerce
  - side-project
specialisation:
  - laravel
software:
  - laravel
  - symfony
deployMethods:
  - git
managedDatabases:
  - mysql
  - postgres
  - valkey
pricingModel: usage-based
entryPrice: { amount: 5, currency: USD, period: month }
priceFrom: sm
priceTo: xl
currencies:
  - USD
billingPeriods:
  - monthly
freeTier: trial
contractMinimum: monthly
apiAvailable: public
regions:
  - US
  - CA
  - IE
  - GB
  - DE
  - SG
  - JP
  - AU
supportTiering: all-plans
referringSubnets: null
status: active
hqCountry: US
ownership: vc-backed
testDomain: included
staging: included
collaboration: team
addedAt: 2026-07-31
checkedAt: 2026-12-24
sources:
  - { field: hqCountry, url: 'https://laravel.com/cloud', checkedAt: 2026-08-09 }
  - { field: entryPrice, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: regions, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: managedDatabases, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: pricingModel, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: priceFrom, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: priceTo, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: currencies, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: billingPeriods, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: freeTier, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: contractMinimum, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: deployMethods, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: supportTiering, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: software, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-07-31 }
  - { field: useCases, url: 'https://laravel.com/cloud/pricing', checkedAt: 2026-12-24 }
  - { field: apiAvailable, url: 'https://laravel.com/cloud/docs/intro', checkedAt: 2026-12-24 }
  - { field: testDomain, url: 'https://laravel.com/cloud', checkedAt: 2026-12-24 }
  - { field: staging, url: 'https://laravel.com/cloud', checkedAt: 2026-12-24 }
  - { field: collaboration, url: 'https://laravel.com/cloud', checkedAt: 2026-12-24 }
  - { field: ownership, url: 'https://laravel.com/blog/accel-invests-57m-into-laravel', checkedAt: 2026-12-24 }
figure:
  emoji: 🧺
  color: rgb(164, 142, 70)
  textColor: rgb(44, 40, 19)
  text: The framework vendor's own platform.
---

Laravel Cloud is made by Laravel Holdings Inc., the company behind the Laravel framework, and is the framework vendor's own hosting platform. It reached general availability in 2025. It started Laravel-only and has since added Symfony support; other PHP frameworks and plain PHP have no route in.

Applications are imported from a repository and deployed without server configuration. Compute scales to zero when traffic stops and wakes on the next request. Data services are a serverless Postgres with its own sleep timer and a Valkey cache. Plans are a subscription with usage credits attached, stepping up to add autoscaling, preview environments and team roles, and a spending limit can be set to pause compute at a ceiling.

## Worth knowing

The subscription is not the bill. Compute, database time and bandwidth are metered on top of it, so the monthly figure moves with traffic.

Classic access paths are absent. There is no SSH or SFTP into a running application, and the Git integration is the only documented way in.
