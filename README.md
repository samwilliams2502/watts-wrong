# Watts Wrong

Static website for Watts Wrong: we buy broken audio gear and coffee machines, repair them, and resell them. Hosted on GitHub Pages. Plain HTML and CSS with a tiny bit of vanilla JavaScript for the mobile menu. No frameworks, no build step, no npm.

## Structure

```
index.html      Home page
serve.py        Local preview server (python serve.py)
sell.html       Sell us your gear (form, what we buy, FAQ)
for-sale.html   For sale (eBay link, featured items, our promise)
hire.html       Equipment hire (QTX QX12PA PA speaker), rates, how it works, hire terms
about.html      About us (bios, why we do this, safety, contact)
css/style.css   The one stylesheet. Design tokens (colours, fonts, spacing) are at the top.
js/nav.js       Mobile menu toggle
404.html        "Page not found" page (GitHub Pages uses it automatically)
favicon.svg     Tab icon
privacy.html    Privacy notice (UK GDPR) for the Tally form, linked from every footer
sitemap.xml     Page list for search engines
robots.txt      Points search engines at the sitemap
js/items.js     Featured items on the For sale page. Edit the list at the top to add or remove items.
images/         Images. The before/after SVGs are placeholders to swap for real photos.
```

The header and footer are copied into every page, between the `Shared header` and `Shared footer` comments. If you change one, change it on every page.

## Preview locally

Run the little preview server from this folder (needs Python installed):

```
python serve.py
```

Then open http://localhost:8000. To check the phone layout, open your browser's developer tools (F12) and turn on the device toolbar, set to about 375px wide.

Links between pages have no `.html` ending (e.g. `/hire`), the same as the live site on GitHub Pages. `serve.py` handles that locally. Double-clicking the HTML files or using plain `python -m http.server` won't follow those links.

## Swapping in real before/after photos

Put your photos in `images/` (square photos work best, around 800x800 JPG), then in `index.html` change each `src="images/before-1.svg"` to your file name and update the `alt` text to describe the photo.

## Live site and deploying

The site is live on GitHub Pages at https://samwilliams2502.github.io/watts-wrong/, deployed from the `main` branch, root folder. Anything pushed to `main` goes live within a minute or two:

```
git add .
git commit -m "Describe the change"
git push
```

### Custom domain

When you point your own domain at the site, also:

1. Replace `https://samwilliams2502.github.io/watts-wrong/` with your domain everywhere it appears: the canonical and link-preview tags at the top of every page, the structured data in `index.html`, `sitemap.xml` and `robots.txt`. (Search engines only read `robots.txt` at the root of a domain, so it starts working once you're on your own domain.)
2. Tick **Enforce HTTPS** in Settings > Pages once the certificate is ready.

### Analytics (GoatCounter)

The GoatCounter snippet is in every page's `<head>`, switched off. To turn it on: sign up at goatcounter.com, replace `[MYCODE]` with your code, and remove the `<!--` and `-->` around the `<script>` line on every page.

## The repo is public

Anyone can read everything in this repo, including its history. Never commit personal addresses, phone numbers, passwords or API keys. The site currently contains none of these.

## Placeholders to replace

Search the code for `[` to find them all:

- `[EMAIL]` in the footer of every page and on the About page
- `[INSTAGRAM-HANDLE]` and `[TIKTOK-HANDLE]` in the footer of every page, on the About page and in the For sale "nothing listed" message
- `[30]`-day returns on the home page and For sale page
- `[MYCODE]` for GoatCounter (see above)
- Before/after images in `images/`
- Sell page: the Tally form (ID GelY6Q) is embedded. To use a different form, change the ID in `sell.html` (iframe and fallback link)
- Sell page: `[48 hours]` reply time
- Sell page: the FAQ answers are sensible starting points, edit to suit
- For sale page: `[EBAY-STORE]` in the eBay shop link (`for-sale.html`)
- For sale page: the three example items in `js/items.js` (names, prices, photos, `[LISTING-ID]` links). Make the list `[]` to show the "Nothing listed right now" message
- About page: bio photos `images/sam-w.svg` and `images/sam-h.svg`, and check the bios read right
- Privacy notice (`privacy.html`): `[DATE]` and `[12 months]` retention period. Also add a link to the privacy notice inside your Tally form
- Homepage "Featured refurbished gear": the three sample listings and prices are made up. Replace or remove before launch
- Hire page (`hire.html`): rates `£[PRICE]` (day and weekend) and `£[DEPOSIT]`; deposit refund time `[X]` days; `[CANCELLATION POLICY]`; and a real photo of the speaker (currently `images/item-1.svg`)
- Hire: `[STAND INCLUDED? ...]` on the homepage hire section and Hire page
- Sell flow: `[PAYMENT METHOD]`, `[WHEN]` and `[OPTION]` (what happens if the fault is worse than described) on the homepage and Sell page
