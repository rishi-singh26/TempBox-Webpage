# TempBox - Web Page

Marketing site for [TempBox](https://tempbox.rishisingh.in), a temporary email app.

Plain HTML, CSS and JavaScript. There is no build step, and every page has its own stylesheet, and a script only where it needs one (home and 404).

| Page | Files |
|---|---|
| Home | `index.html`, `index.css`, `index.js` |
| Privacy Policy | `privacy-policy.html`, `privacy-policy.css` |
| Terms of Service | `terms-of-service.html`, `terms-of-service.css` |
| 404 | `404.html`, `404.css`, `404.js` |

Images live in `assets/`. `robots.txt` and `sitemap.xml` are at the root, and `CNAME` sets the custom domain.

## Notes

- Dark mode follows the system theme (`prefers-color-scheme`). The dark background is `#171717`.
- A strict Content-Security-Policy is set on every page: no inline scripts or styles, and no external requests.
- Local files use relative paths, so the pages can be opened straight from disk. A missing URL nested more than one level deep (for example `/a/b/c`) will show the 404 page without its styles.

## Preview locally

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
