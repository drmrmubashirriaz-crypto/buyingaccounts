# BuyingAccounts static site

Plain HTML / CSS / JS — upload this folder to any host (Netlify, Cloudflare Pages, S3, cPanel, etc.).

## Pages

- `index.html` — home + guide list + chat placeholder
- `best-sites-to-buy-instagram-accounts.html` — full Instagram guide (same content stack as the live Next page)

## Local preview

```bash
cd static-site
python3 -m http.server 8080 --bind 127.0.0.1
# open http://127.0.0.1:8080/best-sites-to-buy-instagram-accounts.html
```

## Future AI chat

1. Add your chat script.
2. Uncomment `BuyingAccounts.mountChat("#ba-chat")` in `js/main.js` (or call it from your script).

No build step required.
