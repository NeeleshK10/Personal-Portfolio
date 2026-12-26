const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

function closeMenu() {
  if (!menuToggle || !navMenu) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navMenu.classList.remove("is-open");
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navMenu.classList.toggle("is-open", !isOpen);
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("is-open") &&
      event.target instanceof Node &&
      !navMenu.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

const toolboxBoard = document.querySelector(".toolbox-board");
const toolboxSwap = document.querySelector(".toolbox-swap");
const analyticsTools = toolboxBoard?.querySelector('[data-tool-group="analytics"]');
const otherTools = toolboxBoard?.querySelector('[data-tool-group="other"]');

if (toolboxBoard && toolboxSwap && analyticsTools && otherTools) {
  let analyticsFirst = true;

  toolboxSwap.addEventListener("click", () => {
    analyticsFirst = !analyticsFirst;
    toolboxBoard.append(
      ...(analyticsFirst ? [analyticsTools, otherTools] : [otherTools, analyticsTools]),
    );
    toolboxSwap.setAttribute("aria-pressed", String(!analyticsFirst));
  });
}

document.documentElement.classList.add("js-enabled");

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
