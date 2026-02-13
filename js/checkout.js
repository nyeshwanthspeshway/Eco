// =====================================
// Get Elements Safely
// =====================================
const checkoutForm = document.getElementById("checkoutForm");
const checkoutSection = document.getElementById("checkoutSection");
const confirmationSection = document.getElementById("confirmationSection");

const confirmName = document.getElementById("confirmName");
const confirmEmail = document.getElementById("confirmEmail");

const backToShopBtn = document.getElementById("backToShopBtn");
const viewOrderBtn = document.getElementById("viewOrderBtn");

// =====================================
// Card Auto Format (1234 5678 9012 3456)
// =====================================
const cardInput = document.getElementById("cardNumber");

if (cardInput) {
  cardInput.addEventListener("input", function () {
    let value = cardInput.value.replace(/\D/g, ""); // remove non-digits
    value = value.substring(0, 16); // limit to 16 digits

    // add space after every 4 digits
    value = value.replace(/(.{4})/g, "$1 ").trim();

    cardInput.value = value;
  });
}

// =====================================
// Form Submit Handling
// =====================================
if (checkoutForm) {
  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // HTML5 validation
    if (!checkoutForm.checkValidity()) {
      checkoutForm.classList.add("was-validated");
      return;
    }

    // Validate Card Number (16 digits)
    const rawCardNumber = cardInput.value.replace(/\s/g, "");

    if (!/^\d{16}$/.test(rawCardNumber)) {
      alert("Please enter a valid 16-digit card number.");
      cardInput.focus();
      return;
    }

    // Get user details
    const name = document.getElementById("fullName")?.value.trim();
    const email = document.getElementById("email")?.value.trim();

    // Show confirmation
    if (confirmName) {
      confirmName.textContent = `Order placed for: ${name}`;
    }

    if (confirmEmail) {
      confirmEmail.textContent = `Confirmation sent to: ${email}`;
    }

    // Clear cart (if using localStorage in future)
    localStorage.removeItem("ecoCart");

    // Switch sections
    if (checkoutSection) checkoutSection.classList.add("d-none");
    if (confirmationSection) confirmationSection.classList.remove("d-none");
  });
}

// =====================================
// Back to Shop
// =====================================
if (backToShopBtn) {
  backToShopBtn.addEventListener("click", function () {
    window.location.href = "products.html";
  });
}

// =====================================
// View Order (Demo)
// =====================================
if (viewOrderBtn) {
  viewOrderBtn.addEventListener("click", function () {
    alert("Order details page is not implemented yet.\nThis is a demo checkout flow.");
  });
}
