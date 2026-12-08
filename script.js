
// =========================
// MOBILE NAVBAR
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});


// Close navbar after clicking a link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("active");

        const icon = menuToggle.querySelector("i");
        icon.classList.replace("fa-xmark", "fa-bars");
    });

});


// =========================
// MENU FILTER
// =========================

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        menuCards.forEach(function (card) {

            const category = card.getAttribute("data-category");

            if (filterValue === "all" || filterValue === category) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });

});


// =========================
// ORDER BUTTONS
// =========================

const orderButtons = document.querySelectorAll(".order-btn");
const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2500);

}

orderButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const itemName = button.getAttribute("data-name");

        showToast(itemName + " added to your order!");

    });

});


// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    showToast("Thank you! Your message has been received.");

    contactForm.reset();

});


// =========================
// NEWSLETTER FORM
// =========================

const newsletterForm = document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    showToast("Thank you for subscribing!");

    newsletterForm.reset();

});


// =========================
// BACK TO TOP
// =========================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =========================
// NAVBAR SCROLL
// =========================

window.addEventListener("scroll", function () {

    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
        header.style.background = "rgba(5, 5, 5, 0.98)";
    } else {
        header.style.background = "rgba(10, 10, 10, 0.96)";
    }

});
