/* ===========================
   script.js – Flavored Coffee
=========================== */

"use strict";

// ===== NAVBAR =====
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
  updateActiveNav();
});

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const spans = hamburger.querySelectorAll("span");
  hamburger.classList.toggle("active");
  if (navLinks.classList.contains("open")) {
    spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
  } else {
    spans[0].style.transform = "";
    spans[1].style.opacity = "";
    spans[2].style.transform = "";
  }
});

// Close nav on link click
navLinks.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    const spans = hamburger.querySelectorAll("span");
    spans[0].style.transform = "";
    spans[1].style.opacity = "";
    spans[2].style.transform = "";
  });
});

// Active nav link on scroll
function updateActiveNav() {
  const sections = ["hero", "products", "about", "reservation"];
  const links = navLinks.querySelectorAll(".nav-link");
  let current = "";

  sections.forEach((id) => {
    const section = document.getElementById(id);
    if (section) {
      const top = section.getBoundingClientRect().top;
      if (top <= 120) current = id;
    }
  });

  links.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

// ===== SCROLL REVEAL =====
const fadeEls = document.querySelectorAll(".fade-up");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
);

fadeEls.forEach((el) => revealObserver.observe(el));

// ===== RIPPLE EFFECT =====
document.querySelectorAll(".ripple").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const size = Math.max(rect.width, rect.height) * 2;

    const wave = document.createElement("span");
    wave.classList.add("ripple-wave");
    wave.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x - size / 2}px;
      top: ${y - size / 2}px;
    `;
    this.appendChild(wave);
    setTimeout(() => wave.remove(), 700);
  });
});

// ===== FAVORITE BUTTONS =====
document.querySelectorAll(".fav-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    this.classList.toggle("active");
    if (this.classList.contains("active")) {
      this.textContent = "♥";
      this.style.color = "#e53935";
      bounceAnim(this);
    } else {
      this.textContent = "♡";
      this.style.color = "";
    }
  });
});

function bounceAnim(el) {
  el.style.transform = "scale(1.35)";
  setTimeout(() => {
    el.style.transform = "scale(0.9)";
    setTimeout(() => {
      el.style.transform = "scale(1.1)";
      setTimeout(() => {
        el.style.transform = "";
      }, 100);
    }, 100);
  }, 100);
}

// ===== CART BUTTON FEEDBACK =====
document.querySelectorAll(".cart-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const original = this.innerHTML;
    this.innerHTML = "✓ Added!";
    this.style.background = "#2e7d32";
    this.disabled = true;
    setTimeout(() => {
      this.innerHTML = original;
      this.style.background = "";
      this.disabled = false;
    }, 1800);
  });
});

// ===== SMOOTH SCROLL (for older browsers) =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offsetTop =
        target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  });
});

// ===== CATEGORY ICON CLICK EFFECT =====
document.querySelectorAll(".cat-item").forEach((item) => {
  item.addEventListener("click", function () {
    document
      .querySelectorAll(".cat-item")
      .forEach((i) => i.classList.remove("selected"));
    this.classList.add("selected");
  });
});

// ===== APP BOTTOM NAV INTERACTION =====
document.querySelectorAll(".app-nav-ico").forEach((ico) => {
  ico.addEventListener("click", function () {
    document
      .querySelectorAll(".app-nav-ico")
      .forEach((i) => i.classList.remove("active"));
    this.classList.add("active");
  });
});

document.querySelectorAll(".app-mini-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    document
      .querySelectorAll(".app-mini-btn")
      .forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
  });
});

// ===== INITIAL TRIGGER (already-visible elements) =====
window.dispatchEvent(new Event("scroll"));
