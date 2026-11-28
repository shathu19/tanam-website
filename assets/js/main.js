// TANAM.CH — zentrale Interaktionen

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".menu");
  const nav = document.querySelector("nav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => nav.classList.remove("open"));
    });
  }

  document.querySelectorAll(".legal .year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
