
/* =====================================
   FOODHUB - JAVASCRIPT
===================================== */

// FOOD DATABASE

const foods = [
    {
        id: 1,
        name: "Classic Beef Burger",
        category: "Burger",
        price: 199,
        rating: 4.9,
        tag: "Bestseller",
        description: "Juicy burger with fresh vegetables and cheese.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
    },
    {
        id: 2,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 299,
        rating: 4.8,
        tag: "Popular",
        description: "Delicious pizza loaded with mozzarella cheese.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
    },
    {
        id: 3,
        name: "Italian Pasta",
        category: "Pasta",
        price: 249,
        rating: 4.7,
        tag: "Chef's Choice",
        description: "Creamy Italian pasta with delicious herbs.",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700"
    },
    {
        id: 4,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 149,
        rating: 4.9,
        tag: "Sweet",
        description: "Rich chocolate cake with creamy frosting.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700"
    },
    {
        id: 5,
        name: "Crispy Chicken Burger",
        category: "Burger",
        price: 229,
        rating: 4.8,
        tag: "Special",
        description: "Crispy chicken with fresh lettuce and sauce.",
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=700"
    },
    {
        id: 6,
        name: "Pepperoni Pizza",
        category: "Pizza",
        price: 349,
        rating: 4.9,
        tag: "Trending",
        description: "Classic pizza topped with delicious flavours.",
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=700"
    },
    {
        id: 7,
        name: "Cold Coffee",
        category: "Drinks",
        price: 99,
        rating: 4.6,
        tag: "Refreshing",
        description: "Chilled coffee with a smooth creamy taste.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700"
    },
    {
        id: 8,
        name: "Fresh Fruit Juice",
        category: "Drinks",
        price: 89,
        rating: 4.7,
        tag: "Healthy",
        description: "Refreshing fruit juice made with fresh fruits.",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700"
    },
    {
        id: 9,
        name: "Strawberry Dessert",
        category: "Dessert",
        price: 179,
        rating: 4.8,
        tag: "New",
        description: "Sweet strawberry treat with creamy layers.",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700"
    }
];


// ELEMENTS

const foodGrid = document.getElementById("foodGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const noResults = document.getElementById("noResults");

const cartToggle = document.getElementById("cartToggle");
const closeCart = document.getElementById("closeCart");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");

const cartItemsElement = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const deliveryFeeElement = document.getElementById("deliveryFee");
const cartTotal = document.getElementById("cartTotal");

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutModal = document.getElementById("checkoutModal");

let selectedCategory = "All";


// LOAD CART FROM LOCAL STORAGE

function loadCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem("foodhubCart"));
        if (!Array.isArray(savedCart)) return [];

        return savedCart.filter(item =>
            foods.some(food => food.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0 &&
            item.quantity < 100
        );
    } catch {
        return [];
    }
}

let cart = loadCart();

function saveCart() {
    localStorage.setItem("foodhubCart", JSON.stringify(cart));
}


// DISPLAY FOOD ITEMS

function displayFoods(items) {

    foodGrid.innerHTML = "";

    noResults.hidden = items.length !== 0;

    items.forEach(food => {

        const card = document.createElement("article");
        card.className = "food-card";

        card.innerHTML = `
            <div class="food-image">
                <img src="${food.image}" alt="${food.name}" loading="lazy">
                <span class="food-tag">${food.tag}</span>
            </div>

            <div class="food-info">

                <div class="food-title-row">
                    <h3>${food.name}</h3>
                    <span class="food-rating">⭐ ${food.rating}</span>
                </div>

                <p>${food.description}</p>

                <div class="food-bottom">
                    <span class="food-price">₹${food.price}</span>

                    <button class="add-cart" data-id="${food.id}">
                        + Add
                    </button>
                </div>

            </div>
        `;

        foodGrid.appendChild(card);
    });
}


// FILTER FOOD ITEMS

function filterFoods() {

    const searchText = searchInput.value.toLowerCase().trim();

    let filtered = foods.filter(food => {

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        const matchesSearch =
            food.name.toLowerCase().includes(searchText) ||
            food.category.toLowerCase().includes(searchText) ||
            food.description.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    // SORTING

    const sortValue = sortSelect.value;

    if (sortValue === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    else if (sortValue === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    else if (sortValue === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    displayFoods(filtered);
}


// CATEGORY BUTTONS

document.querySelectorAll(".category-card").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".category-card")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterFoods();
    });
});


// SEARCH

searchInput.addEventListener("input", filterFoods);

sortSelect.addEventListener("change", filterFoods);


// TOAST MESSAGE

let toastTimer;

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// ADD TO CART

function addToCart(id) {

    const food = foods.find(item => item.id === id);

    if (!food) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        if (existingItem.quantity >= 99) {
            showToast("Maximum quantity reached!");
            return;
        }

        existingItem.quantity++;

    } else {

        cart.push({
            id: food.id,
            quantity: 1
        });
    }

    saveCart();
    updateCart();

    showToast(`${food.name} added to cart!`);
}


// EVENT DELEGATION FOR ADD BUTTONS

foodGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-cart");

    if (!button) return;

    addToCart(Number(button.dataset.id));
});


// UPDATE CART

function updateCart() {

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    cartCount.textContent = totalQuantity;

    cartItemsElement.innerHTML = "";

    if (cart.length === 0) {

        cartItemsElement.innerHTML = `
            <div class="empty-cart">
                <span>🛒</span>
                <h3>Your cart is empty!</h3>
                <p>Add some delicious food to get started.</p>
            </div>
        `;

    }

    cart.forEach(item => {

        const food = foods.find(f => f.id === item.id);

        if (!food) return;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${food.image}" alt="${food.name}">

            <div>
                <h4>${food.name}</h4>
                <p>₹${food.price * item.quantity}</p>

                <div class="quantity-control">
                    <button data-action="decrease" data-id="${food.id}"
                        aria-label="Decrease quantity">−</button>

                    <span>${item.quantity}</span>

                    <button data-action="increase" data-id="${food.id}"
                        aria-label="Increase quantity">+</button>
                </div>
            </div>

            <button class="remove-item"
                data-action="remove" data-id="${food.id}"
                aria-label="Remove ${food.name}">✕</button>
        `;

        cartItemsElement.appendChild(cartItem);
    });

    calculateTotal();
}


// CART QUANTITY AND REMOVE BUTTONS

cartItemsElement.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find(product => product.id === id);

    if (!item) return;

    if (action === "increase" && item.quantity < 99) {
        item.quantity++;
    }

    else if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }
    }

    else if (action === "remove") {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();
    updateCart();
});


// CALCULATE TOTAL

function calculateTotal() {

    const subtotal = cart.reduce((sum, item) => {

        const food = foods.find(f => f.id === item.id);

        return sum + (food ? food.price * item.quantity : 0);

    }, 0);

    // Free delivery on orders above ₹499

    const delivery = subtotal === 0 || subtotal >= 499 ? 0 : 40;

    const total = subtotal + delivery;

    cartSubtotal.textContent = `₹${subtotal}`;
    deliveryFeeElement.textContent =
        delivery === 0 && subtotal > 0 ? "FREE" : `₹${delivery}`;

    cartTotal.textContent = `₹${total}`;

    checkoutBtn.disabled = cart.length === 0;

    checkoutBtn.style.opacity =
        cart.length === 0 ? "0.5" : "1";

}


// OPEN CART

function openCart() {

    cartPanel.classList.add("open");
    cartOverlay.classList.add("show");

    document.body.classList.add("cart-open");
}

function hideCart() {

    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("show");

    document.body.classList.remove("cart-open");
}

cartToggle.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
cartOverlay.addEventListener("click", hideCart);


// CHECKOUT MODAL

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) return;

    hideCart();

    checkoutModal.classList.add("show");
    document.body.classList.add("modal-open");
});

function closeCheckoutModal() {

    checkoutModal.classList.remove("show");
    document.body.classList.remove("modal-open");
}

document.getElementById("closeCheckout")
    .addEventListener("click", closeCheckoutModal);

checkoutModal.addEventListener("click", event => {

    if (event.target === checkoutModal) {
        closeCheckoutModal();
    }
});


// PLACE ORDER - FRONTEND DEMO

document.getElementById("checkoutForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        if (cart.length === 0) return;

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const address = document.getElementById("customerAddress").value.trim();
        const payment = document.getElementById("paymentMethod").value;

        if (!name || !/^[0-9]{10}$/.test(phone) ||
            !address || !payment) {
            showToast("Please enter valid delivery details.");
            return;
        }

        const orderTotal = cart.reduce((sum, item) => {

            const food = foods.find(f => f.id === item.id);

            return sum + (food ? food.price * item.quantity : 0);

        }, 0);

        const finalTotal = orderTotal +
            (orderTotal === 0 || orderTotal >= 499 ? 0 : 40);

        const orderId = "FH" + Date.now().toString().slice(-7);

        document.getElementById("orderMessage").textContent =
            `Demo order ${orderId} placed successfully! Total: ₹${finalTotal}.`;

        cart = [];

        saveCart();
        updateCart();

        event.target.reset();

        setTimeout(() => {
            closeCheckoutModal();
            document.getElementById("orderMessage").textContent = "";
            showToast("Thank you for ordering with FOODHUB!");
        }, 1800);
    });


// DARK / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("foodhubTheme") === "dark") {
    document.body.classList.add("dark");
}

function updateThemeButton() {
    themeToggle.textContent =
        document.body.classList.contains("dark") ? "☀" : "☾";
}

updateThemeButton();

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const theme = document.body.classList.contains("dark")
        ? "dark" : "light";

    localStorage.setItem("foodhubTheme", theme);

    updateThemeButton();
});


// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    menuToggle.textContent =
        navLinks.classList.contains("show") ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});


// COPY COUPON

document.getElementById("copyCoupon")
    .addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText("FOOD20");

            showToast("Coupon FOOD20 copied!");

        } catch {

            showToast("Please copy the code FOOD20 manually.");

        }
    });


// NEWSLETTER FORM - DEMO

document.getElementById("newsletterForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        const email = document.getElementById("newsletterEmail").value;

        document.getElementById("newsletterMessage").textContent =
            `Thanks! ${email} has been entered successfully in this demo.`;

        event.target.reset();
    });


// CONTACT FORM - DEMO

document.getElementById("contactForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        document.getElementById("contactFeedback").textContent =
            "Thank you! Your message has been validated in this demo.";

        event.target.reset();
    });


// ESCAPE KEY

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        hideCart();
        closeCheckoutModal();

        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
    }
});


// INITIALIZE WEBSITE

displayFoods(foods);
updateCart();

console.log("FOODHUB Website Loaded Successfully!");
