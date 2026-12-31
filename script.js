const tg = window.Telegram?.WebApp;

if (tg) {
  tg.ready();
  tg.expand();
  tg.setHeaderColor("#180817");
  tg.setBackgroundColor("#08040c");
}

function createParticle() {
  const particle = document.createElement("div");
  particle.textContent = Math.random() > 0.5 ? "♥" : "✦";
  Object.assign(particle.style, {
    position: "fixed",
    left: Math.random() * 100 + "vw",
    bottom: "-20px",
    color: "#ff75ac",
    opacity: "0.7",
    fontSize: (10 + Math.random() * 15) + "px",
    pointerEvents: "none",
    zIndex: "1"
  });
  document.body.appendChild(particle);

  const animation = particle.animate([
    { transform: "translateY(0) rotate(0deg)", opacity: 0 },
    { opacity: 0.8, offset: 0.2 },
    { transform: `translateY(-${window.innerHeight + 50}px) rotate(180deg)`, opacity: 0 }
  ], { duration: 5000 + Math.random() * 5000, easing: "linear" });

  animation.onfinish = () => particle.remove();
}

setInterval(createParticle, 350);
