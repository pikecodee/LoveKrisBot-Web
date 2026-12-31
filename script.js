
const tg = window.Telegram?.WebApp;

if (tg) {
  tg.ready();
  tg.expand();
  tg.setHeaderColor("#170713");
  tg.setBackgroundColor("#170713");
}

const sparkleContainer = document.getElementById("sparkles");

function createSparkle() {
  const item = document.createElement("span");
  item.className = "sparkle";
  item.textContent = Math.random() > 0.5 ? "♥" : "✦";

  item.style.left = Math.random() * 100 + "vw";
  item.style.top = Math.random() * 100 + "vh";
  item.style.fontSize = (8 + Math.random() * 13) + "px";

  sparkleContainer.appendChild(item);

  setTimeout(() => item.remove(), 7000);
}

setInterval(createSparkle, 450);

const intro = document.getElementById("intro");
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");
const hint = document.getElementById("hint");
const reveal = document.getElementById("reveal");
const wordHeart = document.getElementById("wordHeart");
const finalMessage = document.getElementById("finalMessage");

function buildHeart() {
  const rows = [2, 4, 6, 8, 10, 10, 9, 8, 6, 4, 2];
  const words = ["Малыш,", "я", "люблю", "тебя"];

  wordHeart.innerHTML = "";

  rows.forEach((count, index) => {
    const row = document.createElement("div");
    row.className = "heart-row";

    for (let i = 0; i < count; i++) {
      const word = document.createElement("span");
      word.textContent = words[i % words.length];
      row.appendChild(word);
    }

    row.style.animationDelay = (index * 0.22) + "s";
    wordHeart.appendChild(row);
  });

  setTimeout(() => {
    finalMessage.classList.add("show");
  }, rows.length * 220 + 800);
}

openButton.addEventListener("click", () => {
  openButton.disabled = true;
  envelope.classList.add("open");
  openButton.style.opacity = "0";
  hint.style.opacity = "0";

  setTimeout(() => {
    intro.style.display = "none";
    reveal.classList.add("show");
    buildHeart();
  }, 1900);
});
