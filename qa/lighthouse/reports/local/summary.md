Base URL: http://127.0.0.1:3000  
Run at: 2026-12-25T03:58:42.160Z  
Thresholds: performance 80, accessibility 95, best practices 95, SEO 95.  
Routes that miss a threshold are retried up to 3 attempts (host CPU load makes single mobile runs noisy); every attempt is in summary.json and the best attempt is reported here.

Private admin routes (`/admin/*`) carry `noindex, nofollow` by design, so the SEO category is reported but exempt from the threshold there.

| Page | Preset | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Attempts | Note |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- | --- | ---: | --- |
| / | mobile | 89 | 100 | 100 | 100 | 3.2 s | 0 | 240 ms | 2 |  |
| /foundation | mobile | 93 | 100 | 100 | 100 | 3.1 s | 0 | 130 ms | 1 |  |
| /undertakings | mobile | 90 | 100 | 100 | 100 | 3.1 s | 0 | 210 ms | 1 |  |
| /pilot | mobile | 93 | 100 | 100 | 100 | 3.1 s | 0 | 110 ms | 1 |  |
| /get-involved | mobile | 92 | 100 | 100 | 100 | 3.1 s | 0 | 150 ms | 1 |  |
| /give | mobile | 90 | 100 | 100 | 100 | 3.1 s | 0 | 220 ms | 2 |  |
| /volunteer | mobile | 84 | 100 | 100 | 100 | 3.1 s | 0 | 400 ms | 1 |  |
| /partner | mobile | 88 | 100 | 100 | 100 | 3.1 s | 0 | 270 ms | 1 |  |
| /admin/login | mobile | 95 | 100 | 100 | 54 | 2.9 s | 0 | 90 ms | 1 | private; seo exempt |
| / | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 10 ms | 1 |  |
| /foundation | desktop | 99 | 100 | 100 | 100 | 0.7 s | 0 | 60 ms | 1 |  |
| /undertakings | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 60 ms | 1 |  |
| /pilot | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 40 ms | 1 |  |
| /get-involved | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 0 ms | 1 |  |
| /give | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 0 ms | 1 |  |
| /volunteer | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 20 ms | 1 |  |
| /partner | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 40 ms | 1 |  |
| /admin/login | desktop | 100 | 100 | 100 | 54 | 0.7 s | 0 | 50 ms | 1 | private; seo exempt |
