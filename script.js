
(() => {
  "use strict";

  const slides = [...document.querySelectorAll(".slide")];
  const dotsWrap = document.getElementById("dots");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const counter = document.getElementById("counter");
  const deck = document.getElementById("deck");

  let current = 0;
  let touchStartX = 0;
  let touchStartY = 0;

  // SLIDE NAVIGATION

  slides.forEach((slide, i) => {
    const dot = document.createElement("button");

    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", `Go to slide ${i + 1}`);

    dot.addEventListener("click", () => showSlide(i));
    dotsWrap.appendChild(dot);
  });

  const dots = [...dotsWrap.children];

  function showSlide(index) {
    current = Math.max(0, Math.min(slides.length - 1, index));

    slides.forEach((slide, i) => {
      const active = i === current;

      slide.classList.toggle("active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      dot.setAttribute("aria-current", i === current ? "step" : "false");
    });

    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;

    next.textContent =
      current === slides.length - 1 ? "End ✦" : "Next →";

    counter.textContent =
      `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;

    slides[current].scrollTop = 0;
  }

  prev.addEventListener("click", () => showSlide(current - 1));
  next.addEventListener("click", () => showSlide(current + 1));

  document.querySelectorAll(".next-btn").forEach(button => {
    button.addEventListener("click", () => showSlide(current + 1));
  });

  document.getElementById("replay").addEventListener("click", () => {
    showSlide(0);
  });

  // TOUCH NAVIGATION

  deck.addEventListener("touchstart", event => {
    if (event.touches.length !== 1) return;

    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });

  deck.addEventListener("touchend", event => {
    if (!event.changedTouches.length) return;

    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;

    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      showSlide(current + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  // KEYBOARD NAVIGATION

  document.addEventListener("keydown", event => {
    if (event.target.matches("input, textarea")) return;

    if (event.key === "ArrowRight" || event.key === "PageDown") {
      showSlide(current + 1);
    }

    if (event.key === "ArrowLeft" || event.key === "PageUp") {
      showSlide(current - 1);
    }
  });

  // KINDER JOY INTERACTION

  const kinder = document.getElementById("kinder");
  const kinderMessage = document.getElementById("kinder-message");
  const kinderHint = document.getElementById("kinder-hint");

  kinder.addEventListener("click", () => {
    if (kinder.classList.contains("opened")) return;

    kinder.classList.add("opened");
    kinderHint.textContent = "A little surprise, just for you.";
    
    setTimeout(() => {
      kinderMessage.classList.remove("hidden");
    }, 650);
  });

  // VINYL RECORD

  const vinyl = document.getElementById("vinyl");
  const playButton = document.getElementById("play-record");
  const player = document.getElementById("youtube-player");

  let songPlaying = false;

  playButton.addEventListener("click", () => {
    songPlaying = !songPlaying;

    if (songPlaying) {
      vinyl.classList.add("playing");
      playButton.textContent = "Pause the song ♫";

      player.contentWindow.postMessage(
        JSON.stringify({
          event: "command",
          func: "playVideo",
          args: []
        }),
        "*"
      );
    } else {
      vinyl.classList.remove("playing");
      playButton.textContent = "Play the song ♫";

      player.contentWindow.postMessage(
        JSON.stringify({
          event: "command",
          func: "pauseVideo",
          args: []
        }),
        "*"
      );
    }
  });

  // RASMALAI INTERACTION

  const rasmalai = document.getElementById("rasmalai");
  const rasmalaiMessage = document.getElementById("rasmalai-message");
  const rasmalaiHint = document.getElementById("rasmalai-hint");

  rasmalai.addEventListener("click", () => {
    rasmalai.classList.add("revealed");
    rasmalaiMessage.classList.remove("hidden");
    rasmalaiHint.textContent = "A sweet little message for you ♡";
  });

  // MOUNTAIN REVEAL

  const mountainReveal = document.getElementById("mountain-reveal");
  const mountainButton = document.getElementById("mountain-button");

  mountainButton.addEventListener("click", () => {
    mountainReveal.classList.add("opened");
    mountainButton.textContent = "The view is yours ✦";
    mountainButton.disabled = true;
  });

  // SECRET CODE PUZZLE
  // Change the code and message below before sharing the website.

  const SECRET_CODE = "MAHI2026";

  const SECRET_MESSAGE =
    "You unlocked a little reminder: you deserve all the happiness, kindness and wonderful surprises life has to offer. Happy Birthday, Mahi! ♡";

  const codeInput = document.getElementById("secret-code");
  const unlockButton = document.getElementById("unlock-button");
  const feedback = document.getElementById("code-feedback");
  const secretMessage = document.getElementById("secret-message");
  const secretText = document.getElementById("secret-text");

  function unlockSecret() {
    const enteredCode = codeInput.value.trim().toUpperCase();

    if (!enteredCode) {
      feedback.textContent = "Enter your secret code first.";
      return;
    }

    if (enteredCode === SECRET_CODE) {
      feedback.textContent = "Access granted ✦";
      secretText.textContent = SECRET_MESSAGE;
      secretMessage.classList.remove("hidden");

      codeInput.disabled = true;
      unlockButton.disabled = true;
      unlockButton.textContent = "Unlocked ✦";
    } else {
      feedback.textContent = "That isn't quite right. Try again.";
      secretMessage.classList.add("hidden");
    }
  }

  unlockButton.addEventListener("click", unlockSecret);

  codeInput.addEventListener("keydown", event => {
    if (event.key === "Enter") unlockSecret();
  });

  // INITIALISE

  showSlide(0);

})();
