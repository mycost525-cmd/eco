// ================== GLOBAL CART ==================
const cart = [];

// ================== CART DRAWER ==================
const cartDrawer = document.getElementById("cart-drawer");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

const openCartBtn = document.getElementById("open-cart");
const closeCartBtn = document.getElementById("close-cart");

openCartBtn.onclick = () => {
  cartDrawer.classList.add("active");
};

closeCartBtn.onclick = () => {
  cartDrawer.classList.remove("active");
};

// ================== ADD TO CART ==================
document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product-card");

    const title = card.querySelector(".product-title").textContent;
    const priceText = card.querySelector(".product-price").textContent;
    const price = parseInt(priceText.replace(/\D/g, ""));

    cart.push({ title, price });
    updateCart();

    // animation
    btn.classList.add("added");
    btn.textContent = "تمت الإضافة ✓";

    setTimeout(() => {
      btn.classList.remove("added");
      btn.textContent = "أضف إلى السلة";
    }, 1200);
  });
});

// ================== UPDATE CART ==================
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.title} - ${item.price} دينار</span>
        <button onclick="removeItem(${index})">✕</button>
      </div>
    `;
  });

  cartTotal.textContent = total;
  cartCount.textContent = cart.length;
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

// ================== CHECKOUT (WHATSAPP) ==================
const checkoutBtn = document.querySelector(".checkout-btn");

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("السلة فارغة");
    return;
  }

  let message = "طلب جديد 🛒%0A%0A";

  let total = 0;
  cart.forEach(item => {
    message += `- ${item.title} (${item.price} دينار)%0A`;
    total += item.price;
  });

  message += `%0A💰 المجموع: ${total} دينار%0A`;
  message += "🚚 الدفع عند الاستلام";

  const whatsappNumber = "2189XXXXXXX"; // حط رقمك
  const url = `https://wa.me/${whatsappNumber}?text=${message}`;

  window.open(url, "_blank");
});
