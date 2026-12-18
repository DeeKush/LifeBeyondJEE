# Local QA, 19 December 2026

Build, TypeScript, ESLint and three test suites passed. 19 noindex preview documents. Sitemap contains 17 intended launch pages. Local tests checked unique titles and descriptions, canonical links, JSON-LD parsing, H1 count, internal page paths, conditional code suppression, course prices, expiry and calculation limits.

Playwright ran headless Chrome on Windows. All 19 pages passed width checks at 320, 375, 390, 768, 1024 and 1440 CSS pixels, with a 200% CSS zoom check at 768. Axe reported no violations for tested WCAG 2.0/2.1 A and AA tags at 390 and 1440. See qa/ for 38 screenshots, two overviews and raw local logs. The browser suite covers local 308/query and 404 responses, keyboard skip link, mobile navigation, filtering, reset, privacy-safe event queue, Delta official destination and both clipboard outcomes with a synthetic fixture.

Chrome lab test used a 390 px viewport, 4x CPU slowdown, 150 ms latency and 200 KB/s download with cache disabled. One sample after responsive image optimisation measured homepage LCP 1892 ms, referral 980 ms and admissions guide 976 ms. Observed CLS was zero on these loads. No field data, INP, Lighthouse score, production analytics receipt, screen reader signoff, external schema validation or search ranking was established. Verify again on a hosted preview before launch.

## Local test output

~~~

> check
> tsc --noEmit


> lint
> eslint src tests


> test
> tsx --test tests/unit.ts

TAP version 13
# Subtest: referral gates and expiry
ok 1 - referral gates and expiry
  ---
  duration_ms: 121.6485
  type: 'test'
  ...
# Subtest: calculations
ok 2 - calculations
  ---
  duration_ms: 15.4758
  type: 'test'
  ...
# Subtest: static SEO, publication and internal links
ok 3 - static SEO, publication and internal links
  ---
  duration_ms: 40.3432
  type: 'test'
  ...
1..3
# tests 3
# suites 0
# pass 3
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 1516.9972

> qa
> tsx tests/browser.ts

1440 19 routes []
390 19 routes []
320 19 routes []
375 19 routes []
768 19 routes []
1024 19 routes []
Interactions passed

> perf
> tsx tests/perf.ts

/ { lcp: 1892, cls: 0 }
/scaler-nset-referral-code { lcp: 980, cls: 0 }
/guides/scaler-nset-admission { lcp: 976, cls: 0 }
Touch navigation passed
~~~
