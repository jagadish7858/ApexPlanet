const STORE_KEY = "apexstore_cart_v1";

function svgThumb(label, bg1, bg2) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='240'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${bg1}'/><stop offset='100%' stop-color='${bg2}'/></linearGradient></defs><rect width='400' height='240' fill='url(#g)'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#ffffff' font-family='sans-serif' font-size='22' font-weight='bold'>${label}</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const CATALOG = [
  { id: 1, name: "ApexBook Pro Stand", category: "Accessories", price: 1999, img: svgThumb("Laptop Stand", "#0f4c5c", "#1b7f79") },
  { id: 2, name: "Tactile Mechanical Keyboard", category: "Electronics", price: 4899, img: svgThumb("Mechanical Keyboard", "#1e3a8a", "#2563eb") },
  { id: 3, name: "ANC Wireless Headphones", category: "Audio", price: 7999, img: svgThumb("ANC Headphones", "#312e81", "#4f46e5") },
  { id: 4, name: "4K USB-C Hub (8-in-1)", category: "Accessories", price: 2499, img: svgThumb("USB-C Hub", "#065f46", "#10b981") },
  { id: 5, name: "Ergonomic Wireless Mouse", category: "Electronics", price: 1899, img: svgThumb("Wireless Mouse", "#7c2d12", "#ea580c") },
  { id: 6, name: "Studio USB Microphone", category: "Audio", price: 5499, img: svgThumb("Studio Mic", "#581c87", "#9333ea") }
];

let cart = JSON.parse(localStorage.getItem(STORE_KEY)) || [];

const catalogEl = document.getElementById("catalog");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const cartCountEl = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");

function saveCart() {
  localStorage.setItem(STORE_KEY, JSON.stringify(cart));
}

function renderCatalog() {
  const q = searchInput.value.trim().toLowerCase();
  const cat = categorySelect.value;
  const items = CATALOG.filter((p) => (cat === "all" || p.category === cat) && p.name.toLowerCase().includes(q));

  catalogEl.innerHTML = items.map((p) => `
    <article class="item-card">
      <img class="item-img" src="${p.img}" alt="${p.name}" loading="lazy" width="400" height="240" />
      <div class="item-body">
        <div>
          <span class="item-cat">${p.category}</span>
          <h2 class="item-title">${p.name}</h2>
        </div>
        <div class="item-footer">
          <span class="item-price">₹${p.price.toLocaleString("en-IN")}</span>
          <button class="add-btn" data-id="${p.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");

  catalogEl.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.id)));
  });
}

function addToCart(id) {
  const existing = cart.find((c) => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ id, qty: 1 });
  saveCart();
  renderCart();
}

function updateQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalCount = cart.reduce((sum, c) => sum + c.qty, 0);
  cartCountEl.textContent = totalCount;

  if (!cart.length) {
    cartItemsEl.innerHTML = "<p style='color:#64748b'>Your cart is empty.</p>";
    cartTotalEl.textContent = "₹0";
    return;
  }

  let total = 0;
  cartItemsEl.innerHTML = cart.map((c) => {
    const prod = CATALOG.find((p) => p.id === c.id);
    total += prod.price * c.qty;
    return `
      <div class="cart-row">
        <div>
          <strong>${prod.name}</strong><br />
          <small>₹${prod.price.toLocaleString("en-IN")} each</small>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-id="${c.id}" data-d="-1">-</button>
          <span>${c.qty}</span>
          <button class="qty-btn" data-id="${c.id}" data-d="1">+</button>
        </div>
      </div>
    `;
  }).join("");

  cartTotalEl.textContent = "₹" + total.toLocaleString("en-IN");
  cartItemsEl.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => updateQty(Number(btn.dataset.id), Number(btn.dataset.d)));
  });
}

// Debounced search for performance
let searchTimer;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(renderCatalog, 150);
});
categorySelect.addEventListener("change", renderCatalog);

document.getElementById("openCartBtn").addEventListener("click", () => cartDrawer.classList.add("open"));
document.getElementById("closeCartBtn").addEventListener("click", () => cartDrawer.classList.remove("open"));
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return alert("Your cart is empty!");
  alert("Order placed successfully! Thank you for shopping at ApexStore.");
  cart = [];
  saveCart();
  renderCart();
  cartDrawer.classList.remove("open");
});

renderCatalog();
renderCart();
