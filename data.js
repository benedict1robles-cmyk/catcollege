// 1. Product Data (Technical Constraint: No Backend)
const products = [
  { id: 1, name: "Betta Fish Food", price: 150, img: "🐟" },
  { id: 2, name: "Aquarium Filter", price: 450, img: "⚙️" },
  { id: 3, name: "Water Conditioner", price: 200, img: "💧" },
  { id: 4, name: "LED Tank Light", price: 800, img: "💡" },
  { id: 5, name: "Breeding Box", price: 300, img: "📦" },
  { id: 6, name: "Net", price: 50, img: "🕸️" },
];

let cart = JSON.parse(localStorage.getItem("cart")) || []; // Local storage feature

// 2. Display Products
function displayProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  products.forEach((product) => {
    const isInCart = cart.some((item) => item.id === product.id);
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
            <div>${product.img}</div>
            <h3>${product.name}</h3>
            <p>₱${product.price}</p>
            <button class="btn-add" 
                ${isInCart ? "disabled" : ""} 
                onclick="addToCart(${product.id})">
                ${isInCart ? "Already in cart" : "Add to Cart"}
            </button>
        `;
    productList.appendChild(card);
  });
}

// 3. Cart Actions
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  cart.push({ ...product, quantity: 1 });
  updateUI();
}

function updateQuantity(id, change) {
  const item = cart.find((p) => p.id === id);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) removeFromCart(id);
  }
  updateUI();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateUI();
}

function clearCart() {
  cart = [];
  updateUI();
}

// 4. Update Visual Indicators & Totals
function updateUI() {
  localStorage.setItem("cart", JSON.stringify(cart)); // Save to local storage
  displayProducts();

  const cartItemsContainer = document.getElementById("cart-items");
  const emptyMsg = document.getElementById("empty-msg");
  const cartBadge = document.getElementById("cart-badge");
  const cartTotal = document.getElementById("cart-total");

  cartItemsContainer.innerHTML = "";
  let total = 0;
  let itemCount = 0;

  cart.forEach((item) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    itemCount += item.quantity;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
            <span>${item.name} (₱${item.price})</span>
            <div>
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                <span>Subtotal: ₱${subtotal}</span>
                <button class="btn-clear" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    cartItemsContainer.appendChild(div);
  });

  emptyMsg.style.display = cart.length === 0 ? "block" : "none";
  cartBadge.innerText = itemCount;
  cartTotal.innerText = total;
}

// Checkout Button (Optional Nice-to-Have)
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length > 0) alert("Thank you for your purchase!");
  else alert("Your cart is empty!");
});

document.getElementById("clear-cart").addEventListener("click", clearCart);

// Initialize
displayProducts();
updateUI();
