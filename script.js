// Theme toggle (persisted in localStorage under "theme-choice").
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme-choice", next);
  } catch (e) {
    // localStorage can be blocked; the toggle still works for this page view.
  }
});

// Mobile menu.
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");

function closeMenu() {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Scroll progress bar + header shadow.
const progressBar = document.getElementById("scroll-progress");
const header = document.getElementById("site-header");

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  progressBar.style.transform = `scaleX(${progress})`;
  header.classList.toggle("scrolled", window.scrollY > 8);
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Demo videos: play while visible, click (or Enter/Space) to pause/play.
const videos = document.querySelectorAll(".demo-video");

videos.forEach((video) => {
  const toggle = () => {
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  video.addEventListener("click", toggle);
  video.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  });
});

if ("IntersectionObserver" in window && !reducedMotion && videos.length > 0) {
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      });
    },
    { threshold: 0.35 }
  );

  videos.forEach((video) => videoObserver.observe(video));
}

// Reveal sections on scroll.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
