"use strict";

// Indiquez le numéro WhatsApp de la boutique au format international, par exemple +212 suivi de neuf chiffres.
const numeroWhatsApp = "+212660665952";

const messageAccueil = "Salam Pâtisserie Yassmine ! Marhba bikoum, j’aimerais avoir des renseignements sur vos créations. Merci !";
const numero = numeroWhatsApp.toString().replace(/[^\d]/g, "");

document.querySelectorAll("[data-whatsapp]").forEach((lien) => {
  const { product, price } = lien.dataset;
  const message = product
    ? `Salam Pâtisserie Yassmine ! Je voudrais commander ${product} (${price} DH). Merci de me confirmer la disponibilité.`
    : messageAccueil;
  lien.href = `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;
});

const menu = document.querySelector("#navigation");
const menuButton = document.querySelector(".mobile-toggle");
const navLinks = [...menu.querySelectorAll("a")];
const mobileViewport = matchMedia("(max-width: 800px)");

function setMenuOpen(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("is-open", open);
}

function updateMenu() {
  menuButton.hidden = !mobileViewport.matches;
  setMenuOpen(false);
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") === "false");
});

mobileViewport.addEventListener("change", updateMenu);
updateMenu();

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

const sections = navLinks.map((lien) => document.querySelector(lien.getAttribute("href")));
let scheduled = false;

function updateCurrentSection() {
  const readingLine = Math.min(window.innerHeight * 0.35, 220);
  let current = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= readingLine) current = index;
  });

  // Le dernier bloc peut être plus court que la hauteur de l’écran.
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    current = sections.length - 1;
  }

  navLinks.forEach((lien, index) => {
    if (index === current) lien.setAttribute("aria-current", "location");
    else lien.removeAttribute("aria-current");
  });
  scheduled = false;
}

function scheduleCurrentSection() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(updateCurrentSection);
  }
}

window.addEventListener("scroll", scheduleCurrentSection, { passive: true });
window.addEventListener("resize", scheduleCurrentSection);
window.addEventListener("load", scheduleCurrentSection);
scheduleCurrentSection();
