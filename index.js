// ==============================
// Portfolio Toggle (Website / YouTube)
// ==============================
const websiteBtn = document.getElementById("website-btn");
const youtubeBtn = document.getElementById("youtube-btn");
const projectsContainer = document.getElementById("projects-container");
const youtubeContainer = document.getElementById("youtube-container");

websiteBtn.addEventListener("click", () => {
  projectsContainer.style.display = "grid";
  youtubeContainer.style.display = "none";

  // Button active state
  websiteBtn.classList.add("active");
  youtubeBtn.classList.remove("active");
});

youtubeBtn.addEventListener("click", () => {
  projectsContainer.style.display = "none";
  youtubeContainer.style.display = "grid";

  // Button active state
  youtubeBtn.classList.add("active");
  websiteBtn.classList.remove("active");

  // Animate videos on reveal
  const videos = youtubeContainer.querySelectorAll(".video-wrapper");
  videos.forEach((video, index) => {
    setTimeout(() => video.classList.add("show"), index * 200);
  });
});

// ==============================
// Hamburger Mobile Navigation Toggle
// ==============================
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".navbar-lists");
const navLinks = document.querySelectorAll(".nav-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close menu and smooth scroll when clicking a nav link
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    // Close menu
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");

    // Smooth scroll
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ==============================
// Reveal YouTube videos on scroll
// ==============================
const videos = document.querySelectorAll(".video-wrapper");

const revealVideos = () => {
  const windowHeight = window.innerHeight;
  videos.forEach((video) => {
    const videoTop = video.getBoundingClientRect().top;
    if (videoTop < windowHeight - 100) {
      video.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealVideos);
window.addEventListener("load", revealVideos);

// ==============================
// Scroll to top button
// ==============================
const heroSection = document.querySelector(".section-hero");
const footerElem = document.querySelector("#footer");

// Create scroll button
const scrollElement = document.createElement("div");
scrollElement.classList.add("scrollTop-style");
scrollElement.innerHTML = `<span class="scroll-top" aria-label="Scroll to top" role="button" tabindex="0">🔝</span>`;
footerElem.after(scrollElement);

const scrollTop = () => {
  heroSection.scrollIntoView({ behavior: "smooth" });
};

// Click + keyboard accessibility
scrollElement.addEventListener("click", scrollTop);
scrollElement.addEventListener("keypress", (e) => {
  if (e.key === "Enter" || e.key === " ") scrollTop();
});

const form = document.querySelector(".contact-main form");
const popup = document.getElementById("form-popup");
const closePopup = document.querySelector(".close-popup");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // prevent actual form submission

  // Optionally, you can validate fields here
  // Show popup
  popup.classList.add("show");

  // Hide popup after 3 seconds automatically
  setTimeout(() => {
    popup.classList.remove("show");
    form.reset(); // reset the form after success
  }, 3000);
});

// Close popup on click
closePopup.addEventListener("click", () => {
  popup.classList.remove("show");
});
