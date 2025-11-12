const slides = document.querySelector('.carousel-slides');
const images = document.querySelectorAll('.carousel-slides img');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dotsContainer = document.querySelector('.carousel-dots');

let index = 0;
const totalSlides = images.length;

// Create dots dynamically
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement('button');
  if (i === 0) dot.classList.add('active');
  dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll('.carousel-dots button');

// Function to update slide
function showSlide(i) {
  index = i;
  slides.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

// Next & Previous
nextBtn.addEventListener('click', () => {
  index = (index + 1) % totalSlides;
  showSlide(index);
});

prevBtn.addEventListener('click', () => {
  index = (index - 1 + totalSlides) % totalSlides;
  showSlide(index);
});

// Dots click
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    showSlide(i);
  });
});

// Auto Slide
let autoSlide = setInterval(() => {
  index = (index + 1) % totalSlides;
  showSlide(index);
}, 3000);

// Pause on hover
document.querySelector('.carousel').addEventListener('mouseenter', () => clearInterval(autoSlide));
document.querySelector('.carousel').addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => {
    index = (index + 1) % totalSlides;
    showSlide(index);
  }, 3000);
});