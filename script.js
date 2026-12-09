
// =====================================
// 1. DARK MODE AND LIGHT MODE
// =====================================

const themeToggle = document.getElementById("themeToggle");

function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);

    themeToggle.textContent = isDark ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    themeToggle.setAttribute("aria-pressed", String(isDark));
}

// Load previously saved theme
let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("portfolioTheme") || "light";
} catch (error) {
    console.log("Theme storage is unavailable.");
}

applyTheme(savedTheme === "dark");

// Change theme when button is clicked
themeToggle.addEventListener("click", function () {

    const isDark = !document.body.classList.contains("dark-mode");

    applyTheme(isDark);

    try {
        localStorage.setItem(
            "portfolioTheme",
            isDark ? "dark" : "light"
        );
    } catch (error) {
        console.log("Unable to save theme preference.");
    }

});


// =====================================
// 2. RESPONSIVE MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
    navLinks.classList.remove("show");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

// Close menu after selecting a navigation link
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", closeMenu);

});

// Close menu when Escape key is pressed
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeMenu();
    }

});

// Reset mobile menu on desktop
window.addEventListener("resize", function () {

    if (window.innerWidth > 1000) {
        closeMenu();
    }

});


// =====================================
// 3. PROJECT FILTERING
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {

    button.setAttribute(
        "aria-pressed",
        String(button.classList.contains("active"))
    );

    button.addEventListener("click", function () {

        // Remove active state from all buttons
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        // Highlight selected button
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        // Get selected project category
        const selectedCategory = button.dataset.filter;

        // Show matching projects
        projectCards.forEach(function (card) {

            const projectCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === projectCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});


// =====================================
// 4. CONTACT FORM VALIDATION
// =====================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.noValidate = true;

function showFormMessage(message, type) {

    formMessage.textContent = message;
    formMessage.className = type;

}

contactForm.addEventListener("submit", function (event) {

    // Prevent page reload
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Email validation pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validate name
    if (name.length < 2) {

        showFormMessage(
            "Please enter a valid name.",
            "error"
        );

        document.getElementById("name").focus();
        return;

    }

    // Validate email
    if (!emailPattern.test(email)) {

        showFormMessage(
            "Please enter a valid email address.",
            "error"
        );

        document.getElementById("email").focus();
        return;

    }

    // Validate message
    if (message.length < 10) {

        showFormMessage(
            "Message must contain at least 10 characters.",
            "error"
        );

        document.getElementById("message").focus();
        return;

    }

    // Successful validation
    showFormMessage(
        "Thank you, " + name +
        "! Your message has been validated successfully. " +
        "This is a demo form; no message has been sent.",
        "success"
    );

    contactForm.reset();

});


// =====================================
// 5. BACK TO TOP BUTTON
// =====================================

const backToTop = document.getElementById("backToTop");

function updateBackToTop() {

    backToTop.classList.toggle("show", window.scrollY > 300);

}

window.addEventListener("scroll", updateBackToTop);

updateBackToTop();

backToTop.addEventListener("click", function () {

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
    });

});


// =====================================
// 6. AUTOMATIC COPYRIGHT YEAR
// =====================================

const currentYear = new Date().getFullYear();

document.getElementById("year").textContent = currentYear;
