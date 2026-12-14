# BuyingAccounts static directory

Upload-ready HTML/CSS/JS directory with **extensionless URLs**.

## Live URLs

- `/` — home
- `/buy-instagram-accounts/`
- `/buy-linkedin-accounts/`

Old `*.html` paths redirect to the clean URLs (via stubs + `.htaccess` on Apache).

## Upload

Unzip into your web root (`public_html` / `www`). Keep this layout:

```
index.html
.htaccess
buy-instagram-accounts/index.html
buy-linkedin-accounts/index.html
css/site.css
js/site.js
```

## Edit menu / footer

1. Change `partials/header.html` or `partials/footer.html`
2. Run: `python3 tools/sync-chrome.py`
