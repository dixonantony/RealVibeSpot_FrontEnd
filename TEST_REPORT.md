# Test report

Local static export validation took place on 26 November 2026 in Windows using Node 26.13.1.

| Check | Result |
| --- | --- |
| ESLint | Passed |
| TypeScript | Passed |
| Vitest | 4 passed |
| Next.js static export | Passed |
| Exported links and media references | 247 distinct local targets resolved across 231 HTML files |
| Indexing safeguards | All exported HTML files declare noindex in demo mode. The demo sitemap and RSS omit records. |
| npm production dependency audit | 0 vulnerabilities reported at the time of the run |
| Source secret pattern scan | No matches for private key headers or the AWS, GitHub and payment token formats checked |
| Chromium browser coverage | 26 passing checks across functional, viewport, accessibility and screenshot tests |
| Firefox and WebKit functional coverage | 4 passing checks per engine |
| Responsive overflow | 14 simulated viewports passed for home and comparison, including one phone landscape viewport |
| Automated accessibility | axe returned zero violations on home, search and comparison in both themes after comparison link targets were enlarged |
| Screenshots | 60 captures spanning ten routes in mobile, tablet and desktop widths in both themes |

The responsive tests used desktop browser emulation. Physical devices, field Core Web Vitals and a manual assistive technology audit remain unverified. The screenshot suite captures the current build; it does not compare against a historical baseline.


## Lighthouse mobile lab audit

The final local run used Playwright Chromium with Lighthouse's mobile defaults against the static preview with gzip compression. Results vary with the device and test environment.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 88 | 100 | 96 | 66 | 2.19 s | 0.019 | 424 ms |
| Article | 91 | 100 | 96 | 66 | 2.82 s | 0.007 | 230 ms |
| Deals | 89 | 100 | 96 | 66 | 2.32 s | 0.001 | 388 ms |

The demonstration's noindex directive reduces the SEO score. The article exceeded the 2.5 s LCP target, and Home and Deals scored below the 90 performance target. This audit did not measure field INP. Individual HTML Lighthouse reports are available in lighthouse-results/.

WebKit surfaced a search initialization race. Filters now wait until the shared URL has loaded before accepting changes. The URL restoration and filtering flow passed in all three engines after the fix. Firefox required running the browser tests outside the restricted local sandbox.