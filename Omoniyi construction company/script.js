// ===== Smooth Scroll to Contact Section =====
function scrollToContact() {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

// ===== Fade & Slide Animations on Scroll =====
const observerOptions = { threshold: 0.2 };
const fadeInElements = document.querySelectorAll(
  ".service-card, .about, .testimonial-card, .contact-form, .contact-info"
);

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeSlideUp 1s ease forwards";
      entry.target.style.opacity = "1";
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

fadeInElements.forEach((el) => {
  el.style.opacity = 0;
  observer.observe(el);
});

// ===== Staggered Reveal for Services & Testimonials =====
const staggerElements = document.querySelectorAll(".service-card, .testimonial-card");
staggerElements.forEach((el, index) => {
  el.style.transitionDelay = `${index * 0.2}s`;
});

// ===== Navbar Scroll Shadow Effect =====
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
  } else {
    nav.style.boxShadow = "none";
  }
});

// ===== Contact Form Submit Effect =====
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const button = form.querySelector("button");
    button.textContent = "Sending...";
    button.disabled = true;

    setTimeout(() => {
      alert("✅ Thank you! Your message has been sent successfully.");
      button.textContent = "Send Message";
      button.disabled = false;
      form.reset();
    }, 1000);
  });
}

// ===== Mobile Menu Toggle =====
const menuToggle = document.createElement("div");
menuToggle.classList.add("menu-toggle");
menuToggle.innerHTML = `
  <span></span>
  <span></span>
  <span></span>
`;
document.querySelector(".nav-content").appendChild(menuToggle);

menuToggle.addEventListener("click", () => {
  const navLinks = document.querySelector(".nav-links");
  navLinks.classList.toggle("active");
  menuToggle.classList.toggle("open");
});

// ===== Parallax Hero Background Effect =====
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  const scrollPos = window.scrollY;
  if (hero) {
    hero.style.backgroundPositionY = `${scrollPos * 0.4}px`;
  }
});
