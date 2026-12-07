
// Product database
const products = [
  {
      id: 1,
      name: "Oversized T-Shirt",
      price: 2990,
      category: "T-Shirts",
      image: "images/tshirt.jpg"
  },
  {
      id: 2,
      name: "Cargo Pants",
      price: 4990,
      category: "Pants",
      image: "images/cargo.jpg"
  },
  {
      id: 3,
      name: "Classic Hoodie",
      price: 5490,
      category: "Hoodies",
      image: "images/hoodie.jpg"
  },
  {
      id: 4,
      name: "Premium Polo",
      price: 3490,
      category: "T-Shirts",
      image: "images/polo.jpg"
  },
  {
      id: 5,
      name: "Denim Jeans",
      price: 4590,
      category: "Pants",
      image: "images/jeans.jpg"
  },
  {
      id: 6,
      name: "Urban Cap",
      price: 1490,
      category: "Accessories",
      image: "images/cap.jpg"
  }
];

// Load saved shopping cart
let cart = JSON.parse(
  localStorage.getItem("urbanCart")
) || [];

// Display products
function displayProducts(containerId, productList) {
  const container = document.getElementById(containerId);

  if (!container) return;

  container.innerHTML = productList.map(product => `
      <div class="product-card">
          <img src="${product.image}"
               alt="${product.name}">

          <div class="product-info">
              <h3>${product.name}</h3>
              <p>Rs. ${product.price.toLocaleString()}</p>

              <button class="btn"
                  onclick="addToCart(${product.id})">
                  Add to Cart
              </button>
          </div>
      </div>
  `).join("");
}

// Add product to shopping cart
function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
      existing.quantity++;
  } else {
      cart.push({
          id: id,
          quantity: 1
      });
  }

  localStorage.setItem(
      "urbanCart",
      JSON.stringify(cart)
  );

  updateCartCount();

  alert("Product added to cart!");
}

// Update cart counter
function updateCartCount() {
  const count = cart.reduce(
      (total, item) => total + item.quantity, 0
  );

  const counter = document.getElementById("cart-count");

  if (counter) {
      counter.textContent = count;
  }
}

// Load homepage products
displayProducts(
  "featured-products",
  products.slice(0, 3)
);

updateCartCount();

// Display all products on shop page
displayProducts("all-products", products);

// Search and category filtering
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function filterProducts() {

    const searchText = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    const filtered = products.filter(product => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchText);

        const matchesCategory =
            category === "All" ||
            product.category === category;

        return matchesSearch && matchesCategory;

    });

    displayProducts("all-products", filtered);

    if (filtered.length === 0) {
        document.getElementById("all-products").textContent =
            "No products found.";
    }
}

if (searchInput && categoryFilter) {
    searchInput.addEventListener("input", filterProducts);
    categoryFilter.addEventListener("change", filterProducts);
}

// Save shopping cart
function saveCart() {
  localStorage.setItem("urbanCart", JSON.stringify(cart));
  updateCartCount();
  displayCart();
}

// Display shopping cart
function displayCart() {
  const container = document.getElementById("cart-items");

  if (!container) return;

  let total = 0;

  container.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);

      if (!product) return "";

      const subtotal = product.price * item.quantity;
      total += subtotal;

      return `
          <div class="cart-item">
              <img src="${product.image}" alt="${product.name}">

              <div class="cart-details">
                  <h3>${product.name}</h3>
                  <p>Rs. ${product.price.toLocaleString()}</p>

                  <div class="quantity-controls">
                      <button onclick="changeQuantity(${item.id}, -1)">-</button>
                      <span>${item.quantity}</span>
                      <button onclick="changeQuantity(${item.id}, 1)">+</button>
                  </div>

                  <button class="remove-btn"
                      onclick="removeItem(${item.id})">
                      Remove
                  </button>
              </div>

              <strong>Rs. ${subtotal.toLocaleString()}</strong>
          </div>
      `;
  }).join("");

  document.getElementById("cart-total").textContent =
      total.toLocaleString();

  document.getElementById("checkout-link").style.display =
      cart.length === 0 ? "none" : "inline-block";

  if (cart.length === 0) {
      container.innerHTML = "<p>Your cart is empty.</p>";
  }
}

// Change product quantity
function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
      removeItem(id);
      return;
  }

  saveCart();
}

// Remove products
function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

displayCart();

// Display checkout summary
function displayCheckout() {

  const container = document.getElementById("checkout-items");

  if (!container) return;

  let total = 0;

  container.innerHTML = cart.map(item => {

      const product = products.find(p => p.id === item.id);

      if (!product) return "";

      const subtotal = product.price * item.quantity;

      total += subtotal;

      return `
          <div class="checkout-product">
              <span>
                  ${product.name} x ${item.quantity}
              </span>

              <strong>
                  Rs. ${subtotal.toLocaleString()}
              </strong>
          </div>
      `;

  }).join("");

  document.getElementById("checkout-total").textContent =
      total.toLocaleString();

  const button = document.querySelector(
      "#checkoutForm button"
  );

  button.disabled = cart.length === 0;

  if (cart.length === 0) {
      container.textContent = "Your cart is empty.";
  }
}

// Handle demo order
const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {

  checkoutForm.addEventListener("submit", function(event) {

      event.preventDefault();

      if (cart.length === 0) {
          alert("Your cart is empty.");
          return;
      }

      const orderId = "UW-" + Date.now();

      cart = [];

      saveCart();

      checkoutForm.reset();

      displayCheckout();

      document.getElementById("order-status").textContent =
          "Demo order successful! Order ID: " + orderId;

  });
}

displayCheckout();
