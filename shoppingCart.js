const products = [
    {
        id: 1,
        name: "Classic Ladies Watch",
        category: "Watches",
        price: 60000,
        discount: 15000,
        description: "Elegant golden metallic strap for office wear.",
        image: "https://res.cloudinary.com/na4iwacu/image/upload/v1783599203/WhatsApp_Image_2026-07-09_at_15.07.32_o7dy0v.jpg",
    },
    {
        id: 2,
        name: "Summer Casual Shirt",
        category: "Clothes",
        price: 40000,
        discount: 8000,
        description: "Comfortable cotton shirt in fresh colors.",
        image: "https://res.cloudinary.com/na4iwacu/image/upload/v1783599190/WhatsApp_Image_2026-07-09_at_15.07.32_1_adxlzh.jpg",
    },
    {
        id: 3,
        name: "55-inch Smart TV",
        category: "Television Sets",
        price: 650000,
        discount: 50000,
        description: "Ultra HD LED with built-in streaming.",
        image: "https://res.cloudinary.com/na4iwacu/image/upload/v1783599224/WhatsApp_Image_2026-07-09_at_15.07.33_zypsui.jpg",
    },
    {
        id: 4,
        name: "Rice 5kg Bag",
        category: "Food Stuffs",
        price: 18000,
        discount: 2000,
        description: "Long grain rice for daily meals.",
        image: "https://res.cloudinary.com/na4iwacu/image/upload/v1783599268/WhatsApp_Image_2026-07-09_at_15.07.34_zwtvqy.jpg",
    },
    {
        id: 5,
        name: "Luxury Rolex Watch",
        category: "Watches",
        price: 180000,
        discount: 20000,
        description: "Classic design with a stainless steel finish.",
        image: "https://res.cloudinary.com/na4iwacu/image/upload/v1783599278/WhatsApp_Image_2026-07-09_at_15.07.35_hm7nqg.jpg",
    },
    {
        id: 6,
        name: "Denim Jacket",
        category: "Clothes",
        price: 70000,
        discount: 6000,
        description: "Cool layered jacket for all seasons.",
        image: "https://res.cloudinary.com/na4iwacu/image/upload/v1783599251/WhatsApp_Image_2026-07-09_at_15.07.34_2_rvbxpp.jpg",
    },
    {
        id: 7,
        name: "65-inch OLED TV",
        category: "Television Sets",
        price: 980000,
        discount: 50000,
        description: "Immersive viewing with rich colors.",
        image: "https://res.cloudinary.com/na4iwacu/image/upload/v1783599214/WhatsApp_Image_2026-07-09_at_15.07.33_1_gnwek1.jpg",
    },
    {
        id: 8,
        name: "Cooking Oil 2L",
        category: "Food Stuffs",
        price: 15000,
        discount: 3000,
        description: "High-quality cooking oil for families.",
        image: "https://res.cloudinary.com/na4iwacu/image/upload/v1783599237/WhatsApp_Image_2026-07-09_at_15.07.34_1_pvimqh.jpg",
    },
];

const cart = [];
const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const subtotalEl = document.getElementById("subtotal");
const discountAmountEl = document.getElementById("discountAmount");
const totalEl = document.getElementById("total");
const checkoutBtn = document.getElementById("checkoutBtn");

function formatCurrency(value) {
    return `UGX ${value.toLocaleString("en-US")}`;
}

function getDiscountedPrice(product) {
    return product.price - product.discount;
}

function renderProducts() {
    productList.innerHTML = products
        .map((product) => {
            const discountedPrice = getDiscountedPrice(product);
            return `
        <article class="product-card">
          <div class="image-placeholder">
            <img src="${product.image}" alt="${product.name}" />
          </div>
          <div class="product-info">
            <h3>${product.name}</h3>
            <p class="product-meta">${product.category} • ${product.description}</p>
            ${product.discount > 0
                    ? `<span class="discount-badge">Save ${formatCurrency(product.discount)}</span>`
                    : ""
                }
            <div class="price-row">
              <strong>${formatCurrency(discountedPrice)}</strong>
              ${product.discount > 0
                    ? `<span class="original-price">${formatCurrency(product.price)}</span>`
                    : ""
                }
            </div>
            <button class="add-btn" type="button" data-product-id="${product.id}">
              Add to cart
            </button>
          </div>
        </article>
      `;
        })
        .join("");
}

function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty">Your cart is empty.</p>';
    } else {
        cartItems.innerHTML = cart
            .map((item) => {
                const discountedPrice = getDiscountedPrice(item.product);
                const lineTotal = discountedPrice * item.quantity;
                return `
          <div class="cart-item">
            <h4>${item.product.name}</h4>
            <p>${item.product.category}</p>
            <div class="price-row">
              <strong>${formatCurrency(discountedPrice)}</strong>
              <span class="original-price">${formatCurrency(item.product.price)}</span>
            </div>
            <div class="cart-actions">
              <div class="qty-controls">
                <button class="qty-btn" type="button" data-action="decrease" data-id="${item.product.id}">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" type="button" data-action="increase" data-id="${item.product.id}">+</button>
              </div>
              <strong>${formatCurrency(lineTotal)}</strong>
            </div>
            <button class="remove-btn" type="button" data-action="remove" data-id="${item.product.id}">Remove</button>
          </div>
        `;
            })
            .join("");
    }

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    let subtotal = 0;
    let discountAmount = 0;

    cart.forEach((item) => {
        subtotal += item.product.price * item.quantity;
        discountAmount += item.product.discount * item.quantity;
    });

    subtotalEl.textContent = formatCurrency(subtotal);
    discountAmountEl.textContent = formatCurrency(discountAmount);
    totalEl.textContent = formatCurrency(subtotal - discountAmount);
}

function addToCart(productId) {
    const selected = products.find((product) => product.id === productId);
    if (!selected) return;

    const existing = cart.find((item) => item.product.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ product: selected, quantity: 1 });
    }

    renderCart();
}

function updateCart(productId, action) {
    const item = cart.find((entry) => entry.product.id === productId);
    if (!item) return;

    if (action === "increase") {
        item.quantity += 1;
    } else if (action === "decrease") {
        item.quantity -= 1;
        if (item.quantity <= 0) {
            const index = cart.findIndex((entry) => entry.product.id === productId);
            cart.splice(index, 1);
        }
    } else if (action === "remove") {
        const index = cart.findIndex((entry) => entry.product.id === productId);
        if (index >= 0) cart.splice(index, 1);
    }

    renderCart();
}

productList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-product-id]");
    if (!button) return;
    addToCart(Number(button.dataset.productId));
});

cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    updateCart(Number(button.dataset.id), button.dataset.action);
});

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Nothing has been selected. Checkout is impossible.");
    } else {
        alert("Thank you for shopping with us.");
    }
});

renderProducts();
renderCart();
