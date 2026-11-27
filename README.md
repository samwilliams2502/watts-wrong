# Watts Wrong

Static website for Watts Wrong: we buy broken audio gear and coffee machines, repair them, and resell them. Hosted on GitHub Pages. Plain HTML and CSS with a tiny bit of vanilla JavaScript for the mobile menu. No frameworks, no build step, no npm.

## Structure

```
index.html      Home page
sell.html       Sell us your gear (form, what we buy, FAQ)
for-sale.html   For sale (eBay link, featured items, our promise)
about.html      About us (bios, why we do this, safety, contact)
css/style.css   The one stylesheet. Design tokens (colours, fonts, spacing) are at the top.
js/nav.js       Mobile menu toggle
js/items.js     Featured items on the For sale page. Edit the list at the top to add or remove items.
images/         Images. The before/after SVGs are placeholders to swap for real photos.
```

The header and footer are copied into every page, between the `Shared header` and `Shared footer` comments. If you change one, change it on every page.

## Preview locally

Easiest: double-click `index.html` to open it in your browser.

For something closer to the live site, run a tiny local server from this folder (needs Python installed):

```
python -m http.server 8000
```

Then open http://localhost:8000. To check the phone layout, open your browser's developer tools (F12) and turn on the device toolbar, set to about 375px wide.

## Swapping in real before/after photos

Put your photos in `images/` (square photos work best, around 800x800 JPG), then in `index.html` change each `src="images/before-1.svg"` to your file name and update the `alt` text to describe the photo.

## Placeholders to replace

Search the code for `[` to find them all. So far:

- `[EMAIL]` in the footer of every page
- `[INSTAGRAM-HANDLE]` and `[TIKTOK-HANDLE]` in the footer of every page
- `[30]`-day returns on the home page
- Before/after images in `images/`
- Sell page: the Tally form (ID GelY6Q) is embedded. To use a different form, change the ID in `sell.html` (iframe and fallback link)
- Sell page: `[48 hours]` reply time and `[Bath / your area]` collection area
- Sell page: the FAQ answers are sensible starting points, edit to suit
- For sale page: `[EBAY-STORE]` in the eBay shop link (`for-sale.html`)
- For sale page: the three example items in `js/items.js` (names, prices, photos, `[LISTING-ID]` links). Make the list `[]` to show the "Nothing listed right now" message
- About page: bio photos `images/sam-w.svg` and `images/sam-h.svg`, and check the bios read right
