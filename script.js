// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 2. Live Open/Closed Studio Status & Today Highlight
(function updateStudioStatus() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 2 = Tue, 4 = Thu, 6 = Sat
  const hour = now.getHours() + now.getMinutes() / 60;
  const badge = document.getElementById("liveStatus");

  const todayRow = document.querySelector(`.hours-table tr[data-day="${day}"]`);
  if (todayRow) {
    todayRow.classList.add("today");
  }

  let isOpen = false;
  if ((day === 2 || day === 4) && hour >= 15 && hour < 21) {
    isOpen = true;
  } else if ((day === 6 || day === 0) && hour >= 9 && hour < 18) {
    isOpen = true;
  }

  if (badge) {
    badge.textContent = isOpen ? "Open Now" : "Currently Closed";
    if (isOpen) badge.classList.add("open");
  }
})();

// 3. Gallery Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    galleryItems.forEach((item) => {
      const match = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("hidden", !match);
    });
  });
});

// 4. Gallery Lightbox Preview
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    const caption = item.querySelector("figcaption");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption ? caption.textContent : "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});

// 5. Trial Class Inquiry Form -> Pre-filled WhatsApp Message
const trialForm = document.getElementById("trialForm");
const formFeedback = document.getElementById("formFeedback");

trialForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const age = document.getElementById("studentAge").value;
  const course = document.getElementById("courseSelect").value;
  const format = document.getElementById("formatSelect").value;
  const notes = document.getElementById("notes").value.trim();

  let message = `Hello Taposh Bera Dance Academy, I would like to inquire about a trial class.\n` +
    `• Name: ${name}\n` +
    `• Age Group: ${age}\n` +
    `• Course: ${course}\n` +
    `• Format: ${format}`;

  if (notes) {
    message += `\n• Notes: ${notes}`;
  }

  const whatsappUrl = `https://wa.me/919873996585?text=${encodeURIComponent(message)}`;
  formFeedback.textContent = "Opening WhatsApp with your trial class inquiry...";
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});