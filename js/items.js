/* ==========================================================================
   FEATURED ITEMS FOR SALE
   --------------------------------------------------------------------------
   Edit this list to change what shows on the "For sale" page.
   You don't need to touch any HTML.

   Each item has:
     name         What it is, e.g. "Pioneer PLX-500 turntable"
     description  One or two lines: the original fault and the repair work
     grade        Condition grade: "A", "B" or "C" (optional)
     pat          true if it's mains powered and PAT tested (optional)
     price        Shown exactly as written, e.g. "£120"
     image        Path to a photo in the images/ folder (landscape, about 800x600)
     url          Link to the eBay listing

   To add an item: copy one { ... } block, paste it, and change the details.
   To remove one: delete its { ... } block (and the comma after it).
   To show nothing: make it  const ITEMS = [];
   ========================================================================== */

const ITEMS = [
  {
    name: "Example: active PA speaker",
    description: "No power. Failed PSU filter capacitors replaced, 4-hour soak test at volume. Light scuffs on the cabinet.",
    grade: "B",
    pat: true,
    price: "£[PRICE]",
    image: "images/item-1.svg",
    url: "https://www.ebay.co.uk/itm/[LISTING-ID]"
  },
  {
    name: "Example: bean-to-cup coffee machine",
    description: "Leaking from the brew unit. New seals, full descale and service.",
    grade: "A",
    pat: true,
    price: "£[PRICE]",
    image: "images/item-2.svg",
    url: "https://www.ebay.co.uk/itm/[LISTING-ID]"
  },
  {
    name: "Example: vintage turntable",
    description: "Platter not turning. New belt, motor cleaned, speed calibrated with a strobe disc. New stylus fitted.",
    grade: "B",
    pat: true,
    price: "£[PRICE]",
    image: "images/item-3.svg",
    url: "https://www.ebay.co.uk/itm/[LISTING-ID]"
  }
];

/* --------------------------------------------------------------------------
   You shouldn't need to edit below this line.
   -------------------------------------------------------------------------- */
(function () {
  var grid = document.getElementById("items-grid");
  var empty = document.getElementById("items-empty");
  if (!grid) return;

  if (!ITEMS.length) {
    grid.hidden = true;
    if (empty) empty.hidden = false;
    return;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  ITEMS.forEach(function (item) {
    var card = el("article", "listing");

    var img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.width = 800;
    img.height = 600;
    img.loading = "lazy";

    var body = el("div", "listing__body");

    if (item.grade || item.pat) {
      var meta = el("div", "listing__meta");
      if (item.grade) {
        var g = el("a", "tag tag--grade" + (/^A/.test(item.grade) ? " tag--grade-a" : ""), "Grade " + item.grade);
        g.href = "#grades";
        g.title = { A: "Grade A: fully working, minimal signs of use", B: "Grade B: fully working, light marks or scuffs", C: "Grade C: fully working, visible cosmetic wear" }[item.grade.charAt(0)] || "";
        meta.appendChild(g);
      }
      if (item.pat) meta.appendChild(el("span", "tag tag--pat", "PAT tested"));
      body.appendChild(meta);
    }

    body.appendChild(el("h3", "", item.name));
    body.appendChild(el("p", "", item.description));

    var foot = el("div", "listing__foot");
    foot.appendChild(el("span", "price", item.price));

    var link = el("a", "btn btn--primary", "View on eBay");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", "View " + item.name + " on eBay");
    foot.appendChild(link);

    body.appendChild(foot);
    card.append(img, body);
    grid.appendChild(card);
  });
})();
