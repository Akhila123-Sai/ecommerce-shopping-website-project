// PRODUCT DATA
const products = [
    {
        id: 1,
        name: "Classic T-Shirt",
        category: "Fashion",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 2,
        name: "Stylish Sneakers",
        category: "Fashion",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 3,
        name: "Smart Watch",
        category: "Electronics",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 4,
        name: "Headphones",
        category: "Electronics",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 5,
        name: "Leather Handbag",
        category: "Accessories",
        price: 69.99,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },
    {
        id: 6,
        name: "Sunglasses",
        category: "Accessories",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },
    {
        id: 7,
        name: "Denim Jacket",
        category: "Fashion",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    },
    {
        id: 8,
        name: "Wireless Speaker",
        category: "Electronics",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    }
];
// ELEMENT REFERENCES
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartButton = document.getElementById("cartButton");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");
// APPLICATION STATE
let selectedCategory = "All";
let cart = [];
try {
    const savedCart = JSON.parse(
        localStorage.getItem("shopEaseCart")
    );
    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            products.some(product => product.id === item.id

            ) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    }
} catch (error) {
    cart = [];
}
// FORMAT PRICE
function formatPrice(price) {
    return new
    Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP"
    }).format(price);
}
// DISPLAY PRODUCTS
function displayProducts() {
    const searchTerm = searchInput.ariaValueMax.toLowerCase();
    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === "All" ||
        product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });
    if (filteredProducts.length === 0) {
        productGrid.innerHTML =
        '<p class="no-products">No products found.</p>';
        return;
    }
    productGrid.innerHTML = filteredProducts.map(product => 
        <div class="product-card">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-info">
            <span class="product-category">
                $ {product.category}
            </span>
            <h3>${product.name}</h3>
            <p class="product-price">
                $
                {formatPrice(product.price)}
            </p>
            <button class="add-btn" data-id="${product.id}">
                Add to Cart
            </button>
            </div>
        </div> 
        ).join("");
}
// ADD TO CART
function addToCart(productId) {
    const existingItem = cart.find(
        item => item.id === productId
    );
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }
    updateCart();
} 
// CHANGE QUANTITY
function changeQuantity(productId,amount) {
    const item = cart.find(
   item => item.id === productId     
    );
    if (!item) return;
    item.quantity += amount;
    if(item.quantity <= 0) {
        cart = cart.filter(
            item => item.id !== productId
        );
    }
    updateCart();
}
// REMOVE ITEM
function removeFromCart(productId) {
    cart = cart.filter(
        item => item.id !== productId
    );
    updateCart();
}
// UPDATE CART
function updateCart() {
    localStorage.setItem(
        "shopEaseCart",
        JSON.stringify(cart)
    );
    const totalQuantity = cart.reduce(
        (sum,item) => sum + item.quantity,
        0
    );
    cartCount.textContent = totalQuantity;
    displayCart();
}
// DISPLAY CART ITEMS
function displayCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty. Start shopping!</p>";
        cartTotal.textContent = formatPrice(0);
        return;
    }
    let total = 0;
    cartItems.innerHTML = cart.map(item => {
        const product = products.find(
            product => product.id === item.id
        );
        if (!product) return "";
        const subtotal = product.price * item.quantity;
        total += subtotal;
        return  
        <div class="cart-item">
            <div>
                <h4>${product.name}</h4>
                <p>${formatPrice(product.price)}</p>
                <div class="quantity-controls">
                    <button data-action="decrease" data-id="${product.id}" aria-label="Decrease quantity">-</button>
                    <span>${item.quantity}</span>
                    <button data-action="increase" data-id="${product.id}" aria-label="Increase quantity">+</button>
                </div>
                <button class="remove-btn" data-action="remove" data-id="${product.id}">Remove</button>
            </div>
            <strong>${formatPrice(subtotal)}</strong>
        </div>
        ;
    }).join("");
    cartTotal.textContent = formatPrice(total);
}
// FILTER PRODUCTS
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active")
    );
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    displayProducts();
    });
});
// SEARCH PRODUCTS
searchInput.addEventListener("input", displayProducts);
// ADD TO CART BUTTON
productGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-btn");
    if (!button) return;
    addToCart(Number(button.dataset.id));
    button.textContent = "Added ";
    setTimeout(() => {
        button.textContent = "Add to Cart";
    }, 1000);
    });
    // CART ITEM ACTIONS
    cartItems.addEventListener("click", event => {
        const button = event.target.closest("button");
        if (!button) return;
        const productId = Number(button.dataset.id);
        const action = button.dataset.action;
        if (action === "increase") {
            changeQuantity(productId, 1);
        }
        if (action === "decrease") {
            changeQuantity(productId, -1);
        }
        if (action === "remove") {
            removeFromCart(productId);
        }
    });
    // OPEN CART
function openCart() {
    cartModal.classList.add("show");
    cartModal.setAttribute("aria-hidden", "false");
}
function hideCart() {
    cartModal.classList.remove("show");
    cartModal.setAttribute("aria-hidden", "true");
}
cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
cartModal.addEventListener("click", event => {
    if (event.target === cartModal) {
        hideCart();
    }
});
// CLOSE CART WITH ESCAPE
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        hideCart();
    }
});
// CHECKOUT
checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }
    alert(
        "Thank you for shopping with ShopEase! " +  "This is a demo checkout. No real payment was made."
    );
});
// INITIALIZE APPLICATION
displayProducts();
updateCart(); 
