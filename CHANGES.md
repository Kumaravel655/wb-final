# Changes

## Dec 2026 — round 18: final full-site check
- Static QA: 68 pages, 59 sitemap URLs, 0 errors (one warning: the noindex 404 page has a short description). Compliance calendar checks pass.
- Every page (59 in the sitemap, 7 Tamil drafts, 404) loaded at 1,440 px and 390 px: no sideways scrolling, one H1 each, no script errors, and all 72 image files referenced return 200.
- Redirects tested on a fresh server: the five merged pages and /about/s-dineshbabu/ return 301 to the right page; unknown pages return 404.
- Content: no "2007", "S. Dineshbabu", D.A. Bhargavi or reviewer seal left in the built site; schema has foundingDate 2013 and the founder as Dineshbabu Sundaramoorthy; Tamil drafts stay out of the sitemap.
- Added `/favicon.ico` (browsers request it automatically; it was a 404).

## Dec 2026 — round 17: Tamil draft pages
- Tamil banners for /ta/, /ta/income-tax/, /ta/gst/, /ta/tax-notice/ and /ta/msme/ (labels in `content/hero-art.mjs`, under "Tamil drafts"; please include them in the Tamil review). The artwork font list now includes Tamil fonts. The Tamil Vellore and Chennai pages keep their city photos, like the English office pages.
- Every Tamil page has a "Read in English" button linking to the matching English page. English pages do not link to the Tamil drafts until they are approved (see `content/tamil.mjs`).
- The Tamil pages are still noindex and outside the sitemap.

## Dec 2026 — round 16: MSME pages
- "The MSME journey" band under the hero on /msme/ and all five sub-pages (`scripts/wb/msme-journey.mjs`): Register → Finance → Comply → Get paid → Recover, each stage linking to its page, the current page highlighted; swipeable on phones.
- "Check your category": a checker under the classification table on /msme/ and /msme/udyam-registration/ (`src/msme-class.js`). Enter investment and turnover in ₹ crore; it shows Micro, Small, Medium or above the limits (1 April 2025 limits: ₹2.5/10, ₹25/100, ₹125/500 crore), which limit decided it, and whether the 45-day payment rule applies. Tested with 1/8 (Micro), 1/40 (Small), 30/40 (Medium), 2.5/10 (Micro), 130/10 (above) and invalid input.

## Dec 2026 — round 15: tools and calculators
- Tools page: hero artwork of a calculator showing an estimated tax figure with tags for the four detailed calculators (`public/assets/art/tools-hero.svg`).
- "Work it out properly": the four detailed calculators are picture cards (each page's own banner art, description, "Open calculator →").
- "Quick calculators" heading above the income tax, GST and EMI calculators; calculator panels get a coloured top edge, tinted fields with a focus ring and a gradient Calculate button. All changes made by `patchTools` in `scripts/wb/patch-existing.mjs` and safe to rebuild.
- Checked: quick income tax (₹12 lakh salary → ₹0), EMI (₹5 lakh, 10%, 60 months → ₹10,624) and the old vs new regime calculator still compute.

## Dec 2026 — round 14: Contact and office pages
- New shared "Two offices, one team" block (`scripts/wb/offices.mjs`) on Contact and both office pages: four contact tiles (Call, WhatsApp, Vellore landline, Email), both office cards (address, landmark, phone numbers, a live "Open now / Opens …" badge in Indian time, Get directions, Office page) and an animated Vellore–Chennai route between them. On an office page that office comes first and is marked "You are here".
- Contact hero: original artwork of the two offices joined by a bridge, with Call, WhatsApp and "Reply within one working day" tags (`public/assets/art/contact-hero.svg`), replacing the stock skyline photo.
- The open/closed badge script now updates every badge on a page, not just the first.

## Dec 2026 — round 13: Insights
- Five category covers (`public/assets/art/ins-*.svg`: Income Tax, GST, MSME, Tax Litigation, Corporate & MCA) in the same colour families as the service pages.
- Index: cards with a cover strip, category colour tag, date, read time and "Read →"; the newest article is featured across two columns; the search and filter bar sits on a white card; filter chips show article counts.
- Articles: category cover in the hero, read time in the meta line, numbered "In this article" contents (from the article's headings, which now have anchors) and Share on WhatsApp, LinkedIn or email in a sticky side column on desktop; contents hidden on phones.

## Dec 2026 — round 12: service page layout
- Fix: service pages were 2,773 px wide in a 1,440 px window (the full-width pattern behind the content stretched past the screen), so the page could be dragged sideways. `main` now clips sideways overflow; checked on 10 page types at 1,440 px and 390 px.
- Content panels: each section heading has a numbered gradient badge (01, 02 … and "?" for questions), a short gold tab on the panel's top edge, a light border and shadow.
- One closing call to action per page: where a page has the enquiry form, the "Have a notice…" band is hidden (the footer strip follows the form); on pages without the form, the band stays and the footer strip is hidden.

## Dec 2026 — round 11: header and menu
- Desktop dropdowns are now wide panels: links in two columns, each with a one-line description (e.g. "First appeal in Form 35"), an "All … services" link, and a navy feature card with that section's artwork, a short pitch and a link (e.g. Income Tax → "Received a notice?" → notice reply). Descriptions and feature cards are in `NAV` in `scripts/wb/site.mjs`.
- Header: gradient Book a Consultation button, gradient top bar, active-section underline for dropdown sections, soft shadow under the sticky header.
- Phone menu: descriptions under each link, a blue guide line for open sections, feature cards hidden, faint pattern background, full-width gradient Book a Consultation button.

## Dec 2026 — round 10: enquiry form and footer
- Enquiry section (every page that has it): a navy intro panel with Call and WhatsApp, a three-step "what happens next" (we read it, we respond within one working day, scope and fee in writing) and the security note; a white form card with a gradient top edge, a "Send an enquiry" header, tinted fields with clear focus and error states, and a full-width gradient submit button. Hand-written pages (home, contact and others) now take the section from `scripts/wb/enquiry.mjs`, keeping their own heading and preselected service.
- Footer: a "Talk to a Wealth Bridge advisor today" strip with Call, WhatsApp and Send an enquiry; gold column headings; social links with icons; a large outlined WEALTH BRIDGE wordmark at the foot.

## Dec 2026 — round 9: reviews and FAQ
- Reviews: a navy score panel (5.0 counting up, stars, "132 client reviews", Leave a review / Read all on Google) that stays in view on desktop, beside a wall of review cards. The first review is featured; each card has a quote mark, a short topic tag and a "Google review" source line.
- FAQ: two columns. Left: heading, intro, a "Still have a question?" box with WhatsApp and call buttons, and the link to all questions (stays in view on desktop). Right: numbered question cards with a plus/minus control; the first one starts open.
- Fix: content revealed on scroll could stay invisible after a jump link (/#faq, #enquiry) moved the page; anything still hidden is now revealed once it is in view (`src/motion/reveal.js`).

## Dec 2026 — round 8: "Who we work with"
- The six stock photos are replaced by original scenes (`public/assets/art/ind-*.svg`): individuals (refund on a phone, Form 16), startups (incorporation certificate launching through PAN, TAN, GST, Udyam), small and medium businesses (factory, term loan sanctioned, subsidy), traders (shopfront, GST tax invoice, e-way bill, export globe), professionals (fees chart, appointments, Form 16A, advance tax), firms and institutions (building with MGT-7, AOC-4, 12AB, ECR).
- The chooser is a single segmented bar with the active choice in the brand gradient; left and right arrow keys move between choices; each card shows "01 / 06" and its suggested services as pill links.

## Dec 2026 — round 7: home page sections
- About section: the two stock photos are replaced by a "Since 2013" panel (large year, bridge-arch line, 2013 / 2017 / Today milestones, chips for 2 offices and a team of 11), with its own entrance animation in `src/motion/sections.js`.
- Our Services: each group now opens with a full-width banner (new wide artwork `svc-*-wide.svg`: three filed returns; four steps from notice to High Court; coins, sapling and rising bars) instead of a cropped side image; the notices group shows four cards in a row.
- How we work: the six steps are one connected path with numbered gold nodes on desktop and cards on phones.
- Why clients choose Wealth Bridge: portrait artwork for desktop (`why-review-tall.svg`), landscape on phones.

## Dec 2026 — round 6: page-hero artwork everywhere
- 33 service, hub, notice, appeal, MSME and calculator pages now open with their own original banner instead of a stock photo or plain illustration: the page's own forms (e.g. ASMT-10, Form 35, APL-01, MSME-1), a four-step "How it runs" panel and one key fact. Data in `content/hero-art.mjs`; drawn by `scripts/make-art.mjs` into `public/assets/art/hero/`. Colour families: income tax, GST, litigation, finance & growth, MCA & labour, MSME, accounts.
- Home "Why clients choose Wealth Bridge" illustration replaced with a reconciliation sheet under a magnifier ("Verified before filing").
- Vellore and Chennai office pages keep their city photos.

## Dec 2026 — round 5: brand artwork and About story
- Live-site fix documented in `DEPLOY.md` and `deploy/nginx-thewealthbridge.conf`: the server was running the Vite dev server; serve the build instead.
- Founded year is 2013 everywhere (text, titles, schema `foundingDate`, Tamil pages, llms.txt).
- Founder named "Dineshbabu Sundaramoorthy" everywhere; profile moved to /about/dineshbabu-sundaramoorthy/ (301 from /about/s-dineshbabu/).
- "Reviewed by" removed from service pages and articles; pages show "Updated <date>" only, and the schema no longer names a reviewer. Article bylines read "Prepared by the Wealth Bridge team".
- About page rebuilt: a seven-chapter story (2013 to today), each chapter with its own look; leadership cards for Dineshbabu Sundaramoorthy and Shofia Dinesh (MBA, Head of Administration and Client Relationships); nine specialist desks (income tax, GST, TDS, MSME, subsidies, project reports, ROC, PF & ESI, accounts); D.A. Bhargavi removed; value tiles.
- Home and footer: "Tamil Nadu, serving clients across the globe".
- Original vector artwork in `public/assets/art/` (made by `scripts/make-art.mjs`): home hero "the Wealth Bridge" (now also on phones), three service-group banners, and faint background patterns (ledger, chart, rupee, percent, documents, calculator, bridge arch) on white, Mist and navy grounds.

## Dec 2026 — audit Step 4: ongoing growth
- Four new Insights articles (12 in total) and a new MSME category: which GST notice you have (ASMT-10, DRC-01A, SCN); section 143(1)(a) adjustments; a section 43B(h) year-end checklist; old or new regime for 2026-27.
- Sitemap `lastmod` now changes only when a page's main content changes (hashes kept in `content/lastmod.json`), so search engines can trust it.
- `npm run qa` warns when the "Reviewed by" date (`REVIEWED.date` in `scripts/wb/template.mjs`) is more than 100 days old, as a quarterly legal-review reminder.
- The team routine (content calendar to Nov 2027, Business Profile posts, review requests, 30 tracked searches, AI-assistant checks, legal refresh) is in the Wealth Bridge Growth Playbook page.

## Dec 2026 — audit Step 3: content depth
- MSME hub at /msme/ (replaces /msme-support/, 301-redirected) with five sub-pages: Udyam registration, loans and CGTMSE, delayed payments and MSME Samadhaan, section 43B(h) with a due-date checker, and MSME compliance (MSME-1, GeM). MSME is now in the main menu (in place of "Services", which moved to the footer) and has its own footer column. Content in `content/msme.mjs`.
- Four calculators in `src/calculators.js`: old vs new tax regime, section 43B(h) payment checker, GST late fee and interest, and GST appeal pre-deposit. Pages in `content/tools.mjs`; the /tools/ page links to them. Results checked against hand calculations.
- Twelve thin service and office pages expanded to 740–1,180 words, each opening with an answer-first "key facts" block, plus tables (ITR forms, filing due dates, TDS default costs, tax audit thresholds, structure comparison, PF/ESI proceedings, bank ratios, PMEGP) and extra FAQs.
- Founder profile at /about/s-dineshbabu/ (ProfilePage schema), using only facts already published; linked from About, every review seal and article bylines. Add qualifications in `content/people.mjs` when confirmed.
- Seven Tamil draft pages under /ta/ (home, income tax, GST, tax notices, MSME, Vellore, Chennai) with Tamil labels. They are noindex and outside the sitemap and menus until approved; see the note at the top of `content/tamil.mjs` to publish them.
- MSME and calculator facts recorded in `content/LEGAL-FACTS.md`; `llms.txt` lists the new pages.

## Dec 2026 — audit Step 2: design system v2
- One stylesheet: `base.css`, `motion.css`, `theme.css` and `brand.css` merged into `src/styles/site.css` (tokens first). 178 overridden declarations and 122 unused rules removed; built CSS 132 KB → 113 KB with the new components. A computed-style comparison of 14,365 elements on 16 pages at 1440 px and 390 px showed 0 differences before the new components were added. `scripts/consolidate-css.mjs` is kept for the record.
- Type scale applied to headings (section 28→36 px, content 22→28 px, labels 13 px) and one card radius.
- New components, all generated from `scripts/wb/template.mjs`:
  - "Reviewed by S. Dineshbabu · Updated <date>" seal on every service page and article (date in `REVIEWED`), with `lastReviewed` / `reviewedBy` in the page schema.
  - Notice band on income tax, GST and litigation pages: form-code badges (ASMT-10, DRC-01A, 143(2), 148A…) linking to the right answer, and a six-stage case timeline with the time limit at each stage.
  - Mobile action bar now has Call, Book and WhatsApp.
- Service template: content sits on a full-width Mist ground with alternating white panels; notice band and enquiry section in Sky. White on service hubs is now 27–35% (was 74–78%); home 45%.
- The 13 hand-edited service and office pages now come from the generator (content/services.mjs), so every service page shares one template: notice band, review seal, Mist layout and, newly, the enquiry form. All body text was carried over (checked line by line); only the hero buttons (now Send an enquiry / WhatsApp) and the FAQ heading are standardised. Office pages gained related links.
- Consistent cooler tone for stock photos until real ones arrive; shot list in `PHOTO-BRIEF.md`.

## 30 Nov 2026 — audit Step 1: foundations
- Less white: new blue-tinted surfaces (Mist #EEF3FB, Sky #DCE7F8, Parchment #F6EEDC) in `src/styles/brand.css` ("Surfaces v2"). Home notice section is now a navy band; enquiry sections are Mist; service and landing pages alternate white and Mist panels; FAQ, Insights cards, side boxes and the desktop menu bar are tinted. Measured white on the home page: 80% → 37%; service hubs: about 75% → 53–59%.
- Type and radius scale tokens added (`--fs-*`, `--r-*`), ready for the Step 2 stylesheet consolidation.
- Removed unused fonts: Archivo, IBM Plex Sans and Manrope declarations and files (about 210 KB). Only Jost is shipped.
- Brand name is "Wealth Bridge" everywhere (titles, text, schema, manifest, llms.txt). "WealthBridge" is kept only as a schema alternateName.
- Home title and H1 now carry the search terms: "Income Tax & GST Consultant, Vellore & Chennai | Wealth Bridge".
- Merged duplicate pages (301 redirects in `public/.htaccess` and `server.cjs`): /gst-notices-appeals/ → /gst-notice-reply/, /income-tax-notices-appeals/ → /income-tax-notice-reply/, /notices-and-appeals/ → /tax-litigation/, /gst-litigation/ → /tax-litigation/#gst. The GST adjudication, ITC dispute, recovery and Companies Act / PF & ESI notice content moved into the Tax Litigation hub. Menus, footer, internal links and sitemap updated (48 pages, 46 in the sitemap).

## 17 Nov 2026 — complete redesign (round 2)
- Brand: approved logo emblem extracted at full resolution with its original gradient; lockup in the order emblem → WEALTHBRIDGE® → Making More Possibilities → Tax & Business Consulting, used in the header, footer, mobile menu, favicon, app icons and social image. The old flat, recoloured logo files were removed.
- Colours from the logo (navy #04275B → royal blue #035ACE); typeface Jost (licensed alternative to Tw Cen MT).
- Navigation: Home, About Us, Services, Income Tax, GST Services, Tax Litigation, Business Consulting, Corporate Compliance, Insights, Contact Us; dropdowns; sticky header; notice alert bar; consultation button.
- 24 new pages: five service hubs, a premium Tax Litigation page, ten search landing pages, the Insights index and eight articles.
- Home: "Received an income tax or GST notice?" section with six enquiry pathways.
- Enquiry form (all specified fields, validation, PHP email handler, WhatsApp fallback) on home, contact, litigation and every service page.
- Consent-based GA4 / GTM readiness with conversion events; privacy policy updated.
- Technical SEO: unique titles and descriptions within display limits, Service / Breadcrumb / FAQ / Article schema, regenerated sitemap, llms.txt.
- Removed: 3D tour code and the `three` dependency, unused tour images, map data, and the obsolete sync script.

## 17 Nov 2026 — corporate refinement (round 1)
- White/grey corporate surfaces, shorter home page, ticker removed, /review/ page with QR code, footer social links, title fixes.
