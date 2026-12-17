
// 1. Display a welcome message in the browser console
console.log("Welcome to Sarika's Portfolio!");

// 2. Select all navigation links
const navLinks = document.querySelectorAll(".nav-links a");

// 3. Add click functionality
navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Navigation clicked:", link.textContent);
    });
});

// 4. Display a message when the page loads
window.addEventListener("load", function() {
    console.log("Portfolio website loaded successfully!");
});
