
const screens = [...document.querySelectorAll(".screen")];
const progressBar = document.getElementById("progressBar");

function goTo(id) {
  screens.forEach(screen => screen.classList.remove("active"));

  const next = document.getElementById(id);
  if (!next) return;

  next.classList.add("active");
  next.scrollTop = 0;

  const index = screens.indexOf(next);
  progressBar.style.width = `${((index + 1) / screens.length) * 100}%`;
}

/* KINDER JOY */

const kinderEgg = document.getElementById("kinderEgg");
const kinderMessage = document.getElementById("kinderMessage");
const kinderHint = document.getElementById("kinderHint");

kinderEgg.addEventListener("click", () => {
  kinderEgg.classList.add("open");
  kinderMessage.classList.add("show");
  kinderHint.textContent = "Surprise opened ✦";
});

/* VINYL + YOUTUBE */

const playButton = document.getElementById("playButton");
const record = document.getElementById("record");
const tonearm = document.getElementById("tonearm");
const musicPlayer = document.getElementById("musicPlayer");
const youtubePlayer = document.getElementById("youtubePlayer");
const playText = document.getElementById("playText");

let musicStarted = false;

playButton.addEventListener("click", () => {
  if (!musicStarted) {
    record.classList.add("playing");
    tonearm.classList.add("playing");
    musicPlayer.classList.add("show");

    // Official YouTube embedded player.
    youtubePlayer.src =
      "https://www.youtube-nocookie.com/embed/T9RQrpuPt6o?autoplay=1&rel=0";

    playText.textContent = "Song is ready";
    musicStarted = true;
  } else {
    // The YouTube player provides its own playback controls.
    musicPlayer.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

/* RASMALAI */

const dessert = document.getElementById("dessert");
const dessertMessage = document.getElementById("dessertMessage");

dessert.addEventListener("click", () => {
  dessertMessage.classList.add("show");
});

/* MOUNTAIN REVEAL */

const mountainButton = document.getElementById("mountainButton");
const mountainScene = document.getElementById("mountainScene");

mountainButton.addEventListener("click", () => {
  mountainScene.classList.add("open");
  mountainButton.textContent = "A little wish, revealed ✦";
});

/* REPLAY */

function restart() {
  kinderEgg.classList.remove("open");
  kinderMessage.classList.remove("show");
  kinderHint.textContent = "Tap the egg to open your surprise";

  record.classList.remove("playing");
  tonearm.classList.remove("playing");
  musicPlayer.classList.remove("show");
  youtubePlayer.src = "";
  playText.textContent = "Play her song";
  musicStarted = false;

  dessertMessage.classList.remove("show");
  mountainScene.classList.remove("open");
  mountainButton.textContent = "Reveal it ↗";

  goTo("intro");
}

/* KEYBOARD NAVIGATION */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    goTo("intro");
  }
});
