// PRODUCT DETAILS
const products = [
    {
        id: 1,
        name: "Classic White T-Shirt",
        category: "Fashion",
        price: 499,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 2,
        name: "Stylish Handbag",
        category: "Accessories",
        price: 1299,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 3,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 4,
        name: "Classic Sneakers",
        category: "Fashion",
        price: 1599,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 5,
        name: "Smart Watch",
        category: "Electronics",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 6,
        name: "Elegant Sunglasses",
        category: "Accessories",
        price: 799,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 7,
        name: "Denim Jacket",
        category: "Fashion",
        price: 1899,
        image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=500"
    },
    {
        id: 8,
        name: "Digital Camera",
        category: "Electronics",
        price: 4999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    }
];

// SELECT HTML ELEMENTS
const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartOverlay = document.getElementById("cartOverlay");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

// LOAD SAVED CART
let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("pinkcart")) || [];
    if (!Array.isArray(cart)) cart = [];
} catch {
    cart = [];
}

// DISPLAY PRODUCTS
function displayProducts(items) {
    productGrid.innerHTML = "";

    emptyMessage.style.display =
        items.length === 0 ? "block" : "none";

    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 loading="lazy">

            <div class="product-info">
                <small>${product.category}</small>
                <h3>${product.name}</h3>
                <p class="price">₹${product.price.toLocaleString("en-IN")}</p>
                <button class="add-cart" data-id="${product.id}">
                    Add to Cart +
                </button>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

// INITIAL PRODUCT DISPLAY
displayProducts(products);

// CATEGORY FILTER
let selectedCategory = "All";

document.getElementById("categories")
    .addEventListener("click", function(event) {

        if (!event.target.classList.contains("category-btn")) {
            return;
        }

        document.querySelectorAll(".category-btn")
            .forEach(button => button.classList.remove("active"));

        event.target.classList.add("active");

        selectedCategory = event.target.dataset.category;

        filterProducts();
    });

// SEARCH PRODUCTS
function filterProducts() {
    const searchText = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    displayProducts(filteredProducts);
}

searchInput.addEventListener("input", filterProducts);

document.getElementById("searchButton")
    .addEventListener("click", filterProducts);

// ADD TO CART
productGrid.addEventListener("click", function(event) {

    if (!event.target.classList.contains("add-cart")) {
        return;
    }

    const id = Number(event.target.dataset.id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    updateCart();

    alert("Product added to cart successfully!");
});

// UPDATE CART
function updateCart() {

    localStorage.setItem("pinkcart", JSON.stringify(cart));

    cartCount.textContent = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return;

        total += product.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="cart-item-details">
                <h4>${product.name}</h4>
                <p>₹${product.price.toLocaleString("en-IN")}</p>

                <div class="quantity-controls">
                    <button data-action="decrease" data-id="${item.id}">−</button>
                    <span>${item.quantity}</span>
                    <button data-action="increase" data-id="${item.id}">+</button>
                    <button class="remove-btn"
                        data-action="remove" data-id="${item.id}">
                        Remove
                    </button>
                </div>
            </div>
        `;

        cartItems.appendChild(div);
    });

    cartTotal.textContent = "₹" + total.toLocaleString("en-IN");
}

// CART QUANTITY AND REMOVE BUTTONS
cartItems.addEventListener("click", function(event) {

    const action = event.target.dataset.action;
    const id = Number(event.target.dataset.id);

    if (!action) return;

    const item = cart.find(product => product.id === id);

    if (action === "increase" && item) {
        item.quantity++;
    }

    if (action === "decrease" && item) {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }
    }

    if (action === "remove") {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
});

// OPEN CART
document.getElementById("cartButton")
    .addEventListener("click", function() {
        cartOverlay.classList.add("open");
    });

// CLOSE CART
document.getElementById("closeCart")
    .addEventListener("click", function() {
        cartOverlay.classList.remove("open");
    });

cartOverlay.addEventListener("click", function(event) {
    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("open");
    }
});

// CHECKOUT
document.getElementById("checkoutButton")
    .addEventListener("click", function() {

        if (cart.length === 0) {
            alert("Your shopping cart is empty!");
            return;
        }

        const name = prompt("Enter your name:");

        if (!name || !name.trim()) {
            alert("Please enter your name to continue.");
            return;
        }

        alert(
            "Thank you, " + name +
            "! Your demo order has been placed successfully."
        );

        cart = [];
        updateCart();
        cartOverlay.classList.remove("open");
    });

// MOBILE MENU
document.getElementById("menuButton")
    .addEventListener("click", function() {
        document.getElementById("navLinks")
            .classList.toggle("show");
    });

// CLOSE MOBILE MENU AFTER CLICK
document.querySelectorAll(".nav-links a")
    .forEach(link => {
        link.addEventListener("click", function() {
            document.getElementById("navLinks")
                .classList.remove("show");
        });
    });

// NEWSLETTER SUBSCRIPTION
document.getElementById("subscribeForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("emailInput").value;

        document.getElementById("subscribeMessage").textContent =
            "Thank you! " + email + " has been submitted.";

        this.reset();
    });

// INITIALIZE CART
updateCart();