# Watts Wrong

Public website for Watts Wrong, a small Bath business that buys broken electronics (audio gear, coffee machines and more), repairs them and resells them, and hires out PA speakers.

**Live:** https://samwilliams2502.github.io/watts-wrong/

- Plain HTML, CSS and a little vanilla JavaScript. No framework, no build step, no npm.
- Hosted on GitHub Pages from `main`.
- Mobile-first, accessible (skip link, landmarks, alt text), with structured data and link previews for search and social.
- Seller enquiries go through an embedded Tally form; no personal data is stored in this repo.

## Structure

```
index.html       Home page
sell.html        Sell us your gear (Tally form, what we buy, FAQ)
for-sale.html    For sale (eBay link, featured items, our promise)
hire.html        Equipment hire (QTX QX12PA PA speaker), rates and grading
hire-terms.html  Hire terms (deposit, delivery, cancellations)
returns.html     Returns policy and your statutory rights
privacy.html     Privacy notice (UK GDPR) for the Tally form
projects.html    Past repair projects with fault logs
about.html       About us
404.html         "Page not found" page (GitHub Pages uses it automatically)
css/style.css    The one stylesheet. Design tokens (colours, fonts, spacing) are at the top.
js/nav.js        Mobile menu toggle
js/items.js      Featured items on the For sale page. Edit the list at the top.
js/parallax.js   Sell page: pans the backdrop photo as you scroll
js/tally.js      Sell page: loads the Tally form embed
images/          Photos and icons
favicon.svg      Tab icon
sitemap.xml      Page list for search engines
robots.txt       Points search engines at the sitemap
serve.py         Local preview server (python serve.py)
```

The header and footer are copied into every page, between the `Shared header` and `Shared footer` comments. If you change one, change it on every page.

## Preview locally

Run the little preview server from this folder (needs Python installed):

```
python serve.py
```

Then open http://localhost:8000. To check the phone layout, open your browser's developer tools (F12) and turn on the device toolbar, set to about 375px wide.

Links between pages have no `.html` ending (e.g. `/hire`), the same as the live site on GitHub Pages. `serve.py` handles that locally. Double-clicking the HTML files or using plain `python -m http.server` won't follow those links.

## Adding a past project

Past projects live on `projects.html`. To add one, copy the `<figure class="bench bench--feature">` block, change the photo, title and fault log, and save the photo in `images/`. The newest project can also go on the homepage, in the "Past projects" section of `index.html`.

## Live site and deploying

The site is live on GitHub Pages at https://samwilliams2502.github.io/watts-wrong/, deployed from the `main` branch, root folder. Anything merged into `main` goes live within a minute or two. Make changes on a branch, open a pull request, check it, then merge.

### Custom domain

When you point your own domain at the site, also:

1. Replace `https://samwilliams2502.github.io/watts-wrong/` with your domain everywhere it appears: the canonical and link-preview tags at the top of every page, the structured data in `index.html`, `sitemap.xml` and `robots.txt`. (Search engines only read `robots.txt` at the root of a domain, so it starts working once you're on your own domain.)
2. Tick **Enforce HTTPS** in Settings > Pages once the certificate is ready.

### Analytics (GoatCounter)

The GoatCounter snippet is in every page's `<head>`, switched off. To turn it on: sign up at goatcounter.com, replace `[MYCODE]` with your code, and remove the `<!--` and `-->` around the `<script>` line on every page.

## Security

- **Content Security Policy.** Every page has a CSP `<meta>` tag near the top of `<head>`. It only lets the browser load scripts, styles, fonts and frames from our own files, Google Fonts, Tally and GoatCounter, and it blocks inline scripts except the one-line `no-js` switch (allowed by its hash). If you add a new outside service (say a YouTube embed), add its address to the policy on every page or the browser will block it. If you change the `no-js` line, its hash in the policy must change too.
- **No inline JavaScript.** Put scripts in `js/` and load them with `<script src>`.
- **The repo is public.** Anyone can read everything in it, including its history. Never commit personal addresses, phone numbers, passwords or API keys. The site currently contains none of these.
- The staff-only dashboard is a separate private project behind Cloudflare Access; the footer "Employee login" only links to its sign-in page.

## Placeholders to replace

Search the code for `[` to find them:

- `[INSTAGRAM-HANDLE]` and `[TIKTOK-HANDLE]` in the footer of every page, on the About page and on the For sale page
- `[EBAY-STORE]` in the eBay shop link (`for-sale.html`)
- `[MYCODE]` for GoatCounter (see above)
- `js/items.js` is empty, so the For sale page shows "Nothing listed right now". Add real items there when you list them
