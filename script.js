const giftBox = document.getElementById("giftBox");
const startScreen = document.getElementById("startScreen");
const surpriseScreen = document.getElementById("surpriseScreen");
const bgMusic = document.getElementById("bgMusic");

const openLetter = document.getElementById("openLetter");
const letter = document.getElementById("letter");
const closeLetter = document.getElementById("closeLetter");
const nextMsgBtn = document.getElementById("nextMsg");

/* Gift open */
giftBox.addEventListener("click", () => {
  bgMusic.play();
  startScreen.classList.add("hidden");
  surpriseScreen.classList.remove("hidden");
});

/* Secret picture */
openLetter.addEventListener("click", () => {
  letter.classList.remove("hidden");
});
closeLetter.addEventListener("click", () => {
  letter.classList.add("hidden");
});

/* ===== MESSAGE SLIDER ===== */
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showNextSlide() {
  slides[currentSlide].classList.remove("active");
  slides[currentSlide].classList.add("exit-left");

  currentSlide = (currentSlide + 1) % slides.length;

  slides[currentSlide].classList.remove("exit-left");
  slides[currentSlide].classList.add("active");

  // Reset scroll for new message
  slides[currentSlide].scrollTop = 0;
}

nextMsgBtn.addEventListener("click", showNextSlide);