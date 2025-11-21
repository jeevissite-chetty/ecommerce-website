const barIcon = document.querySelector(".bar-icon i");
const navLinks = document.querySelector(".res-nav");

barIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
})