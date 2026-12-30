// Add the store's WhatsApp number with country code.
// For India, use 91 followed by the 10-digit number.
// Leave empty for the demo.

const STORE_WHATSAPP = "";

// Hero Slider

const slides = [
  {
    title: "A little warmth<br>for <em>every room.</em>",

    description:
      "Discover thoughtfully selected decor, lighting and furniture to make your home feel truly yours.",

    image: "assets/hero.jpg",

    alt: "Beautiful sunlit living room",

    caption: "The living room edit"
  },

  {
    title: "Spaces with<br><em>character.</em>",

    description:
      "Bring a personal touch to your rooms with pieces chosen for everyday living.",

    image: "assets/room.jpg",

    alt: "Neutral living room with woven decor",

    caption: "The neutral spaces edit"
  },

  {
    title: "Comfort meets<br><em>style.</em>",

    description:
      "Explore warm textures and inviting furniture for the spaces you love most.",

    image: "assets/interior.jpg",

    alt: "Warm living room interior",

    caption: "The warm interiors edit"
  }
];

// Product Categories

const categories = {
  "Lighting": {
    image: "assets/lighting.jpg",

    description:
      "Explore table lamps, floor lamps and ambient lighting to bring a warm glow to your space."
  },

  "Vases & accents": {
    image: "assets/vase.jpg",

    description:
      "Discover decorative vases and tabletop accents to style shelves, consoles and side tables."
  },

  "Living room": {
    image: "assets/sofa.jpg",

    description:
      "Explore comfortable seating and statement furniture for your living room."
  },

  "Accent chairs": {
    image: "assets/chair.jpg",

    description:
      "Find a distinctive chair for a reading corner, bedroom or living space."
  }
};

// Variables

let currentSlide = 0;
let selectedCategory = "";

const byId = (id) => document.getElementById(id);

const detailDialog = byId("detail-dialog");
const enquiryDialog = byId("enquiry-dialog");

// Change Hero Slide

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  const slide = slides[currentSlide];

  byId("hero-title").innerHTML = slide.title;

  byId("hero-description").textContent =
    slide.description;

  byId("hero-image").src = slide.image;

  byId("hero-image").alt = slide.alt;

  byId("hero-caption").textContent = slide.caption;

  const current = String(currentSlide + 1).padStart(2, "0");

  const total = String(slides.length).padStart(2, "0");

  byId("slide-count").textContent =
    current + " / " + total;
}

// Next Slide

byId("next").addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

// Previous Slide

byId("previous").addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

// WhatsApp Enquiry

function updateWhatsAppLink() {
  const recipient = STORE_WHATSAPP.replace(/\D/g, "");

  const message = byId("message").value;

  byId("whatsapp-link").href =
    "https://wa.me/" +
    recipient +
    "?text=" +
    encodeURIComponent(message);
}

function openEnquiry(topic) {
  if (detailDialog.open) {
    detailDialog.close();
  }

  byId("message").value =
    "Hello Aangan Home! I would like to enquire about " +
    topic +
    ". Please share the details.";

  updateWhatsAppLink();

  enquiryDialog.showModal();
}

// Category Popup

document.querySelectorAll("[data-category]")
  .forEach((card) => {

    card.addEventListener("click", () => {

      selectedCategory = card.dataset.category;

      const category = categories[selectedCategory];

      byId("detail-title").textContent =
        selectedCategory;

      byId("detail-description").textContent =
        category.description;

      byId("detail-image").src =
        category.image;

      byId("detail-image").alt =
        card.querySelector("img").alt;

      detailDialog.showModal();

    });

  });

// Enquire About Selected Category

byId("detail-enquire").addEventListener("click", () => {
  openEnquiry(selectedCategory);
});

// General Enquiry Buttons

document.querySelectorAll("[data-enquire]")
  .forEach((button) => {

    button.addEventListener("click", () => {
      openEnquiry(button.dataset.enquire);
    });

  });

// Update WhatsApp Message

byId("message").addEventListener("input", () => {
  updateWhatsAppLink();
});

// Close Popups

document.querySelectorAll("dialog")
  .forEach((dialog) => {

    dialog.querySelector(".close-dialog")
      .addEventListener("click", () => {
        dialog.close();
      });

    dialog.addEventListener("click", (event) => {

      if (event.target === dialog) {

        const rect = dialog.getBoundingClientRect();

        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        ) {
          dialog.close();
        }

      }

    });

  });

// Mobile Navigation

const menuToggle = document.querySelector(".menu-toggle");

const navigation = byId("navigation");

function closeMenu() {
  navigation.classList.remove("open");

  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.setAttribute("aria-label", "Open navigation");
}

menuToggle.addEventListener("click", () => {

  const isOpen = navigation.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

});

// Close Menu After Clicking a Link

navigation.querySelectorAll("a, button")
  .forEach((item) => {

    item.addEventListener("click", closeMenu);

  });

// Automatic Footer Year

byId("year").textContent = new Date().getFullYear();