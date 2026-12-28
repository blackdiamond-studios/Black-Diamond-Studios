
const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const sideMenu = document.getElementById("side-menu");
const menuOverlay = document.getElementById("menuOverlay");
const welcomeBanner = document.getElementById("welcomeBanner");

function openMenu() {
  if (!sideMenu) return;

  sideMenu.classList.add("open");
  menuOverlay.classList.add("visible");
  menuToggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeMenu() {
  if (!sideMenu) return;

  sideMenu.classList.remove("open");
  menuOverlay.classList.remove("visible");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

if (menuToggle) {
  menuToggle.addEventListener("click", openMenu);
}

if (menuClose) {
  menuClose.addEventListener("click", closeMenu);
}

if (menuOverlay) {
  menuOverlay.addEventListener("click", closeMenu);
}

if (sideMenu) {
  sideMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

// Fade the welcome banner as the visitor scrolls.
function updateWelcomeBanner() {
  if (!welcomeBanner) return;

  if (window.scrollY > 80) {
    welcomeBanner.classList.add("hidden");
  } else {
    welcomeBanner.classList.remove("hidden");
  }
}

window.addEventListener("scroll", updateWelcomeBanner);
updateWelcomeBanner();
