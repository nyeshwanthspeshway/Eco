// ======================================
// SIGN UP
// ======================================
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const msg = document.getElementById("passwordMsg");

    if (!email || !password || !confirmPassword) {
      msg.style.color = "red";
      msg.textContent = "All fields are required.";
      return;
    }

    if (password !== confirmPassword) {
      msg.style.color = "red";
      msg.textContent = "Passwords do not match.";
      return;
    }

    // Save user (demo only)
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    msg.style.color = "green";
    msg.textContent = "Signup successful! Redirecting to login...";

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);

    signupForm.reset();
  });
}


// ======================================
// LOGIN
// ======================================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const storedEmail = localStorage.getItem("userEmail");
    const storedPassword = localStorage.getItem("userPassword");

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (email === storedEmail && password === storedPassword) {
      alert("Login successful!");

      // Create login session
      localStorage.setItem("isLoggedIn", "true");

      window.location.href = "index.html"; // redirect to main page
    } else {
      alert("Invalid email or password.");
    }

    loginForm.reset();
  });
}


// ======================================
// CONTACT FORM
// ======================================
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const msg = document.getElementById("contactMsg");

    msg.style.color = "green";
    msg.textContent =
      "Thank you for contacting EcoBloom! We will get back to you soon.";

    contactForm.reset();
  });
}


// ======================================
// LOGIN GUARD (Protect Cart & Checkout)
// ======================================
const protectedPages = ["cart.html", "checkout.html"];
const currentPage = window.location.pathname.split("/").pop();

if (protectedPages.includes(currentPage)) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn !== "true") {
    alert("⚠️ Please login to access this page.");
    window.location.href = "login.html";
  }
}


// ======================================
// NAVBAR ACTIVE LINK
// ======================================
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});
