const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

document.documentElement.classList.add("js");

function setMenuOpen(isOpen) {
  menuButton.setAttribute("aria-expanded", String(isOpen));
  navigation.classList.toggle("is-open", isOpen);
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

// Return focus to the menu button when it is dismissed with Escape.
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuButton.getAttribute("aria-expanded") === "true"
  ) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

// Content remains visible when reduced motion is requested or the API is unavailable.
if (
  "IntersectionObserver" in window &&
  window.matchMedia("(prefers-reduced-motion: no-preference)").matches
) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("reveal-in");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.1 },
  );

  const revealTargets = [
    ".hero-copy",
    ".hero-visual",
    ".section-heading",
    ".coverage-card",
    ".contractors-copy",
    ".contractors-image",
    ".carrier-list-wrap",
    ".carrier-help",
    ".about-art",
    ".about-copy",
    ".questions-intro",
    ".question-list",
    ".contact-panel",
    ".location",
    ".footer-main",
  ];

  document.querySelectorAll(revealTargets.join(", ")).forEach((element) => {
    revealObserver.observe(element);
  });
}
