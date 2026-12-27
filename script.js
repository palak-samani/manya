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
  if (now - lastDodge < 120) return;
  lastDodge = now;

  const area = paintings.getBoundingClientRect();
  const image = hers.getBoundingClientRect();

  const maxX = Math.max(0, area.width - image.width);
  const maxY = Math.max(0, area.height - image.height);

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  hers.style.left = `${x}px`;
  hers.style.top = `${y}px`;
  hers.style.transform = `rotate(${Math.random() * 16 - 8}deg)`;
}

hers.addEventListener("pointerenter", dodgePainting);
hers.addEventListener("pointerdown", dodgePainting);
hers.addEventListener("touchstart", dodgePainting, { passive: false });

mine.addEventListener("click", () => {
  paintings.style.display = "none";
  compliment.style.display = "block";

  setTimeout(() => {
    game.style.display = "none";
    letter.style.display = "block";
  }, 1100);
});
