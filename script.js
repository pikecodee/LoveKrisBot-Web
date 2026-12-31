
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
    tg.setHeaderColor("#24101f");
    tg.setBackgroundColor("#0c080e");
}

const intro = document.getElementById("intro");
const reveal = document.getElementById("reveal");

const envelopeWrap = document.getElementById("envelopeWrap");
const openButton = document.getElementById("openButton");

const wordHeart = document.getElementById("wordHeart");
const sparkles = document.getElementById("sparkles");

// Летающие сердечки
function makeSparkle() {
    const item = document.createElement("span");

    item.className = "sparkle";
    item.textContent = Math.random() > 0.5 ? "✦" : "♥";

    item.style.left = Math.random() * 100 + "vw";
    item.style.bottom = "-24px";
    item.style.fontSize = (9 + Math.random() * 13) + "px";
    item.style.animationDuration = (6 + Math.random() * 6) + "s";

    sparkles.appendChild(item);

    item.addEventListener("animationend", () => item.remove());
}

setInterval(makeSparkle, 420);

// Форма сердца
const phrase = "Малыш, я люблю тебя";

const widths = [
    4, 8, 12, 16,
    18, 20, 20, 18,
    16, 14, 12, 10,
    8, 6, 4, 2
];

function buildWordHeart() {

    widths.forEach((count, index) => {

        const row = document.createElement("div");

        row.className = "heart-row";

        row.textContent = Array.from(
            { length: count },
            () => phrase
        ).join("  ");

        row.style.animationDelay = (index * 0.19) + "s";

        wordHeart.appendChild(row);
    });
}

// Открытие письма
let opened = false;

openButton.addEventListener("click", () => {

    if (opened) return;

    opened = true;

    openButton.disabled = true;

    envelopeWrap.classList.add("open");

    openButton.style.opacity = "0";
    openButton.style.pointerEvents = "none";

    document.querySelector(".hint").style.opacity = "0";

    // Ждём раскрытия конверта
    setTimeout(() => {

        intro.style.display = "none";

        reveal.classList.add("show");
        reveal.setAttribute("aria-hidden", "false");

        // Рисуем сердце
        buildWordHeart();

        // Показываем финальную надпись
        const total = widths.length * 190 + 900;

        setTimeout(() => {
            reveal.classList.add("finished");
        }, total);

    }, 1900);

});
