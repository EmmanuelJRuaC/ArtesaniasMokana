const galleryItems = document.querySelectorAll(".gallery-item");

const galleryModal = document.getElementById("gallery-modal");

const galleryModalImage = document.getElementById("gallery-modal-image");

const galleryClose = document.getElementById("gallery-close");

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.dataset.image;

    galleryModalImage.src = image;

    galleryModal.classList.add("active");

    document.body.style.overflow = "hidden";
  });
});

galleryClose.addEventListener("click", () => {
  galleryModal.classList.remove("active");

  document.body.style.overflow = "";
});

galleryModal.addEventListener("click", (e) => {
  if (e.target === galleryModal) {
    galleryModal.classList.remove("active");

    document.body.style.overflow = "";
  }
});
