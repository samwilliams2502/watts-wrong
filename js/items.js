/* ==========================================================================
   FEATURED ITEMS FOR SALE
   --------------------------------------------------------------------------
   Edit this list to change what shows on the "For sale" page.
   You don't need to touch any HTML.

   Each item needs:
     name         What it is, e.g. "Pioneer PLX-500 turntable"
     description  One or two lines: what was wrong, what we fixed, condition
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
    description: "Came in dead. New power supply capacitors, fully tested at volume. Light scuffs on the cabinet.",
    price: "£[PRICE]",
    image: "images/item-1.svg",
    url: "https://www.ebay.co.uk/itm/[LISTING-ID]"
  },
  {
    name: "Example: bean-to-cup coffee machine",
    description: "Was leaking. New seals, full descale and service. PAT tested.",
    price: "£[PRICE]",
    image: "images/item-2.svg",
    url: "https://www.ebay.co.uk/itm/[LISTING-ID]"
  },
  {
    name: "Example: vintage turntable",
    description: "Wouldn't spin. New belt, cleaned motor, speed set spot on. New stylus fitted.",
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

  ITEMS.forEach(function (item) {
    var card = document.createElement("article");
    card.className = "item-card";

    var img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.width = 800;
    img.height = 600;
    img.loading = "lazy";

    var body = document.createElement("div");
    body.className = "item-card__body";

    var title = document.createElement("h3");
    title.textContent = item.name;

    var desc = document.createElement("p");
    desc.textContent = item.description;

    var footer = document.createElement("div");
    footer.className = "item-card__footer";

    var price = document.createElement("span");
    price.className = "item-card__price";
    price.textContent = item.price;

    var link = document.createElement("a");
    link.className = "btn btn--primary";
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "View on eBay";
    link.setAttribute("aria-label", "View " + item.name + " on eBay");

    footer.append(price, link);
    body.append(title, desc, footer);
    card.append(img, body);
    grid.appendChild(card);
  });
})();
