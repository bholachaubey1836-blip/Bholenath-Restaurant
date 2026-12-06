
/* =========================================
   BHOLENATH RESTAURANT
   Improved Website JavaScript
   ========================================= */

// WhatsApp number with India country code
const WHATSAPP_NUMBER = "918757223611";

// =========================================
// 1. MOBILE NAVIGATION
// =========================================

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open menu");
        });
    });
}

// =========================================
// 2. MENU CATEGORY FILTER
// =========================================

const filterButtons = document.querySelectorAll("[data-filter]");
const menuItems = document.querySelectorAll("[data-category]");

filterButtons.forEach(button => {
    const isActive = button.classList.contains("active");
    button.setAttribute("aria-pressed", String(isActive));

    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(item => {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        menuItems.forEach(item => {
            const category = item.dataset.category;
            const shouldShow =
                selectedCategory === "all" ||
                category === selectedCategory;

            item.classList.toggle("hidden", !shouldShow);
        });
    });
});

// =========================================
// 3. BOOKING DATE MINIMUM
// =========================================

const bookingDate = document.getElementById("booking-date");

function getLocalDateString() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

if (bookingDate) {
    bookingDate.min = getLocalDateString();
}

// =========================================
// 4. RESTAURANT BOOKING FORM
// =========================================

const bookingForm = document.getElementById("booking-form");
const formMessage = document.getElementById("form-message");

if (bookingForm && formMessage) {
    bookingForm.addEventListener("submit", event => {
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

        // Name validation
        if (!name || name.length > 60) {
            formMessage.textContent =
                "Please enter a valid name (maximum 60 characters).";
            return;
        }

        // Indian mobile number validation
        if (!/^[0-9]{10}$/.test(phone)) {
            formMessage.textContent =
                "Please enter a valid 10-digit mobile number.";
            return;
        }

        // Guest count validation
        const guestNumber = Number(guests);

        if (!Number.isInteger(guestNumber) ||
            guestNumber < 1 ||
            guestNumber > 30) {
            formMessage.textContent =
                "Please select a valid number of guests.";
            return;
        }

        // Date validation
        if (!date || date < getLocalDateString()) {
            formMessage.textContent =
                "Please select today or a future date.";
            return;
        }

        // Note length validation
        if (note.length > 300) {
            formMessage.textContent =
                "Special requests must be 300 characters or fewer.";
            return;
        }

        if (!time) {
            formMessage.textContent =
                "Please select a booking time.";
            return;
        }

        // Prepare WhatsApp booking message
        const message = `
Hello Bholenath Restaurant!

I would like to request a table booking.

Name: ${name}
Phone: ${phone}
Number of Guests: ${guestNumber}
Date: ${date}
Time: ${time}
Special Request: ${note || "None"}

Please confirm my booking.
Thank you!
        `.trim();

        const whatsappURL =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        // Open WhatsApp
        const whatsappWindow = window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

        formMessage.textContent =
            "Your WhatsApp booking message is ready. Please send it to request confirmation.";

        // Fallback if browser blocks the new tab
        if (!whatsappWindow) {
            const link = document.createElement("a");

            link.href = whatsappURL;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Tap here to open WhatsApp";

            formMessage.appendChild(document.createTextNode(" "));
            formMessage.appendChild(link);
        }
    });
}

// =========================================
// 5. FOOTER COPYRIGHT YEAR
// =========================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// =========================================
// 6. SMOOTH SCROLLING
// =========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
        const targetID = link.getAttribute("href");

        if (!targetID || targetID === "#") {
            return;
        }

        const target = document.getElementById(targetID.slice(1));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// =========================================
// 7. WEBSITE READY
// =========================================

console.log("Bholenath Restaurant website JavaScript loaded successfully.");
