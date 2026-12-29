// ====== EDIT THESE ======
const CONTACT = {
  phone: "917871358292",        // country code + number, digits only (e.g. 919876543210)
  displayPhone: "+91 917871358292"
};
// ========================

const PRODUCTS = [
  { id: "small",      name: "Small",       size: "16 x 22 in", type: "Mats",     mrp: 35,  price: 25,  img: "images/small.jpg" },
  { id: "ribbon",     name: "Ribbon",      size: "16 x 27 in", type: "Mats",     mrp: 55,  price: 40,  img: "images/ribbon.jpg" },
  { id: "darkmat",    name: "DarkMat",     size: "14 x 24 in", type: "Mats",     mrp: 65,  price: 50,  img: "images/darkmat.jpg" },
  { id: "rope",       name: "Rope",        size: "16 x 27 in", type: "Mats",     mrp: 70,  price: 55,  img: "images/rope.jpg" },
  { id: "soft",       name: "Soft",        size: "16 x 27 in", type: "Mats",     mrp: 85,  price: 65,  img: "images/soft.jpg" },
  { id: "whitelines", name: "WhiteLines",  size: "18 x 30 in", type: "Mats",     mrp: 90,  price: 70,  img: "images/whitelines.jpg" },
  { id: "kitchen",    name: "Kitchen Mat", size: "2 x 4 ft",   type: "Large",    mrp: 150, price: 120, img: "images/kitchen.jpg" },
  { id: "carpet",     name: "Carpet",      size: "4 x 6 ft",   type: "Large",    mrp: 450, price: 350, img: "images/carpet.jpg" }
];

const rs = n => "Rs " + n.toLocaleString("en-IN");
const waLink = text => `https://wa.me/${CONTACT.phone}?text=${encodeURIComponent(text)}`;

// Filters
const types = ["All", ...new Set(PRODUCTS.map(p => p.type))];
let active = "All";
const filtersEl = document.getElementById("filters");
const gridEl = document.getElementById("grid");

function renderFilters() {
  filtersEl.innerHTML = types.map(t =>
    `<button class="chip ${t === active ? "on" : ""}" data-t="${t}">${t === "Mats" ? "Mats (small)" : t === "Large" ? "Kitchen & carpet" : t}</button>`
  ).join("");
  filtersEl.querySelectorAll(".chip").forEach(b => b.onclick = () => { active = b.dataset.t; renderFilters(); renderGrid(); });
}

function renderGrid() {
  const list = PRODUCTS.filter(p => active === "All" || p.type === active);
  gridEl.innerHTML = list.map(p => {
    const off = Math.round((1 - p.price / p.mrp) * 100);
    const msg = `Hi, I'm interested in the ${p.name} (${p.size}) at ${rs(p.price)}. Please share wholesale details.`;
    return `
    <article class="card">
      <div class="photo">
        <img src="${p.img}" alt="${p.name} cotton mat ${p.size}" loading="lazy">
        <span class="tag">${off}% off</span>
      </div>
      <div class="body">
        <h3>${p.name}</h3>
        <div class="size">${p.size} &bull; Machine washable</div>
        <div class="price"><span class="now">${rs(p.price)}</span><span class="was">${rs(p.mrp)}</span></div>
        <a class="btn" href="${waLink(msg)}" target="_blank" rel="noopener">Enquire on WhatsApp</a>
      </div>
    </article>`;
  }).join("");
  // fall back to a colourful placeholder if a photo is missing
  gridEl.querySelectorAll(".photo img").forEach(img =>
    img.addEventListener("error", () => { img.remove(); img.parentElement.classList.add("noimg"); }));
}

// Price table
document.getElementById("price-body").innerHTML = PRODUCTS.map((p, i) =>
  `<tr><td>${i + 1}</td><td><strong>${p.name}</strong></td><td>${p.size}</td>
   <td class="num"><s>${rs(p.mrp)}</s></td><td class="num"><strong>${rs(p.price)}</strong></td></tr>`
).join("");

// Enquiry form
const sel = document.getElementById("product-select");
sel.innerHTML = PRODUCTS.map(p => `<option>${p.name} (${p.size}) - ${rs(p.price)}</option>`).join("");
document.getElementById("enquiry").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `Hello New Cotton Mat,\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nProduct: ${f.get("product")}\nQuantity: ${f.get("qty") || "-"}\n${f.get("msg") || ""}`;
  window.open(waLink(text), "_blank");
});

// Contact links + footer
document.getElementById("call-link").href = "tel:+" + CONTACT.phone;
document.getElementById("call-link").textContent = CONTACT.displayPhone;
document.getElementById("wa-link").href = waLink("Hello, I'd like to know more about New Cotton Mat.");
document.getElementById("year").textContent = new Date().getFullYear();

renderFilters();
renderGrid();
