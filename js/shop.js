             /* Navbar */

const barIcon = document.querySelector(".bar-icon i");
const navLinks = document.querySelector(".res-nav");

barIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
})



               /* Products-List */

const products = [
    {id: 1, name: "Classic T-shirt", price: 19.99, category: "men", img: "./images/tshirt.png"},
    {id: 2, name: "Summer Dress", price: 29.99, category: "all", img: "./images/summerdress.png"},
    {id: 3, name: "Running Shoes", price: 49.99, category: "men", img: "./images/shoes.png"},
    {id: 4, name: "White Top", price: 29.99, category: "women", img: "./images/whitedress.png"},
    {id: 5, name: "Stunning Stud", price: 19.99, category: "women", img: "./images/stud.png"},
    {id: 6, name: "Silk Saree", price: 59.99, category: "women", img: "./images/silksaree.png"},
];

// Render Products
function displayProducts(filterCategory = "all", searchTerm = "") {
    const productList = document.getElementById("productList");
    if(!productList) return;   // Run only on shop.html

    productList.innerHTML = "";

    const filtered = products.filter(p => {
        const matchesCategory = filterCategory === "all" || p.category === filterCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        productList.innerHTML = "<p>No Product Found.</p>";
        return;
    }

    filtered.forEach(p => {
        const productCard = document.createElement("div");
        productCard.classList.add("product-card");
        productCard.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price.toFixed(2)}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
        `;
        productList.appendChild(productCard);
    });
}

//Cart Function call
function addToCart(productId) {
    alert("Product " + productId + " is added to cart");
}

// Add to cart
function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const product = products.find(p => p.id === productId);

    // check if already in cart
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

// Update cart count near "Cart"
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);

    const cartLink = document.querySelector(".cart");
    if (cartLink) {
        cartLink.textContent = `Cart (${count})`;
    }
}


//EventListener 
document.addEventListener("DOMContentLoaded", () => {
    displayProducts();

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");

    if (searchInput && categoryFilter) {
        searchInput.addEventListener("input", () => {
            displayProducts(categoryFilter.value,searchInput.value);
        })
        categoryFilter.addEventListener("change", () => {
            displayProducts(categoryFilter.value,searchInput.value);
        });
    }
});