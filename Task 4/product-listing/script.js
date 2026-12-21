const products = [
  { name: "Mechanical Keyboard", category: "Electronics", price: 4500, rating: 4.7 },
  { name: "Wireless Gaming Mouse", category: "Electronics", price: 2200, rating: 4.5 },
  { name: "Noise-Cancelling Headphones", category: "Audio", price: 8900, rating: 4.8 },
  { name: "USB-C Multiport Hub", category: "Accessories", price: 1800, rating: 4.3 },
  { name: "27-inch IPS Monitor", category: "Electronics", price: 14500, rating: 4.9 },
  { name: "Bluetooth Portable Speaker", category: "Audio", price: 3200, rating: 4.4 },
  { name: "Laptop Cooling Stand", category: "Accessories", price: 1400, rating: 4.2 },
  { name: "Studio Condenser Mic", category: "Audio", price: 6400, rating: 4.6 }
];

const categoryFilter = document.getElementById("categoryFilter");
const priceRange = document.getElementById("priceRange");
const priceVal = document.getElementById("priceVal");
const sortBy = document.getElementById("sortBy");
const productGrid = document.getElementById("productGrid");

function renderProducts() {
  const cat = categoryFilter.value;
  const maxPrice = Number(priceRange.value);
  priceVal.textContent = maxPrice;

  let list = products.filter((p) => (cat === "all" || p.category === cat) && p.price <= maxPrice);

  if (sortBy.value === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sortBy.value === "price-desc") list.sort((a, b) => b.price - a.price);
  if (sortBy.value === "rating-desc") list.sort((a, b) => b.rating - a.rating);

  productGrid.innerHTML = list.length
    ? list.map((p) => `
        <article class="card">
          <div>
            <div class="cat">${p.category}</div>
            <h3>${p.name}</h3>
          </div>
          <div class="meta">
            <span class="price">₹${p.price.toLocaleString("en-IN")}</span>
            <span class="rating">★ ${p.rating}</span>
          </div>
        </article>
      `).join("")
    : "<p>No products match your filters.</p>";
}

categoryFilter.addEventListener("change", renderProducts);
priceRange.addEventListener("input", renderProducts);
sortBy.addEventListener("change", renderProducts);
renderProducts();
