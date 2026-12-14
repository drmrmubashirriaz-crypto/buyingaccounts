# BuyingAccounts static directory

Upload-ready HTML/CSS/JS review directory.

## Files

```
index.html
buy-instagram-accounts.html
buy-linkedin-accounts.html
best-sites-to-buy-instagram-accounts.html  → redirect
css/site.css
js/site.js
partials/header.html   ← edit menu here
partials/footer.html   ← edit footer here
tools/sync-chrome.py   ← stamp partials into all pages
```

## Edit menu / footer once

1. Change `partials/header.html` or `partials/footer.html`
2. Run: `python3 tools/sync-chrome.py`
3. All pages update between `SITE_HEADER_*` / `SITE_FOOTER_*` markers

## How to open

1. Unzip
2. Open `index.html`, or run `python3 -m http.server 8080` in this folder

Keep relative paths. Do not move HTML out of this folder.

## Keyword URLs

- `buy-instagram-accounts.html`
- `buy-linkedin-accounts.html`
