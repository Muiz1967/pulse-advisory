# Pulse Advisory report programme: handover note (first written 5 November 2026, updated 2 December 2026)

Read this before any scheduled or new Pulse task. Copied into this repository on 15 December 2026 from the Project document claude/pulse-programme-handover.md.

## Status, 2 December 2026
- A November 2026 edition DID exist. Muiz's November LinkedIn post linked to /insights/midlands-supply-chain-pulse-november-2026, which returned 404 because the page was lost from the live site before 6 Nov 14:36 (deploys from 6 Nov onwards do not contain it). It was recovered from the Netlify deploy 6aec794142032ac7fbfc60c4 (31 files, 5 Nov) and re-added to the site on 2 December. Both the November and December pages were confirmed live (HTTP 200) on 2 December. Headline: "Factories are busier, but supplier lead times are lengthening", data as at 4 November 2026. Its figures were not re-verified on 2 December.
- Lesson: never rely on memory or a statement that an edition does not exist; check the LinkedIn and Google Business Profile history and the Netlify deploy file browser. A deploy dropped without the earlier files silently deletes pages.
- December 2026 edition is LIVE and promoted: page, listing card, sitemap and share image deployed; LinkedIn company post published with the five-slide carousel and pinned first comment (contact link); Muiz's personal repost published; Google Business Profile update published with a Learn more button and the share image. Both lnkd.in short links were tested and open the right pages.
- East Midlands article fixed and live on BOTH sites (2 December): Figure 1 uses the ONS 2024 edition (released 24 November 2026): East Midlands 16.8% below the UK average; London 28.2% above; South East 8.7% above; Northern Ireland 12.7% below; North East 13.5% below; Wales 13.5% below. Regions without a bulletin figure were removed; "third lowest" removed (2024 rank not confirmed). Sources cite the 2024 edition with a link and ONS caveats. The listing card reads "16.8% below the UK average in 2024. Four figures...", with "more than any other" and "Nine charts" removed. The subdomain holds the same article as index.html and east-midlands-supply-chain-2026.html and was confirmed updated. The rest of the article's figures (Chamber Q3, GDP per head, manufacturing share 14.8% vs 9.1%) were last checked 29 September 2026 and not re-verified.
- Still open: the Sudan/Kenya wording on the Resilience card (Muiz to confirm "two decades" and "Kenya"; pre-2023 work was through 3PL Solutions Co. Ltd (Beacon Consultancy), never Pulse Advisory); deleting one of two identical older GBP posts; next data checks: ONS PPI (November data) on 16 December 2026 and the final December PMI on the first working day of January.

## Earlier correction, 1 December 2026 (partly superseded)
- Muiz then believed no November edition was built; this was wrong, see status above.
- Latest live edition before December: midlands-supply-chain-pulse-october-2026 (Sept PPI 8.3% / 4.6%, Sept PMI 51.9).
- Deploy IDs: 8 Nov 11:28 = 6af05ce09661b306e73b5647; 30 Nov 22:48 = 6b0dfd50535681c6aed85c7d; December deploy = 6b1021234456df6f964a28e7 (42 files); later 2 December deploys restored the November page (12 files in insights) and updated the East Midlands article and listing card.

## Sites and deploys
- Main site: https://www.pulse-advisory.co.uk, Netlify project `amazing-phoenix-72fa01`. Articles sit in /insights/<slug> (files in an `insights` folder), the listing is `insights.html`, share images in the site root, `sitemap.xml` lists pages. The folder also holds `netlify.toml` and a `netlify` folder: leave them in place.
- Insights subdomain: https://insights.pulse-advisory.co.uk, project `pulse-advisory-insights`. Holds only the East Midlands article (`index.html`, `east-midlands-supply-chain-2026.html`, `og-east-midlands-2026-v3.jpg`). Canonical URLs always point at the www site. Any article change must be made in both projects.
- Netlify Drop replaces the whole site with whatever is dropped. Never deploy a partial folder. Always download the live deploy first (Deploys, click the top Published deploy, Download deploy), unzip, rename the folder, change files, then drop the full folder (not a zip made from inside `insights`). Check no stray files from another project end up in the folder before dropping. The user deploys; Claude prepares the files and guides one step at a time. The cloud session cannot reach the live site; use a web-fetch agent (cached copies can lag, so ask Muiz to hard-refresh with Cmd+Shift+R and screenshot).
- Template: main-site Pulse pages use the navy hero with logo, cream #FAF8F3, Cormorant Garamond and Inter, #0A1628 and #C9A84C, plus infographic panels. December 2026 is the newest reference file (reports/midlands-supply-chain-pulse/2026-12/page.html).

## November 2026 edition (live again)
- https://www.pulse-advisory.co.uk/insights/midlands-supply-chain-pulse-november-2026.
- Figures recorded in November: S&P Global UK Manufacturing PMI October 2026 final 52.8 (Sep 51.9), five-month high; ONS PPI September 2026 provisional input +8.3%, output +4.6% (later revised to 4.7%); East Midlands Chamber Q3 2026 (316 firms, all sectors, 38% manufacturers); Make UK Q3 Outlook: East Midlands confidence 6.4 out of 10, UK 6.6, UK output net balance +10 from +26.
- Left out on purpose: Bank of England 5 November date (unverified), Chamber "State of Economy Index" (conflicts with its own press release), IndexBox PMI figures (second-hand), any margin claim from PPI.

## Publishing workflow (per edition)
1. Verify from primary sources, claim table (Claim, Value, Period, Source, Status), final PMI not flash, newer releases checked.
2. Page (hybrid design), listing card (first in `.grid-3`), share image 1200 x 627, sitemap line.
3. Company page: portrait carousel (1080 x 1350, flattened image-only PDF, brand colours only), caption with report link and contact link, first comment with https://www.pulse-advisory.co.uk/contact, pinned (it posts under Muiz's personal name).
4. Personal repost: open the company post, Repost with your thoughts, set "Comment, react, and repost as" to Muiz's personal profile (not Pulse Advisory, not OpsFloor), paste first-person text.
5. Google Business Profile: Posts, Add post, Update. Description under 1,500 characters, no links in the body, image, then add the Learn more button with the report URL BEFORE clicking Post.
6. Publication-day check: reopen sources, compare each post to the live page, confirm live page figures match, test short links.

## Lessons and open items
- PDF carousels with transparency or gradients show pink on some phone viewers: flatten pages to JPEG images.
- Use only brand colours #0A1628 and #C9A84C.
- Check listing cards against their articles every edition.
- Google Business Profile has two identical older posts; user to delete one.
- Claude cannot open pmi.spglobal.com from the cloud session; the user confirms S&P figures by opening the release.
