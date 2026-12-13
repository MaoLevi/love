const envelopeButton = document.querySelector("#envelopeButton");
const openButton = document.querySelector("#openButton");
const againButton = document.querySelector("#againButton");
const intro = document.querySelector("#intro");
const loveCard = document.querySelector("#loveCard");
const heartsContainer = document.querySelector("#hearts");

function createHearts(count = 18) {
  heartsContainer.replaceChildren();

  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = i % 3 === 0 ? "♥" : "♡";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--size", `${12 + Math.random() * 20}px`);
    heart.style.setProperty("--duration", `${2.8 + Math.random() * 2.8}s`);
    heart.style.setProperty("--delay", `${Math.random() * 1.2}s`);
    heart.style.setProperty("--drift", `${-55 + Math.random() * 110}px`);
    heartsContainer.appendChild(heart);
  }
}

function openEnvelope() {
  if (intro.classList.contains("is-hidden")) return;

  envelopeButton.classList.add("is-opening");
  createHearts();

  window.setTimeout(() => {
    intro.classList.add("is-hidden");
    loveCard.classList.add("is-visible");
    loveCard.setAttribute("aria-hidden", "false");
  }, 1550);
}

function closeEnvelope() {
  loveCard.classList.remove("is-visible");
  loveCard.setAttribute("aria-hidden", "true");

  window.setTimeout(() => {
    envelopeButton.classList.remove("is-opening");
    intro.classList.remove("is-hidden");
  }, 500);
}

envelopeButton.addEventListener("click", openEnvelope);
openButton.addEventListener("click", openEnvelope);
againButton.addEventListener("click", closeEnvelope);
