# Wealth Bridge® website — thewealthbridge.in

A static, multi-page website (52 pages) built with Vite. Every page is plain HTML, so search engines see the full content. A small PHP script delivers the enquiry form by email.

## Commands

    npm install          # once
    npm run pages        # regenerate the generated pages, header, footer and sitemap
    npm run dev          # local preview at http://localhost:5173
    npm run build        # runs `pages`, then writes the production site to dist/
    npm run qa           # checks dist/: links, anchors, titles, descriptions, H1s, images, schema, sitemap
    npm run check        # compliance-calendar date tests
    npm start            # serves dist/ with Node (server.cjs)

## Deploying

### Shared hosting with PHP (recommended: the enquiry form emails you)
1. Run `npm run build`.
2. Upload **everything inside `dist/`**, including `.htaccess` and the `api/` folder, to `public_html`.
3. In `dist/api/enquiry.php` (or `public/api/enquiry.php` before building), check `TO_EMAIL`. Set `FROM_EMAIL` to an address on your own domain, such as `website@thewealthbridge.in`, and create that mailbox or a forwarder in cPanel. Mail from a domain address is far less likely to land in spam.
4. Send a test enquiry from the live Contact page and confirm the email arrives.

### Node.js hosting
Entry file `server.cjs`, build command `npm run build`, start command `npm start`. Node does not run PHP, so the form shows a one-click **WhatsApp fallback** containing the visitor's details instead of emailing. For email delivery on Node hosting, use PHP hosting or add an SMTP service.

## Activating Google services (credentials needed from you)

| Service | What to do | Where |
|---|---|---|
| Google Search Console | Add the domain property, verify by DNS TXT record, then submit `https://thewealthbridge.in/sitemap.xml` | search.google.com/search-console |
| Google Tag Manager / GA4 | Create a GTM container (preferred) or a GA4 property, then put the ID in `site-config.js` | `public/site-config.js` (or `site-config.js` on the server; no rebuild needed) |
| Google Business Profile | Copy the "Ask for reviews" link and replace the Maps link in `review/index.html`. Keep name, address and phone identical to the website | business.google.com |
| WhatsApp Business | The site uses +91 86677 53901 through wa.me links. Set a greeting and away message in the WhatsApp Business app | WhatsApp Business app |
| LinkedIn / Instagram | Add the profile URLs to `SOCIAL` in `scripts/wb/site.mjs` and to `sameAs` in the schema, then rebuild | scripts/wb/site.mjs |

**Analytics stay off until an ID is set.** After that, a consent banner appears, and nothing loads unless the visitor accepts. Events sent to the dataLayer: `click_to_call`, `click_whatsapp`, `click_email`, `consultation_click`, `notice_pathway_click`, `generate_lead` (form sent) and `enquiry_fallback`. In GTM, mark `generate_lead`, `click_to_call` and `click_whatsapp` as key events.

## Where things live

| Path | What it is |
|---|---|
| `content/hubs.mjs` | Income Tax, GST Services, Tax Litigation, Business Consulting and Corporate Compliance pages |
| `content/services.mjs` | Service pages: return filing, subsidies, DPR, MSME, registration, bookkeeping, ROC, PF & ESI, TDS, trusts, and the Vellore and Chennai office pages |
| `content/msme.mjs` | MSME hub and sub-pages |
| `content/tools.mjs`, `src/calculators.js` | Calculator pages and their logic |
| `content/people.mjs` | Founder profile |
| `content/tamil.mjs` | Tamil draft pages (noindex until approved) |
| `content/landings.mjs` | The search landing pages: notice reply, appeals, ITAT, High Court, GSTAT, GST litigation, GST consultant in Vellore |
| `content/insights.mjs` | Insights articles (categories, dates, legal references) |
| `content/LEGAL-FACTS.md` | Statutory facts the content relies on, with the date each was verified. **Update this first** when the law changes |
| `scripts/wb/site.mjs` | Contact details, navigation, header, footer, social links |
| `scripts/wb/template.mjs` | Page template, schema, and the v2 components: review seal (`REVIEWED` date), notice badges, case timeline, mobile action bar |
| `scripts/wb/enquiry.mjs` | The enquiry form |
| `scripts/wb/patch-existing.mjs` | Changes applied to the original pages (home notice section, contact form, titles, schema) |
| `src/styles/site.css` | The single site stylesheet: tokens (colours, type scale, radii) first, then components. Edit tokens rather than adding literal colours |
| `src/nav.js`, `src/enquiry.js`, `src/analytics.js`, `src/insights.js` | Menu, form, consent-aware tracking, Insights search |
| `public/api/enquiry.php` | Form handler: validation, honeypot, timing check, rate limit, email; stores nothing |
| `public/assets/brand/` | Logo assets cut from the approved artwork, including the original lockup (`wealthbridge-logo-original.png`) |

Generated pages (hubs, landing pages, Insights) are rebuilt on every `npm run build`: **edit the files in `content/`, not the generated HTML.** The remaining pages (home, about, services index, contact, FAQ, tools, calendar, legal pages) are edited directly in their `index.html`. The build re-applies the shared header and footer to them.

## Brand rules used
- Logo: the approved horse-and-striped-W emblem, extracted from the original artwork with its gradient intact. It is not redrawn or recoloured. In the footer it sits on a white tile rather than being recoloured for the dark background.
- Lockup order: emblem → WEALTH BRIDGE® → Making More Possibilities → Tax & Business Consulting.
- Colours: navy #04275B → royal blue #035ACE (sampled from the emblem), wordmark navy #1F417E, white, subtle greys.
- Typeface: **Jost** (SIL Open Font License), a geometric face close to Tw Cen MT. Tw Cen MT is a commercial Monotype font. If you buy a web licence for it, replace the `@font-face` rules in `src/styles/brand.css`.
