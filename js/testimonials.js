const testimonials = document.querySelectorAll(".testimonial");

const dots = document.querySelectorAll(".dot");

let current = 0;

function showTestimonial(index) {
  testimonials.forEach((item) => item.classList.remove("active"));

  dots.forEach((dot) => dot.classList.remove("active"));

  testimonials[index].classList.add("active");

  dots[index].classList.add("active");

  current = index;
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showTestimonial(index);
  });
});

setInterval(() => {
  let next = (current + 1) % testimonials.length;

  showTestimonial(next);
}, 6000);
