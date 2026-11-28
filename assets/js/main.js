// TANAM.CH — zentrale Interaktionen

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Menü schliessen, wenn ein Link angeklickt wird (mobil)
    links.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Aktuelle Seite in der Navigation markieren
  const current = window.location.pathname.replace(/index\.html$/, "");
  document.querySelectorAll(".nav__links a").forEach((link) => {
    const href = link.getAttribute("href").replace(/index\.html$/, "");
    if (href === current || (href !== "/" && current.endsWith(href))) {
      link.setAttribute("aria-current", "page");
    }
  });
});
