# QA report — WealthBridge website, 17 November 2026

Every result below was produced by running the named check on the final build (`npm run build`). Nothing is reported as passed unless it was run.

| # | Check | Tool | Result |
|---|---|---|---|
| 1 | Dependencies install and audit | `npm install`, `npm audit --omit=dev` | Installed; **0 vulnerabilities**. Unused `three` dependency removed |
| 2 | Production build | `npm run build` (page generator + Vite 8) | Passes; 52 HTML pages, 177 files, 7.0 MB |
| 3 | Repeatable build | build run twice, diffed | Second run changes 0 pages |
| 4 | Automated tests | `npm run check` (compliance calendar) | **Passed** |
| 5 | Linting / syntax | `node --check` on all JS and build scripts; `php -l` on the form handler | No syntax errors. (The project has no ESLint configuration, so ESLint was not run) |
| 6 | HTML validation | html-validate (recommended rules) on all 52 pages | **0 errors** after fixes (input types, footer landmark, calculator submit buttons) |
| 7 | Links, anchors, routes | `npm run qa` | **0 broken links or anchors** across 52 pages |
| 8 | Metadata | `npm run qa` | Every page has a unique title, a description, a canonical URL, Open Graph and Twitter tags, and exactly one H1. Titles at or under 60 characters; only warning: the 404 page description (not indexed) |
| 9 | Structured data | `npm run qa` (JSON parse + required fields) | Valid on all pages: Organization/ProfessionalService, offices, founder, WebSite, WebPage, BreadcrumbList, Service, FAQPage, Article. No self-serving rating or review markup |
| 10 | Sitemap and robots.txt | `npm run qa` | Sitemap lists all 50 indexable pages; robots.txt points to it and does not block the site |
| 11 | Browser console and failed requests | Playwright crawl of all 52 pages at 1366, 820 and 390 px | **156 page loads, 0 script errors, 0 failed requests** |
| 12 | Responsive layout | Same crawl, plus visual review of key pages | 0 pages with horizontal overflow at desktop, tablet or mobile widths |
| 13 | Enquiry form (browser) | Playwright end-to-end | **16/16 passed**: service preselected from URL; required-field errors and focus; invalid mobile rejected; valid enquiry sent; email contains all fields; `generate_lead` event; WhatsApp fallback when PHP is unavailable; menu keyboard and Escape; click tracking; Insights search, filter and empty state |
| 14 | Form handler security | curl against PHP 8 built-in server | GET 405; cross-site 403; invalid data 422; honeypot and too-fast bots silently dropped; header injection neutralised; rate limit 429 after 5 per hour |
| 15 | Analytics consent | Playwright with a test GTM ID | No Google request before consent; GTM loads after "Accept"; the choice is remembered |
| 16 | Accessibility / performance / SEO | Lighthouse 12, mobile profile | Home: Performance 99, Accessibility 100, Best Practices 100, SEO 100 (desktop Performance 100). Tax Litigation 92/100/100/100. GST Appeals 95/100/100/100. Insights article 97/100/100/100. Contact 93/100/100/100 |
| 17 | Button contrast | Script over 7 page types | All buttons readable |

## Fixed during QA
- Hero image on generated pages fell below the text → laid out side by side.
- Tables clipped in the content column → resized to fit.
- Footer logo tile had low-contrast text → corrected.
- "Send an enquiry" in the dark contact band was invisible → white button.
- Notice label contrast 4.24:1 → raised above 4.5:1.
- Logo link's accessible name did not match its visible text → corrected.
- The form handler rejected a legitimate same-site request when the host included a port → fixed.
- An old WhatsApp script would have intercepted the new form → scoped to the legacy form only.

## Not tested here (needs the live server or your accounts)
- Real email delivery from your host's mail server. Send one test enquiry after upload.
- Google Search Console, GA4 / GTM and Business Profile, which need your logins (see README).
- Field Core Web Vitals, which Google measures over 28 days of real visits after launch.
