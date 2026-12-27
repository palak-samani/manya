
const cakeScreen = document.getElementById("cake-screen");
const game = document.getElementById("game");
const flames = document.querySelectorAll(".flame");

const hers = document.getElementById("hers-card");
const mine = document.getElementById("mine-card");
const paintings = document.getElementById("paintings");
const compliment = document.getElementById("compliment");
const letter = document.getElementById("letter");

let candlesBlown = false;
let lastDodge = 0;

/* BLOW OUT THE CANDLES */

document.addEventListener("pointermove", (event) => {
  if (candlesBlown) return;

  for (const flame of flames) {
    if (flame.classList.contains("blown")) continue;

    const rect = flame.getBoundingClientRect();

    // Slightly larger hit area so crossing the flame feels natural.
    const padding = 18;

    const crossed =
      event.clientX >= rect.left - padding &&
      event.clientX <= rect.right + padding &&
      event.clientY >= rect.top - padding &&
      event.clientY <= rect.bottom + padding;

    if (crossed) {
      blowCandles();
      break;
    }
  }
});

function blowCandles() {
  if (candlesBlown) return;
  candlesBlown = true;

  flames.forEach((flame) => {
    flame.classList.add("blown");
  });

  // Give her a moment to see the candles go out.
  setTimeout(() => {
    cakeScreen.style.display = "none";
    game.style.display = "block";
  }, 1400);
}

/* MAKE THE GREEN PAINTING DODGE */

function dodgePainting(event) {
  event.preventDefault();

  const now = Date.now();
  if (now - lastDodge < 150) return;
  lastDodge = now;

  const area = paintings.getBoundingClientRect();

  const imageWidth = hers.offsetWidth;
  const imageHeight = hers.offsetHeight;

  const maxX = Math.max(0, area.width - imageWidth);
  const maxY = Math.max(0, area.height - imageHeight);

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  hers.style.left = `${x}px`;
  hers.style.top = `${y}px`;
  hers.style.transform =
    `rotate(${Math.random() * 16 - 8}deg)`;
}

hers.addEventListener("pointerenter", dodgePainting);
hers.addEventListener("pointerdown", dodgePainting);
hers.addEventListener("touchstart", dodgePainting, {
  passive: false
});

/* CLICK THE CORRECT PAINTING */

mine.addEventListener("click", () => {
  paintings.style.display = "none";
  document.querySelector("#game h1").style.display = "none";

  compliment.style.display = "block";

  setTimeout(() => {
    game.style.display = "none";
    letter.style.display = "block";
  }, 1300);
});
