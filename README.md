# TempBox - Web Page

Marketing site for [TempBox](https://tempbox.rishisingh.in), a temporary email app.

Plain HTML, CSS and JavaScript. There is no build step. Every page loads the shared `base.css` followed by its own stylesheet, and a script only where it needs one (home and 404).

| Page | Stylesheet (after `base.css`) | Script |
|---|---|---|
| `index.html` | `home.css` | `home.js` |
| `privacy-policy.html` | `legal.css` | |
| `terms-of-service.html` | `legal.css` | |
| `404.html` | `404.css` | `404.js` |

```
.
├── *.html, CNAME, robots.txt, sitemap.xml
└── assets/
    ├── css/       base.css and one stylesheet per page type
    ├── js/
    └── images/    icons/, badges/, screenshots/, og-poster.png
```

## Notes

- Dark mode follows the system theme (`prefers-color-scheme`). The dark background is `#171717`.
- A strict Content-Security-Policy is set on every page: no inline scripts or styles, and no external requests.
- Pages use relative paths, so they can be opened straight from disk. The exception is `404.html`: it is served for missing URLs at any depth, so its paths start at the site root and it needs a server to preview.
- The social preview image is loaded through jsDelivr from `assets/images/og-poster.png`, so moving it means updating the meta tags on every page.

## Preview locally

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
