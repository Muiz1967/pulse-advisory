# Pulse Advisory

Private repository for the Pulse Advisory report programme: issued reports, source checks, post packs and website files. Pulse Advisory is a supply chain and procurement consultancy in Nottingham, UK. Founder: Muiz Abbas Elsheikh.

## Structure

```
reports/
  midlands-supply-chain-pulse/     monthly, one folder per edition (YYYY-MM)
  east-midlands-manufacturing-report/   quarterly flagship (gated)
  what-we-found/                   quarterly, anonymised diagnostic patterns
  maturity-benchmark/              annual
  cost-pressure-watch/             twice yearly
site/            www.pulse-advisory.co.uk (Netlify project amazing-phoenix-72fa01)
site-insights/   insights.pulse-advisory.co.uk (Netlify project pulse-advisory-insights)
posts/           LinkedIn, personal repost and Google Business Profile packs
data-checks/     publication-day source checks and claim tables
docs/            handover notes and process
```

## Edition register

| Edition | Live URL | Data as at | Issued | Copy in this repo |
|---|---|---|---|---|
| Midlands Supply Chain Pulse, October 2026 | /insights/midlands-supply-chain-pulse-october-2026 | Sept PMI final 51.9; ONS PPI Sept (input 8.3%, output 4.6%) | Late Oct 2026 | No. Add from the Netlify deploy download |
| Midlands Supply Chain Pulse, November 2026 | /insights/midlands-supply-chain-pulse-november-2026 | Oct PMI final 52.8; ONS PPI Sept provisional; Chamber Q3; Make UK Q3 | Nov 2026 (restored 2 Dec 2026) | No. Restorable from Netlify deploy 6aec794142032ac7fbfc60c4 |
| Midlands Supply Chain Pulse, December 2026 | /insights/midlands-supply-chain-pulse-december-2026 | Nov PMI final 53.0; ONS PPI Oct (10.8% / 5.1%); ONS regional productivity 2024 | 1 to 2 Dec 2026 | Yes: reports/midlands-supply-chain-pulse/2026-12 (page with logo data omitted, see note) |
| East Midlands supply chain article (standing insights article) | /insights/east-midlands-supply-chain-2026 | ONS 2024 regional productivity (16.8% below UK) | Sept 2026, corrected 2 Dec 2026 | No. Live copy only |
| East Midlands Manufacturing Report (quarterly flagship) | Not issued | n/a | Q4 2026 edition planned for early January 2027, pending Chamber Q4 and Make UK Q4 | n/a |

Base URL: https://www.pulse-advisory.co.uk

## Notes
- `reports/midlands-supply-chain-pulse/2026-12/page.html` has the two embedded logo images replaced by the token `LOGO_DATA_URI_OMITTED`. The live page and the Netlify deploy hold the full file. Replace the file with the full copy from the deploy download.
- Netlify Drop replaces the whole site. Never deploy a partial folder. Download the live deploy first, change files, then drop the full folder.
- Every statistic needs a primary-source check and a claim table before publication. See `data-checks/` and `docs/programme-handover.md`.
- Pre-2023 consultancy work was through 3PL Solutions Co. Ltd (Beacon Consultancy) in Sudan. Pulse Advisory never operated in Sudan. Never present earlier results as Pulse Advisory client results.
