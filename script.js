
const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const sideMenu = document.getElementById("side-menu");
const menuOverlay = document.getElementById("menuOverlay");
const welcomeBanner = document.getElementById("welcomeBanner");

// OPEN MENU
function openMenu() {
  if (!sideMenu) return;

  sideMenu.classList.add("open");
  menuOverlay.classList.add("visible");
  menuToggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

// CLOSE MENU
function closeMenu() {
  if (!sideMenu) return;

  sideMenu.classList.remove("open");
  menuOverlay.classList.remove("visible");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

if (menuToggle) menuToggle.addEventListener("click", openMenu);
if (menuClose) menuClose.addEventListener("click", closeMenu);
if (menuOverlay) menuOverlay.addEventListener("click", closeMenu);

if (sideMenu) {
  sideMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

// WELCOME BANNER
function updateWelcomeBanner() {
  if (!welcomeBanner) return;

  welcomeBanner.classList.toggle("hidden", window.scrollY > 80);
}

window.addEventListener("scroll", updateWelcomeBanner);
updateWelcomeBanner();

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);

    const subject = encodeURIComponent("New BDS Website Inquiry");

    const body = encodeURIComponent(
      `First Name: ${formData.get("First Name")}\n` +
      `Last Name: ${formData.get("Last Name")}\n` +
      `Email: ${formData.get("Email Address")}\n` +
      `Phone: ${formData.get("Phone Number") || "Not provided"}\n\n` +
      `Project Details:\n${formData.get("Project Details")}`
    );

    window.location.href =
      `mailto:blackdiamondstudios0@gmail.com?subject=${subject}&body=${body}`;
  });
}
