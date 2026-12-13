
const cart = [];

const countEl = document.getElementById("cart-count");
const panel = document.getElementById("cart-panel");
const overlay = document.getElementById("overlay");
const itemsEl = document.getElementById("cart-items");
const totalEl = document.getElementById("cart-total");

function openCart() {
  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  overlay.classList.add("show");
}

function closeCart() {
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
  overlay.classList.remove("show");
}

function renderCart() {
  countEl.textContent = cart.reduce((n, item) => n + item.qty, 0);

  if (!cart.length) {
    itemsEl.innerHTML =
      '<p class="empty-cart">Your bag is waiting for something good.</p>';
  } else {
    itemsEl.innerHTML = cart.map((item, i) => `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong><br>
          ₹${item.price} × ${item.qty}
        </div>
        <div>
          <strong>₹${item.price * item.qty}</strong><br>
          <button data-remove="${i}">REMOVE</button>
        </div>
      </div>
    `).join("");
  }

  totalEl.textContent = "₹" +
    cart.reduce((n, item) => n + item.price * item.qty, 0);
}

document.querySelectorAll(".add-button").forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.product;
    const price = Number(btn.dataset.price);
    const found = cart.find(item => item.name === name);

    if (found) found.qty++;
    else cart.push({ name, price, qty: 1 });

    renderCart();
    openCart();
  });
});

itemsEl.addEventListener("click", e => {
  const i = e.target.dataset.remove;
  if (i !== undefined) {
    cart.splice(Number(i), 1);
    renderCart();
  }
});

document.querySelector(".cart-trigger")
  .addEventListener("click", openCart);

document.getElementById("close-cart")
  .addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);

document.getElementById("checkout-button")
  .addEventListener("click", () => {
    alert("Checkout is coming soon. Payments and delivery are not active yet.");
  });

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter")
      .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");

    document.querySelectorAll(".product-card").forEach(card => {
      card.hidden =
        btn.dataset.filter !== "all" &&
        card.dataset.category !== btn.dataset.filter;
    });
  });
});

const menu = document.querySelector(".menu-toggle");

menu.addEventListener("click", () => {
  const nav = document.querySelector(".nav");
  nav.classList.toggle("open");
  menu.setAttribute(
    "aria-expanded",
    nav.classList.contains("open") ? "true" : "false"
  );
});

document.getElementById("year").textContent =
  new Date().getFullYear();
