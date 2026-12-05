# Gulf Allergen Calendar

A quick reference for allergy practitioners in Saudi Arabia and the Gulf. It shows **when** pollen and mould spores are in the air and **how often** patients in each area are sensitized to them. Every value comes from a published study.

## Features

- Opens on all of Saudi Arabia. Zone and country views group records by plant, so each plant appears once with a combined monthly strip; tap it to see each city and study.
- A map of Saudi Arabia and the Gulf states drawn from real province outlines, with each zone coloured where it lies. Choose a city, or a zone of places with a similar environment.
- Arabic and local plant names, each local name tied to the published source that prints it (`#/names`).
- **Allergen search** by scientific, Arabic or local name, opening an allergen page: zones × months, sensitization (including values mentioned inside other results), cross-reactivity notes with sources, and all names.
- **Month slider** with play button: the map colours zones by how many pollen types are high in the chosen month (or by one allergen's level on its page).
- **Report / suggest** links on every record open GitHub issue forms (`.github/ISSUE_TEMPLATE`).
- **High in [month]**: the allergens that a study reports at a high or peak level in the month you choose.
- **Seasons**: a 12-month strip for each study's data. Tap a row to see its units, sampling years, method, source and cautions.
- **Sensitization**: skin-prick and IgE positivity by study. Each result shows its own denominator.
- **Sources**: all studies, with DOI or PubMed links, which places each covers, and any cautions.
- Works on phones and desktops. It is a static site with no build step, no external libraries and no tracking.

## Run locally

```
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish with GitHub Pages

1. Go to Settings → Pages.
2. Under Source, choose **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`.

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Page shell |
| `css/style.css` | Styles (mobile first) |
| `js/app.js` | Map, routing and rendering |
| `data/data.js` | Evidence data: zones, places, studies, seasons, sensitization |
| `data/names.js` | Arabic names and local synonyms with their sources |
| `data/cross.js` | Cross-reactivity notes and their papers |
| `data/geo.js` | Country and province outlines (Natural Earth 1:10m, public domain), simplified |

## Updating the data

`data/data.js` is built from the evidence sheet **"Saudi & Gulf Pollen and Allergen Evidence"**. It matches revision 17 of the sheet.

- Each season row has 12 month values (Jan–Dec). Use `null` for "not reported", which is not the same as zero.
- A value can be a number, an abundance class (`"+"` to `"++++"`), or a word: `peak`, `high`, `present`, `low`, `spring`, `winter`.
- Each row's colour scale is relative to that row only.

*This tool summarizes published research. It does not replace local testing or clinical judgement.*
