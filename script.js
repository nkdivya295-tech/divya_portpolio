
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Open and close mobile menu
menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after selecting a section
const menuItems = document.querySelectorAll(".nav-links a");

menuItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});
