/**
 * Uncle K Confectionary - Main Application Script
 * Handles single-page navigation, scroll interactions, GSAP animations,
 * category filtering, lightbox, FAQ accordion, and form submissions.
 */

// ─── PAGE NAVIGATION ───
function showPage(name) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));

  const targetPage = document.getElementById("page-" + name);
  if (targetPage) {
    targetPage.classList.add("active");
  }

  document
    .querySelectorAll('.nav-links a[id^="nav-"]')
    .forEach((a) => a.classList.remove("active"));

  const navEl = document.getElementById("nav-" + name);
  if (navEl) {
    navEl.classList.add("active");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
  initAnimations();
}

function toggleMobileMenu() {
  const mobileMenu = document.querySelector(".mobile-menu");
  const hamburger = document.querySelector(".nav-hamburger");
  if (!mobileMenu) return;

  const isOpen = mobileMenu.classList.contains("open");
  if (isOpen) {
    closeMobile();
  } else {
    mobileMenu.classList.add("open");
    if (hamburger) {
      hamburger.classList.add("active");
      hamburger.setAttribute("aria-label", "Close menu");
      hamburger.setAttribute("aria-expanded", "true");
    }
    document.body.style.overflow = "hidden";
  }
}

function closeMobile() {
  const mobileMenu = document.querySelector(".mobile-menu");
  const hamburger = document.querySelector(".nav-hamburger");
  if (mobileMenu) {
    mobileMenu.classList.remove("open");
  }
  if (hamburger) {
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-label", "Open menu");
    hamburger.setAttribute("aria-expanded", "false");
  }
  document.body.style.overflow = "";
}

// Global escape key to close mobile menu
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeMobile();
  }
});

// ─── SCROLL HEADER ───
window.addEventListener("scroll", function () {
  const h = document.getElementById("site-header");
  if (h) {
    h.classList.toggle("scrolled", window.scrollY > 50);
  }
});

// ─── GSAP SCROLL ANIMATIONS ───
let heroTween = null;

function playHeroAnimation() {
  if (typeof gsap === "undefined") return;
  const heroItems = document.querySelectorAll("#hero .hero-content > *");
  if (!heroItems || heroItems.length === 0) return;

  // Kill existing hero tween and reset items immediately to clean starting state
  if (heroTween) {
    heroTween.kill();
  }
  gsap.killTweensOf(heroItems);

  // Set initial visible state first so it never gets stuck or invisible
  gsap.set(heroItems, { opacity: 1, y: 0 });

  // Only animate if page-home is actually active
  const homePage = document.getElementById("page-home");
  if (homePage && homePage.classList.contains("active")) {
    heroTween = gsap.fromTo(
      heroItems,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        delay: 0.1,
        overwrite: "auto",
        clearProps: "opacity,transform",
      }
    );
  }
}

function initAnimations() {
  if (typeof gsap === "undefined") return;
  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Animate scroll fade-ups
  document.querySelectorAll(".fade-up").forEach((el) => {
    if (typeof ScrollTrigger !== "undefined") {
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        onEnter: () =>
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
          }),
      });
    }
    if (el.getBoundingClientRect().top < window.innerHeight * 0.88) {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
      });
    }
  });

  playHeroAnimation();
}

window.addEventListener("load", initAnimations);

// ─── MENU FILTER ───
function filterMenu(cat, btn) {
  document
    .querySelectorAll(".menu-filters .filter-btn")
    .forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  document.querySelectorAll(".menu-section").forEach((s) => {
    if (cat === "all" || s.dataset.cat === cat) {
      s.style.display = "";
    } else {
      s.style.display = "none";
    }
  });
}

// ─── GALLERY FILTER ───
function filterGallery(cat, btn) {
  document
    .querySelectorAll(".gallery-filters .filter-btn")
    .forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  document
    .querySelectorAll("#gallery-grid .gallery-item")
    .forEach((item) => {
      if (cat === "all" || item.dataset.cat === cat) {
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });
}

// ─── FAQ ACCORDION ───
function toggleFaq(btn) {
  const item = btn.closest(".faq-item");
  if (!item) return;
  const isOpen = item.classList.contains("open");

  document
    .querySelectorAll(".faq-item")
    .forEach((i) => i.classList.remove("open"));

  if (!isOpen) item.classList.add("open");
  btn.setAttribute("aria-expanded", !isOpen);
}

// ─── GALLERY LIGHTBOX ───
function openLightbox(el) {
  const img = el.querySelector("img");
  const lightboxImg = document.getElementById("lightbox-img");
  const videoWrap = document.getElementById("lightbox-video-container");
  const videoEl = document.getElementById("lightbox-video");
  const lightbox = document.getElementById("lightbox");
  if (!img || !lightboxImg || !lightbox) return;

  // Hide video, show image
  if (videoEl) {
    videoEl.pause();
    videoEl.currentTime = 0;
  }
  if (videoWrap) videoWrap.style.display = "none";

  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt || "Gallery image";
  lightboxImg.style.display = "block";

  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function openVideoLightbox(el) {
  const videoUrl = el.getAttribute("data-video");
  const videoTitle = el.getAttribute("data-title") || "Uncle K Reel";
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const videoWrap = document.getElementById("lightbox-video-container");
  const videoEl = document.getElementById("lightbox-video");
  const caption = document.getElementById("lightbox-video-caption");

  if (!lightbox || !videoWrap || !videoEl) return;

  // Hide static image, show video player
  if (lightboxImg) lightboxImg.style.display = "none";
  videoWrap.style.display = "block";

  if (caption) caption.textContent = videoTitle;

  videoEl.src = videoUrl;
  videoEl.load();

  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";

  videoEl.play().catch(() => {
    // Autoplay policy fallback: user can tap play button
  });
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  const videoEl = document.getElementById("lightbox-video");
  const lightboxImg = document.getElementById("lightbox-img");
  const videoWrap = document.getElementById("lightbox-video-container");

  if (videoEl) {
    videoEl.pause();
    videoEl.removeAttribute("src");
    videoEl.load();
  }
  if (videoWrap) videoWrap.style.display = "none";
  if (lightboxImg) {
    lightboxImg.style.display = "none";
    lightboxImg.src = "";
  }

  if (lightbox) {
    lightbox.classList.remove("open");
  }
  document.body.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", function () {
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === this || e.target.classList.contains("lightbox-content-wrap")) {
        closeLightbox();
      }
    });
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeLightbox();
});

// ─── FORM SUBMISSION FEEDBACK ───
function formSuccess(btn) {
  if (!btn) return;
  const orig = btn.textContent;
  btn.textContent = "✓ Message Sent! We'll be in touch soon.";
  btn.style.background = "#22c55e";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = orig;
    btn.style.background = "";
    btn.disabled = false;
  }, 4000);
}

// Expose functions globally for inline onclick handlers
window.showPage = showPage;
window.closeMobile = closeMobile;
window.initAnimations = initAnimations;
window.filterMenu = filterMenu;
window.filterGallery = filterGallery;
window.toggleFaq = toggleFaq;
window.openLightbox = openLightbox;
window.openVideoLightbox = openVideoLightbox;
window.closeLightbox = closeLightbox;
window.formSuccess = formSuccess;
