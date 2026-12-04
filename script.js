
/* =========================================
   BHOLENATH RESTAURANT
   Website JavaScript
   ========================================= */

// WhatsApp number (India country code +91)
const WHATSAPP_NUMBER = "918757223611";


// 1. MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
        const isOpen = nav.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    document.querySelectorAll(".nav a").forEach(function (link) {
        link.addEventListener("click", function () {
            nav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// 2. MENU CATEGORY FILTER
const filterButtons = document.querySelectorAll(".filter");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        const category = button.dataset.filter;

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        menuCards.forEach(function (card) {
            if (
                category === "all" ||
                card.dataset.category === category
            ) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }
        });

    });
});


// 3. SET MINIMUM BOOKING DATE
const bookingDate = document.getElementById("booking-date");

if (bookingDate) {
    const today = new Date();

    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    bookingDate.min = localDate;
}


// 4. WHATSAPP TABLE RESERVATION
const bookingForm = document.getElementById("booking-form");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!bookingForm.reportValidity()) {
            return;
        }

        const name = document.getElementById("guest-name").value.trim();
        const phone = document.getElementById("guest-phone").value.trim();
        const guests = document.getElementById("guest-count").value;
        const date = document.getElementById("booking-date").value;
        const time = document.getElementById("booking-time").value;
        const note = document.getElementById("booking-note").value.trim();

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        const message =
            "Hello Bholenath Restaurant!\n\n" +
            "I would like to book a table.\n\n" +
            "Name: " + name + "\n" +
            "Phone: " + phone + "\n" +
            "Number of Guests: " + guests + "\n" +
            "Booking Date: " + date + "\n" +
            "Preferred Time: " + time + "\n" +
            "Special Request: " + (note || "None") + "\n\n" +
            "Restaurant: Bholenath Restaurant\n" +
            "Location: Mohania, Kaimur, Bihar";

        const whatsappURL =
            "https://wa.me/" +
            WHATSAPP_NUMBER +
            "?text=" +
            encodeURIComponent(message);

        const messageBox = document.getElementById("form-message");

        if (messageBox) {
            messageBox.textContent =
                "Opening WhatsApp. Your booking will be confirmed after the restaurant replies.";
        }

        window.open(whatsappURL, "_blank");
    });
}


// 5. WHATSAPP ENQUIRY BUTTONS
document.querySelectorAll(".whatsapp-float").forEach(function (button) {
    button.addEventListener("click", function () {
        // The button's own WhatsApp link is used.
    });
});


// 6. AUTOMATIC COPYRIGHT YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 7. SMOOTH SCROLLING
document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetID = link.getAttribute("href");

        if (targetID === "#") {
            return;
        }

        const target = document.querySelector(targetID);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


// 8. BACK TO TOP SUPPORT
window.addEventListener("load", function () {
    console.log("Bholenath Restaurant website loaded successfully!");
});
          
