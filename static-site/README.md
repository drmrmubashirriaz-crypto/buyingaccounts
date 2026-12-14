# BuyingAccounts Guides (static)

Fresh guide-based static site — HTML / CSS / JS, no build.

## Structure

```
index.html                          → guide library home
guides/best-sites-to-buy-instagram-accounts.html
css/site.css
js/site.js                          → TOC spy + future BuyingAccounts.mountChat()
```

## Preview

```bash
cd static-site
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/` then the Instagram guide.

## Upload

Zip and upload the whole `static-site/` folder to any static host.

## Future chat

Call `BuyingAccounts.mountChat('#ba-chat')` after dropping in your chat script.
