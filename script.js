
const tg = window.Telegram?.WebApp;

if (tg) {
  tg.ready();
  tg.expand();
  tg.setHeaderColor("#170713");
  tg.setBackgroundColor("#170713");
}

const sparkleContainer = document.getElementById("sparkles");

function createSparkle() {
  if (!sparkleContainer) return;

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

let heartReady = false;

// СОЗДАНИЕ СЕРДЦА

function buildHeart() {
  wordHeart.innerHTML = "";
  finalMessage.classList.remove("show");
  heartReady = false;

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");

  svg.setAttribute("viewBox", "0 0 500 440");
  svg.setAttribute("class", "heart-svg");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Сердце из слов Малыш, я люблю тебя");

  const heartPath = [
    "M250 410",
    "C210 375 55 265 55 150",
    "C55 75 110 35 175 45",
    "C215 50 240 80 250 110",
    "C260 80 285 50 325 45",
    "C390 35 445 75 445 150",
    "C445 265 290 375 250 410 Z"
  ].join(" ");

  const defs = document.createElementNS(ns, "defs");
  const clip = document.createElementNS(ns, "clipPath");
  clip.setAttribute("id", "heartClip");

  const clipPath = document.createElementNS(ns, "path");
  clipPath.setAttribute("d", heartPath);

  clip.appendChild(clipPath);
  defs.appendChild(clip);
  svg.appendChild(defs);

  const textGroup = document.createElementNS(ns, "g");
  textGroup.setAttribute("clip-path", "url(#heartClip)");

  const phrase = "Малыш, я люблю тебя ♥";
  const totalRows = 24;

  for (let i = 0; i < totalRows; i++) {
    const text = document.createElementNS(ns, "text");

    text.setAttribute("x", "250");
    text.setAttribute("y", String(72 + i * 14));
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("class", "heart-word-row");

    text.style.animationDelay = (i * 0.12) + "s";
    text.textContent = (phrase + " ").repeat(5);

    textGroup.appendChild(text);
  }

  svg.appendChild(textGroup);

  const outline = document.createElementNS(ns, "path");
  outline.setAttribute("d", heartPath);
  outline.setAttribute("class", "heart-outline");

  svg.appendChild(outline);
  wordHeart.appendChild(svg);

  setTimeout(() => {
    heartReady = true;
  }, totalRows * 120 + 500);

  setTimeout(() => {
    finalMessage.classList.add("show");
  }, totalRows * 120 + 1200);
}

// ВОДНЫЙ ЭФФЕКТ

function createRipple(x, y) {
  const ripple = document.createElement("span");

  ripple.className = "water-ripple";
  ripple.style.left = x + "px";
  ripple.style.top = y + "px";

  wordHeart.appendChild(ripple);

  setTimeout(() => ripple.remove(), 1200);
}

// ЧАСТИЦЫ

function createParticles(x, y) {
  const symbols = ["♥", "✦", "✧", "•", "♡"];
  const amount = 24;

  for (let i = 0; i < amount; i++) {
    const particle = document.createElement("span");

    particle.className = "heart-particle";
    particle.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.left = x + "px";
    particle.style.top = y + "px";

    const angle = Math.random() * Math.PI * 2;
    const distance = 55 + Math.random() * 130;

    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    particle.style.setProperty("--dx", dx + "px");
    particle.style.setProperty("--dy", dy + "px");

    particle.style.fontSize = (10 + Math.random() * 14) + "px";
    particle.style.animationDuration =
      (700 + Math.random() * 500) + "ms";

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 1400);
  }
}

// НАЖАТИЕ НА СЕРДЦЕ

wordHeart.addEventListener("pointerdown", (event) => {
  if (!heartReady) return;

  const svg = wordHeart.querySelector("svg");
  if (!svg) return;

  const rect = svg.getBoundingClientRect();

  // Координаты внутри SVG
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  createRipple(x, y);

  // Частицы разлетаются от места касания
  createParticles(event.clientX, event.clientY);
});

// ОТКРЫТИЕ ПИСЬМА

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
