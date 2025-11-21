const barIcon = document.querySelector(".bar-icon i");
const navLinks = document.querySelector(".res-nav");

barIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
})


// Same products array (for reference / fallback if needed)
const products = [
    { id: 1, name: "Classic T-shirt", price: 19.99, category: "men", img: "./images/tshirt.png" },
    { id: 2, name: "Summer Dress", price: 29.99, category: "all", img: "./images/summerdress.png" },
    { id: 3, name: "Running Shoes", price: 49.99, category: "men", img: "./images/shoes.png" },
    { id: 4, name: "White Top", price: 29.99, category: "women", img: "./images/whitedress.png" },
    { id: 5, name: "Stunning Stud", price: 19.99, category: "women", img: "./images/stud.png" },
    { id: 6, name: "Silk Saree", price: 59.99, category: "women", img: "./images/silksaree.png" },
];

document.addEventListener("DOMContentLoaded", () => {
    const cartItemsDiv = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
        cartTotal.textContent = "";
        return;
    }

    let total = 0;
    cartItemsDiv.innerHTML = ""; // reset

    // Apply product-grid class
    cartItemsDiv.classList.add("product-grid");

    cart.forEach(item => {
        total += item.price * item.quantity;

        const productCard = document.createElement("div");
        productCard.classList.add("product-card");

        productCard.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>Price: ${item.price.toFixed(2)}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
            <button onclick="removeFromCart(${item.id})">Remove</button>
        `;

        cartItemsDiv.appendChild(productCard);
    });

    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
});

// Remove item from cart
function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload(); // refresh cart page
}
