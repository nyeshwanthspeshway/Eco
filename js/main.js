// =====================================
// Smooth Scroll for Anchor Links
// =====================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});


// =====================================
// Search Function
// =====================================
const searchInput = document.querySelector(".search-box input");
const productCards = document.querySelectorAll(".product-card");

if (searchInput && productCards.length > 0) {
  searchInput.addEventListener("keyup", () => {
    const searchValue = searchInput.value.toLowerCase();

    productCards.forEach(card => {
      const title = card.querySelector("h3");
      if (!title) return;

      const productName = title.innerText.toLowerCase();
      card.style.display = productName.includes(searchValue) ? "block" : "none";
    });
  });
}


// =====================================
// Cart Logic (Persistent)
// =====================================
let cartCount = parseInt(localStorage.getItem("ecoCartCount")) || 0;

const cartIcon = document.querySelector(".cart-icon");

function updateCartDisplay() {
  if (cartIcon) {
    cartIcon.innerText = `🛒 ${cartCount}`;
  }
}

updateCartDisplay();

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    cartCount++;
    localStorage.setItem("ecoCartCount", cartCount);
    updateCartDisplay();
  });
});

if (cartIcon) {
  cartIcon.addEventListener("click", () => {
    alert(`🛒 Cart Items: ${cartCount}`);
  });
}


// =====================================
// Wishlist Logic
// =====================================
let wishlistCount = parseInt(localStorage.getItem("ecoWishlistCount")) || 0;

const wishlistIcon = document.querySelector(".wishlist-icon");

function updateWishlistDisplay() {
  if (wishlistIcon) {
    wishlistIcon.innerText = `❤️ ${wishlistCount}`;
  }
}

updateWishlistDisplay();

if (wishlistIcon) {
  wishlistIcon.addEventListener("click", () => {
    wishlistCount++;
    localStorage.setItem("ecoWishlistCount", wishlistCount);
    updateWishlistDisplay();
  });
}


// =====================================
// Newsletter Subscription
// =====================================
const subscribeBtn = document.querySelector("footer button");
const emailInput = document.querySelector('footer input[type="email"]');

if (subscribeBtn && emailInput) {
  subscribeBtn.addEventListener("click", () => {
    const email = emailInput.value.trim();

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      alert("❌ Please enter a valid email address");
      return;
    }

    alert("🌱 Thanks for subscribing to EcoBloom!");
    emailInput.value = "";
  });
}


// =====================================
// Hover Animation Enhancement
// =====================================
productCards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-8px)";
    card.style.transition = "0.3s ease";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});
