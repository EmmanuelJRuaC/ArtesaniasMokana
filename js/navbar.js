const navbar = document.getElementById("navbar");
const navbarContainer = document.getElementById("navbar-container");

window.addEventListener("scroll", () => {
  if (window.scrollY > 24) {
    navbar.classList.add("scrolled");
    navbarContainer.classList.add("glass");
  } else {
    navbar.classList.remove("scrolled");
    navbarContainer.classList.remove("glass");
  }
});

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  mobileMenu.classList.toggle("active");
});

document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    menuBtn.classList.remove("active");
  });
});
