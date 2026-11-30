// 1. Mobile Navigation Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const navList = document.getElementById("nav-list");

if (menuToggle && navList) {
    menuToggle.addEventListener("click", function () {
        navList.classList.toggle("open");
    });
}

// 2. Gallery Category Filter on Home Page
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryCards = document.querySelectorAll(".gallery-card");

if (filterButtons.length > 0 && galleryCards.length > 0) {
    for (let i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener("click", function (e) {
            for (let j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove("active");
            }
            e.currentTarget.classList.add("active");

            const selectedCategory = e.currentTarget.getAttribute("data-category");

            for (let k = 0; k < galleryCards.length; k++) {
                const cardCategory = galleryCards[k].getAttribute("data-category");
                if (selectedCategory === "all" || cardCategory === selectedCategory) {
                    galleryCards[k].classList.remove("hidden");
                } else {
                    galleryCards[k].classList.add("hidden");
                }
            }
        });
    }
}

// 3. Trial Inquiry Form Check on Contact Page
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", function () {
        const nameInput = document.getElementById("student-name");
        const ageInput = document.getElementById("student-age");
        const studentName = nameInput.value.trim();
        const studentAge = parseInt(ageInput.value, 10);

        if (studentName.length < 2 || studentAge < 5) {
            formMessage.textContent = "Please enter a valid name and an age of 5 or above.";
        } else {
            formMessage.textContent = "Thank you, " + studentName + "! Opening your email client to send your inquiry.";
        }
    });
}