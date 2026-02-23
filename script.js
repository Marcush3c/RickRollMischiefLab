const RICK_URL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
const RICK_EMBED = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";

const surpriseBtn = document.getElementById("surpriseBtn");
const notRickBtn = document.getElementById("notRickBtn");
const chaosBtn = document.getElementById("chaosBtn");
const safeBtn = document.getElementById("safeBtn");
const ticker = document.getElementById("ticker");
const trustScoreNode = document.getElementById("trustScore");
const rollCountNode = document.getElementById("rollCount");

const modal = document.getElementById("rollModal");
const closeModal = document.getElementById("closeModal");
const modalBackdrop = modal.querySelector(".modal-backdrop");
const rollFrame = document.getElementById("rollFrame");

const tickerLines = [
  "Satellite says: suspicious groove patterns detected.",
  "Trust no button labeled definitely-not-rickroll.",
  "Meme storm warning: dance levels rising.",
  "If this feels safe, it is probably a trap.",
  "Chaos index update: too funky to fail."
];

const state = {
  trust: Number(localStorage.getItem("mischiefTrust") || 0),
  rolls: Number(localStorage.getItem("mischiefRolls") || 0),
  konami: []
};

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a"
];

function updateStats() {
  trustScoreNode.textContent = String(state.trust);
  rollCountNode.textContent = String(state.rolls);
  localStorage.setItem("mischiefTrust", String(state.trust));
  localStorage.setItem("mischiefRolls", String(state.rolls));
}

function changeTicker(line) {
  ticker.textContent = line;
}

function openRickroll({ modalMode = true, newTabFallback = true } = {}) {
  state.rolls += 1;
  updateStats();
  changeTicker("Alert: You have entered the groove zone.");

  if (modalMode) {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    rollFrame.src = RICK_EMBED;
  }

  if (newTabFallback) {
    const opened = window.open(RICK_URL, "_blank", "noopener,noreferrer");
    if (!opened) {
      changeTicker("Pop-up blocked. Use the fallback link in the modal.");
    }
  }
}

function closeRickrollModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  rollFrame.src = "";
}

function randomTicker() {
  const line = tickerLines[Math.floor(Math.random() * tickerLines.length)];
  changeTicker(line);
}

function spawnDVDChaos() {
  const colors = ["#00e5ff", "#ff7a18", "#c7f464", "#ff315d", "#ffffff"];
  const nodes = [];

  for (let i = 0; i < 10; i += 1) {
    const node = document.createElement("div");
    node.className = "dvd";
    node.textContent = "DVD";
    node.style.left = `${Math.random() * window.innerWidth}px`;
    node.style.top = `${Math.random() * window.innerHeight}px`;
    node.style.color = colors[i % colors.length];
    document.body.appendChild(node);

    nodes.push({
      el: node,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      dx: (Math.random() * 2 + 1.5) * (Math.random() > 0.5 ? 1 : -1),
      dy: (Math.random() * 2 + 1.2) * (Math.random() > 0.5 ? 1 : -1)
    });
  }

  let frames = 0;
  function tick() {
    frames += 1;
    nodes.forEach((item) => {
      const width = item.el.offsetWidth;
      const height = item.el.offsetHeight;
      item.x += item.dx;
      item.y += item.dy;

      if (item.x < 0 || item.x + width > window.innerWidth) {
        item.dx *= -1;
      }
      if (item.y < 0 || item.y + height > window.innerHeight) {
        item.dy *= -1;
      }

      item.el.style.left = `${item.x}px`;
      item.el.style.top = `${item.y}px`;
    });

    if (frames < 420) {
      requestAnimationFrame(tick);
    } else {
      nodes.forEach((item) => item.el.remove());
    }
  }

  requestAnimationFrame(tick);
}

surpriseBtn.addEventListener("click", () => {
  changeTicker("Initializing mystery protocol...");
  setTimeout(() => openRickroll({ modalMode: true, newTabFallback: false }), 1400);
});

notRickBtn.addEventListener("click", () => {
  openRickroll({ modalMode: true, newTabFallback: true });
});

chaosBtn.addEventListener("click", () => {
  changeTicker("CHAOS MODE ONLINE: this was your choice.");
  document.documentElement.style.filter = "hue-rotate(140deg) saturate(1.2)";
  spawnDVDChaos();

  setTimeout(() => {
    document.documentElement.style.filter = "";
    openRickroll({ modalMode: true, newTabFallback: false });
  }, 2300);
});

safeBtn.addEventListener("click", () => {
  state.trust += 1;
  updateStats();

  if (state.trust >= 3) {
    changeTicker("Trust threshold reached. Triggering mandatory groove audit.");
    openRickroll({ modalMode: true, newTabFallback: false });
    state.trust = 0;
    updateStats();
  } else {
    changeTicker(`Safe... for now. Trust level ${state.trust}/3.`);
  }
});

closeModal.addEventListener("click", closeRickrollModal);
modalBackdrop.addEventListener("click", closeRickrollModal);

window.addEventListener("keydown", (event) => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  state.konami.push(key);
  if (state.konami.length > KONAMI.length) {
    state.konami.shift();
  }

  const valid = KONAMI.every((value, index) => state.konami[index] === value);
  if (valid) {
    changeTicker("Konami accepted. Elite Rickroll deployed.");
    openRickroll({ modalMode: true, newTabFallback: false });
    state.konami = [];
  }
});

setInterval(randomTicker, 3500);
updateStats();
randomTicker();
