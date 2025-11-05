const images = [
  "images/b.webp",
  "images/cl_1.webp",
  "images/na_1.jpg",
  "images/ra.webp",
  "images/se_1.jpg",
];

const slidesContainer = document.querySelector(".slides");
const indicatorsContainer = document.querySelector(".indicators");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const autoplayToggle = document.getElementById("autoplayToggle");

let currentIndex = 0;
let autoplay = false;
let intervalId = null;
const AUTOPLAY_INTERVAL = 3000;

// Create slide elements and indicators
function initSlides() {
  images.forEach((src, i) => {
    const li = document.createElement("li");
    li.className = "slide";
    li.setAttribute("role", "group");
    li.setAttribute("aria-roledescription", "slide");
    li.setAttribute("aria-label", `${i + 1} of ${images.length}`);

    const img = document.createElement("img");
    img.src = src;
    img.alt = `Slide ${i + 1}`;
    img.loading = "lazy";

    li.appendChild(img);
    slidesContainer.appendChild(li);

    const dot = document.createElement("button");
    dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
    dot.addEventListener("click", () => goToSlide(i));
    indicatorsContainer.appendChild(dot);
  });
}

function updateUI() {
  const offset = -currentIndex * 100;
  slidesContainer.style.transform = `translateX(${offset}%)`;
  // update indicators
  [...indicatorsContainer.children].forEach((btn, i) => {
    btn.classList.toggle("active", i === currentIndex);
  });
}

function goToSlide(index) {
  currentIndex = (index + images.length) % images.length;
  updateUI();
}

function nextSlide() {
  goToSlide(currentIndex + 1);
}
function prevSlide() {
  goToSlide(currentIndex - 1);
}

function startAutoplay() {
  if (intervalId) clearInterval(intervalId);
  intervalId = setInterval(nextSlide, AUTOPLAY_INTERVAL);
  autoplay = true;
  autoplayToggle.textContent = "Pause";
  autoplayToggle.setAttribute("aria-pressed", "true");
}
function stopAutoplay() {
  clearInterval(intervalId);
  intervalId = null;
  autoplay = false;
  autoplayToggle.textContent = "Play";
  autoplayToggle.setAttribute("aria-pressed", "false");
}

// Event listeners
prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);
autoplayToggle.addEventListener("click", () => {
  if (autoplay) stopAutoplay();
  else startAutoplay();
});

// Pause autoplay on hover
const sliderEl = document.querySelector(".slider");
sliderEl.addEventListener("mouseenter", () => {
  if (autoplay) clearInterval(intervalId);
});
sliderEl.addEventListener("mouseleave", () => {
  if (autoplay) startAutoplay();
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") prevSlide();
  if (e.key === "ArrowRight") nextSlide();
});

initSlides();
updateUI();
