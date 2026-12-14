
// Show a welcome message in the browser console
console.log("Welcome to Saloni's Portfolio!");

// Highlight active navigation link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Welcome message
window.addEventListener("load", function () {
    console.log("Portfolio website loaded successfully!");
});
