// Cart Data from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const SHIPPING_CHARGE = 40;
const ECO_DISCOUNT = 30;

function updateCartDOM() {
  const container = document.getElementById("cart-items");
  container.innerHTML = ""; // clear

  cart.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.dataset.id = item.id;
    div.innerHTML = `
      <img src="https://via.placeholder.com/100" alt="${item.name}">
      <div>
        <div class="cart-item-title">${item.name}</div>
        <span class="remove-link" data-action="delete">Remove</span>
      </div>
      <div class="cart-price">₹${item.price}</div>
      <div class="qty-box">
        <button class="qty-btn" data-action="decrease">-</button>
        <input type="text" class="qty-input" value="${item.qty}" readonly />
        <button class="qty-btn" data-action="increase">+</button>
      </div>
      <div class="cart-total">₹${item.price * item.qty}</div>
    `;
    container.appendChild(div);
  });

  updateTotals();
}

function updateTotals() {
  let itemsTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("items-total").textContent = "₹" + itemsTotal;
  document.getElementById("shipping-amount").textContent = "₹" + (itemsTotal ? SHIPPING_CHARGE : 0);
  document.getElementById("discount-amount").textContent = itemsTotal ? "-₹" + ECO_DISCOUNT : "₹0";
  document.getElementById("grand-total").textContent = itemsTotal ? "₹" + (itemsTotal + SHIPPING_CHARGE - ECO_DISCOUNT) : "₹0";
}

// Event delegation for qty & delete
document.getElementById("cart-items").addEventListener("click", (e) => {
  const row = e.target.closest(".cart-item");
  if (!row) return;
  const id = row.dataset.id;
  const item = cart.find(i => i.id === id);

  if (e.target.dataset.action === "increase") item.qty +=1;
  if (e.target.dataset.action === "decrease") {
    if (item.qty > 1) item.qty -=1;
    else cart = cart.filter(i => i.id !== id);
  }
  if (e.target.dataset.action === "delete") cart = cart.filter(i => i.id !== id);

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartDOM();
});

document.addEventListener("DOMContentLoaded", () => {
  updateCartDOM();
});
