const products = [
  { name: "Vanilla Bourbon Candle", description: "Warm, sweet, 40-hour burn.", price: 24.00, badge: "🕯️" },
  { name: "Ocean Gardenia Candle", description: "Fresh florals with a sea-breeze finish, 40-hour burn.", price: 24.00, badge: "🌊" },
  { name: "Lavender Oatmeal Soap", description: "Gentle and soothing, cold-process, handmade.", price: 9.00, badge: "🧼" },
  { name: "Cucumber Melon & Turmeric Soap", description: "Brightening and fresh, cold-process, handmade.", price: 9.00, badge: "🥒" },
  { name: "Citrus Grove Wax Melts", description: "A pack of six for your warmer.", price: 12.00, badge: "🍊" },
  { name: "Gift Set", description: "One candle, two soaps, a linen bag.", price: 38.00, badge: "🎁" },
  { name: "Seasonal Scent", description: "This month: spiced cranberry.", price: 26.00, badge: "❄️" }
];

const productGrid = document.getElementById("product-grid");

function showProducts() {
  products.forEach(function (product) {
    const card = document.createElement("div");
    card.className = "bg-white rounded-xl shadow p-6 text-center";

    const badge = document.createElement("div");
    badge.className = "text-4xl mb-3";
    badge.textContent = product.badge;

    const name = document.createElement("h3");
    name.className = "text-lg font-semibold";
    name.textContent = product.name;

    const description = document.createElement("p");
    description.className = "text-sm text-stone-500 my-2";
    description.textContent = product.description;

    const price = document.createElement("p");
    price.className = "text-amber-700 font-bold";
    price.textContent = "$" + product.price.toFixed(2);

    card.appendChild(badge);
    card.appendChild(name);
    card.appendChild(description);
    card.appendChild(price);
    productGrid.appendChild(card);
  });
}

showProducts();

