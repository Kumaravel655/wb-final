# Photo brief: real photographs to replace stock images

Real photographs of your offices and people are the strongest trust signal a local firm has, for visitors and for Google. Until they arrive, the site gives every stock photo the same slightly cooler treatment (`img[src*="/img/photo/"]` in `src/styles/site.css`) so they look like one set.

## How to shoot
- A phone camera is fine. Shoot in daylight, landscape (horizontal), with the subject in the middle two-thirds of the frame.
- Keep the background tidy: no client files, screens or documents with readable names, PAN, GSTIN or amounts.
- Send the original files (not WhatsApp-compressed). We will crop, resize to WebP and write the alt text.
- Anyone who appears should agree in writing to their photo being used on the website.

## Shot list (in order of importance)

| # | Shot | Replaces | Used on |
|---|---|---|---|
| 1 | Dineshbabu Sundaramoorthy at his desk, looking at the camera, natural smile | `hero-advisor` (stock) | Home hero, About, founder profile, article bylines |
| 2 | Dineshbabu Sundaramoorthy reviewing a file with a team member | `about-review` | Home "about", Tax Litigation |
| 3 | Katpadi office from the street, with the signboard and the Union Bank building visible | `office-vellore-card` | Contact, Vellore office page, Google Business Profile |
| 4 | Katpadi office interior: reception and work area | `about-desk` | About, Vellore office page |
| 5 | Vadapalani office entrance and signboard | `office-chennai-card` | Contact, Chennai office page, Google Business Profile |
| 6 | Vadapalani office interior | — | Chennai office page |
| 7 | Team group photo (all staff), outdoors or in the office | — | About, home |
| 8 | Shofia at the front desk with a client (client facing away or consenting) | `review-desk-card` | Contact, About |
| 9 | Team member working on GST returns on a laptop (screen not readable) | `returns-card`, `returns-wide` | GST Return Filing, Income Tax Return Filing |
| 10 | A client meeting across the table (faces optional) | `notices-card`, `notices-wide` | Notice reply and appeal pages |
| 11 | A local MSME client's unit (with permission): a workshop or shop floor in Vellore / Ranipet | `msme-card`, `msme-wide`, `ind-*` | MSME, Subsidies, Project Reports |

## After the photos arrive
1. Put the originals in a folder and share it.
2. We export 480 / 860 / 1600 px WebP versions with the same file names, so no page code changes.
3. Remove the photo tone rule from `site.css` once all stock photos are replaced.
4. Upload the same office photos to both Google Business Profiles.
