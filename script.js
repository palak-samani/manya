
const envelopeContainer = document.getElementById("envelope-container");
const letterContainer = document.getElementById("letter-container");
const letterWindow = document.querySelector(".letter-window");

const hersCard = document.getElementById("hers-card");
const mineCard = document.getElementById("mine-card");
const correctText = document.getElementById("correct-text");

const letterEnvelope = document.getElementById("letter-envelope");
const birthdayLetter = document.getElementById("birthday-letter");

// Open the original envelope and window
envelopeContainer.addEventListener("click", () => {
    envelopeContainer.style.display = "none";
    letterContainer.style.display = "flex";

    setTimeout(() => {
        letterWindow.classList.add("open");
    }, 100);
});

// Her painting must escape before it can be selected
let lastDodge = 0;

function dodgePainting(event) {
    event.preventDefault();
    event.stopPropagation();

    const now = Date.now();
    if (now - lastDodge < 100) return;
    lastDodge = now;

    const stage = document.getElementById("paintings");
    const stageRect = stage.getBoundingClientRect();

    const maxX = stageRect.width - hersCard.offsetWidth;
    const maxY = stageRect.height - hersCard.offsetHeight;

    const x = Math.random() * Math.max(0, maxX);
    const y = Math.random() * Math.max(0, maxY);

    hersCard.style.left = `${x}px`;
    hersCard.style.top = `${y}px`;
    hersCard.style.transform = `rotate(${Math.random() * 14 - 7}deg)`;
}

hersCard.addEventListener("pointerenter", dodgePainting);
hersCard.addEventListener("pointerdown", dodgePainting);
hersCard.addEventListener("touchstart", dodgePainting, { passive: false });
hersCard.addEventListener("click", dodgePainting);

// Your painting is the correct answer
mineCard.addEventListener("click", () => {
    document.getElementById("letter-title").style.display = "none";
    document.getElementById("paintings").style.display = "none";

    correctText.style.display = "block";

    setTimeout(() => {
        correctText.style.display = "none";
        letterEnvelope.style.display = "block";
    }, 1200);
});

// Click the envelope to reveal the letter
letterEnvelope.addEventListener("click", () => {
    letterEnvelope.style.display = "none";
    birthdayLetter.style.display = "block";
});
