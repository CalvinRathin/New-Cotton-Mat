// ====== EDIT THESE ======
const CONTACT = {
  phone: "917871358292",        // country code + number, digits only (e.g. 919876543210)
  displayPhone: "+91 78713 58292"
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

const rs = n => "\u20B9\u00A0" + n.toLocaleString("en-IN");
const waLink = text => `https://wa.me/${CONTACT.phone}?text=${encodeURIComponent(text)}`;
const $ = id => document.getElementById(id);
const byId = id => PRODUCTS.find(p => p.id === id);

// ---------- Cart state (saved in the browser so it survives a refresh) ----------
let cart = {};
try { cart = JSON.parse(localStorage.getItem("ncm-cart") || "{}"); } catch (e) { cart = {}; }
Object.keys(cart).forEach(id => { if (!byId(id) || !(cart[id] > 0)) delete cart[id]; });
const save = () => { try { localStorage.setItem("ncm-cart", JSON.stringify(cart)); } catch (e) {} };

const MAX_QTY = 9999;
function setQty(id, q) {
  q = Math.max(0, Math.min(MAX_QTY, Math.floor(q) || 0));
  if (q === 0) delete cart[id]; else cart[id] = q;
  save();
  updateCard(id);
  renderCart();
}
const totals = () => Object.entries(cart).reduce((t, [id, q]) => {
  t.pieces += q; t.amount += q * byId(id).price; return t;
}, { pieces: 0, amount: 0 });

// ---------- Catalogue ----------
const types = ["All", ...new Set(PRODUCTS.map(p => p.type))];
let active = "All";
const filtersEl = $("filters"), gridEl = $("grid");

function renderFilters() {
  filtersEl.innerHTML = types.map(t =>
    `<button class="chip ${t === active ? "on" : ""}" data-t="${t}">${t === "Mats" ? "Mats (small)" : t === "Large" ? "Kitchen & carpet" : t}</button>`
  ).join("");
  filtersEl.querySelectorAll(".chip").forEach(b => b.onclick = () => { active = b.dataset.t; renderFilters(); renderGrid(); });
}

function controlsHTML(id) {
  const q = cart[id] || 0;
  if (!q) return `<button class="btn" data-act="add" data-id="${id}" type="button">Add to cart</button>`;
  return `<div class="stepper" role="group" aria-label="Quantity">
      <button type="button" data-act="dec" data-id="${id}" aria-label="Remove one">&minus;</button>
      <input type="number" min="0" max="${MAX_QTY}" value="${q}" data-act="set" data-id="${id}" aria-label="Quantity">
      <button type="button" data-act="inc" data-id="${id}" aria-label="Add one">+</button>
    </div>`;
}
function updateCard(id) {
  const el = gridEl.querySelector(`[data-ctl="${id}"]`);
  if (el) el.innerHTML = controlsHTML(id);
}

function renderGrid() {
  const list = PRODUCTS.filter(p => active === "All" || p.type === active);
  gridEl.innerHTML = list.map(p => {
    const off = Math.round((1 - p.price / p.mrp) * 100);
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
        <div class="ctl" data-ctl="${p.id}">${controlsHTML(p.id)}</div>
      </div>
    </article>`;
  }).join("");
  gridEl.querySelectorAll(".photo img").forEach(img =>
    img.addEventListener("error", () => { img.remove(); img.parentElement.classList.add("noimg"); }));
}

// One click handler for every +/-/add button (catalogue and cart drawer)
function onAction(e) {
  const t = e.target.closest("[data-act]");
  if (!t || t.tagName === "INPUT") return;
  const id = t.dataset.id, q = cart[id] || 0;
  if (t.dataset.act === "add") setQty(id, 1);
  if (t.dataset.act === "inc") setQty(id, q + 1);
  if (t.dataset.act === "dec") setQty(id, q - 1);
  if (t.dataset.act === "del") setQty(id, 0);
}
function onTyped(e) {
  const t = e.target;
  if (t.dataset && t.dataset.act === "set") setQty(t.dataset.id, parseInt(t.value, 10));
}
gridEl.addEventListener("click", onAction);
gridEl.addEventListener("change", onTyped);
$("cart-items").addEventListener("click", onAction);
$("cart-items").addEventListener("change", onTyped);

// ---------- Cart drawer ----------
function renderCart() {
  const { pieces, amount } = totals();
  const kinds = Object.keys(cart).length;
  $("nav-count").textContent = pieces;
  $("bar-items").textContent = `${pieces} piece${pieces === 1 ? "" : "s"} \u00b7 ${kinds} item${kinds === 1 ? "" : "s"}`;
  $("bar-total").textContent = rs(amount);
  $("cart-bar").hidden = pieces === 0 || drawerOpen;
  $("sum-items").textContent = `${pieces} piece${pieces === 1 ? "" : "s"}`;
  $("sum-total").textContent = rs(amount);

  $("cart-items").innerHTML = kinds ? Object.entries(cart).map(([id, q]) => {
    const p = byId(id);
    return `<div class="line">
      <img src="${p.img}" alt="">
      <div class="line-info">
        <strong>${p.name}</strong>
        <span class="size">${p.size} &bull; ${rs(p.price)} each</span>
        <div class="stepper small" role="group">
          <button type="button" data-act="dec" data-id="${id}" aria-label="Remove one">&minus;</button>
          <input type="number" min="0" max="${MAX_QTY}" value="${q}" data-act="set" data-id="${id}" aria-label="Quantity">
          <button type="button" data-act="inc" data-id="${id}" aria-label="Add one">+</button>
        </div>
      </div>
      <div class="line-end">
        <strong>${rs(q * p.price)}</strong>
        <button class="link-btn" type="button" data-act="del" data-id="${id}">Remove</button>
      </div>
    </div>`;
  }).join("") : `<p class="empty">Your cart is empty. Add some mats from the catalogue.</p>`;
  $("checkout").querySelector("button[type=submit]").disabled = pieces === 0;
}

let drawerOpen = false;
function openDrawer(open) {
  drawerOpen = open;
  $("drawer").classList.toggle("open", open);
  $("drawer").setAttribute("aria-hidden", String(!open));
  $("backdrop").hidden = !open;
  document.body.classList.toggle("lock", open);
  renderCart();
}
document.querySelectorAll(".cart-open").forEach(b => b.onclick = () => openDrawer(true));
$("cart-close").onclick = () => openDrawer(false);
$("backdrop").onclick = () => openDrawer(false);
document.addEventListener("keydown", e => { if (e.key === "Escape" && drawerOpen) openDrawer(false); });
$("clear-cart").onclick = () => {
  Object.keys(cart).forEach(id => delete cart[id]);
  save(); renderGrid(); renderCart();
};

// ---------- Send the order ----------
$("checkout").addEventListener("submit", e => {
  e.preventDefault();
  const { pieces, amount } = totals();
  if (!pieces) return;
  const f = new FormData(e.target);
  const lines = Object.entries(cart).map(([id, q], i) => {
    const p = byId(id);
    return `${i + 1}. ${p.name} (${p.size}) x ${q} @ ${rs(p.price)} = ${rs(q * p.price)}`;
  });
  const text = [
    "Hello New Cotton Mat, I'd like to order these mats:", "",
    ...lines, "",
    `Total: ${rs(amount)} (${pieces} pieces)`, "",
    `Name: ${f.get("name")}`,
    `Phone: ${f.get("phone")}`,
    f.get("msg") ? `Area / notes: ${f.get("msg")}` : ""
  ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
  window.open(waLink(text), "_blank");
});

// ---------- Price table, contact, footer ----------
$("price-body").innerHTML = PRODUCTS.map((p, i) =>
  `<tr><td>${i + 1}</td><td><strong>${p.name}</strong></td><td>${p.size}</td>
   <td class="num"><s>${rs(p.mrp)}</s></td><td class="num"><strong>${rs(p.price)}</strong></td></tr>`
).join("");
$("call-link").href = "tel:+" + CONTACT.phone;
$("call-link").textContent = CONTACT.displayPhone;
$("wa-link").href = waLink("Hello, I'd like to know more about New Cotton Mat.");
$("year").textContent = new Date().getFullYear();

renderFilters();
renderGrid();
renderCart();
