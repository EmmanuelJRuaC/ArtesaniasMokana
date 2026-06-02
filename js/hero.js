const heroParallax = document.getElementById("hero-parallax");

if (heroParallax) {
  window.addEventListener("scroll", () => {
    const y = window.scrollY;

    heroParallax.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(1.08)`;
  });
}
