const slides = Array.from(document.querySelectorAll(".slide"));
const dots = Array.from(document.querySelectorAll(".page-dot"));

let currentIndex = 0;

function showSlide(index) {
  currentIndex = index;

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentIndex);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    showSlide(Number(dot.dataset.index));
  });
});

setInterval(() => {
  const nextIndex = (currentIndex + 1) % slides.length;
  showSlide(nextIndex);
}, 4000);

 

function openNav() {
  const nav = document.querySelector(".main-nav"); 
  nav.style.display = "flex";
}

function navClose() {
  const nav = document.querySelector(".main-nav"); 
  nav.style.display = "none";
}