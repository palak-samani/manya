
const hers = document.getElementById("hers-card");
const mine = document.getElementById("mine-card");
const paintings = document.getElementById("paintings");
const game = document.getElementById("game");
const compliment = document.getElementById("compliment");
const letter = document.getElementById("letter");

let lastDodge = 0;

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

mine.addEventListener("click", () => {
  paintings.style.display = "none";
  document.querySelector("#game h1").style.display = "none";

  compliment.style.display = "block";

  setTimeout(() => {
    game.style.display = "none";
    letter.style.display = "block";
  }, 1300);
});
