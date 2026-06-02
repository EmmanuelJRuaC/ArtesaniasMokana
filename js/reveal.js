const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },

  {
    threshold: 0.15,
  },
);

reveals.forEach((item) => {
  observer.observe(item);
});
