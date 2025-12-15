// ---------- shared helpers ----------
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ---------- product data ----------
const products = [
  { name: "Local Coffee Beans", category: "food",  price: 8.5, image: "images/coffee.jpg" },
  { name: "Rice Crackers",      category: "food",  price: 2.0, image: "images/crackers.jpg" },
  { name: "Handmade Basket",    category: "craft", price: 12.0, image: "images/basket.jpg" }
];

// ---------- S15: cart state + storage ----------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// update cart UI
function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const totalEl = document.getElementById("cart-total");

  if (!countEl || !totalEl) return; // not on this page

  const count = cart.length;
  const total = cart.reduce(function (sum, item) {
    return sum + item.price;
  }, 0);

  countEl.textContent = count;
  totalEl.textContent = total.toFixed(2);
}

// save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// run once on load (if cart already has items)
updateCartUI();

// ---------- products: render (Week 4 base) ----------
const productList = document.getElementById("product-list");

function renderProducts(list) {
  if (!productList) return;

  productList.innerHTML = "";

  list.forEach(function (item) {
    const card = document.createElement("article");
    card.classList.add("product-card");

    // S15: add button with data-name and data-price
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>Category: ${item.category}</p>
      <p><strong>$${item.price.toFixed(2)} USD</strong></p>
      <button type="button"
              class="btn-add"
              data-name="${item.name}"
              data-price="${item.price}">
        Add to Cart
      </button>
    `;


    productList.appendChild(card);
  });
}

// initial render
if (productList) {
  renderProducts(products);
}

// ---------- S15: handle Add to Cart clicks ----------

document.addEventListener("click", function (e) {
  if (!e.target.classList.contains("btn-add")) return;

  const button = e.target;
  const name = button.dataset.name;
  const price = Number(button.dataset.price);

  cart.push({ name: name, price: price });
  saveCart();
  updateCartUI();
});

// ---------- contact form: S12 validation ----------
const contactForm   = document.getElementById("contact-form");
const statusElement = document.getElementById("contact-status");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name    = document.getElementById("name").value.trim();
    const email   = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      if (statusElement) statusElement.textContent = "All fields are required.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      if (statusElement) statusElement.textContent = "Please enter a valid email address.";
      return;
    }

    if (statusElement) statusElement.textContent = "Message sent successfully (demo only).";
    contactForm.reset();
  });
}
