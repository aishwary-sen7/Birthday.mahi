
(() => {
  "use strict";

  const slides = [...document.querySelectorAll(".slide")];
  const dotsWrap = document.getElementById("dots");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const counter = document.getElementById("counter");

  let current = 0;

  if (!slides.length) return;

  // -----------------------------
  // SLIDE NAVIGATION
  // -----------------------------

  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index));
    dotsWrap?.appendChild(dot);
  });

  function showSlide(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === current);
      slide.setAttribute("aria-hidden", i === current ? "false" : "true");
    });

    const dots = dotsWrap?.querySelectorAll("button") || [];

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      dot.setAttribute("aria-current", i === current ? "step" : "false");
    });

    if (counter) {
      counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    }

    if (prev) prev.disabled = current === 0;
    if (next) {
      next.disabled = current === slides.length - 1;
      next.textContent = current === slides.length - 1 ? "The End" : "Next →";
    }
  }

  prev?.addEventListener("click", () => showSlide(current - 1));
  next?.addEventListener("click", () => showSlide(current + 1));

  document.getElementById("replay")?.addEventListener("click", () => {
    showSlide(0);
  });

  // Keyboard navigation
  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") showSlide(current + 1);
    if (event.key === "ArrowLeft") showSlide(current - 1);
  });

  // Touch swipe navigation
  let touchStartX = 0;
  let touchStartY = 0;

  const deck = document.getElementById("deck");

  deck?.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });

  deck?.addEventListener("touchend", (event) => {
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    const deltaY = event.changedTouches[0].clientY - touchStartY;

    if (Math.abs(deltaX) > 65 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
      showSlide(current + (deltaX < 0 ? 1 : -1));
    }
  }, { passive: true });

  // -----------------------------
  // KINDER JOY REVEAL
  // -----------------------------

  const kinder = document.getElementById("kinder");
  const kinderHint = document.getElementById("kinder-hint");
  const kinderMessage = document.getElementById("kinder-message");

  kinder?.addEventListener("click", () => {
    const opened = kinder.classList.toggle("opened");

    if (kinderHint) {
      kinderHint.textContent = opened
        ? "A little surprise, just for you ✨"
        : "Tap to open your little surprise";
    }

    if (kinderMessage) {
      kinderMessage.classList.toggle("show", opened);
    }
  });

  // -----------------------------
  // RASMALAI REVEAL
  // -----------------------------

  const rasmalai = document.getElementById("rasmalai");
  const rasmalaiHint = document.getElementById("rasmalai-hint");
  const rasmalaiMessage = document.getElementById("rasmalai-message");

  rasmalai?.addEventListener("click", () => {
    const revealed = rasmalai.classList.toggle("revealed");

    if (rasmalaiHint) {
      rasmalaiHint.textContent = revealed
        ? "A sweet little wish for you ✨"
        : "Tap for something sweet";
    }

    if (rasmalaiMessage) {
      rasmalaiMessage.classList.toggle("show", revealed);
    }
  });

  // -----------------------------
  // VINYL PLAYER
  // -----------------------------

  const vinyl = document.getElementById("vinyl");
  const playRecord = document.getElementById("play-record");
  const youtubePlayer = document.getElementById("youtube-player");

  let musicPlaying = false;

  function sendYouTubeCommand(command) {
    if (!youtubePlayer?.contentWindow) return;

    youtubePlayer.contentWindow.postMessage(
      JSON.stringify({
        event: "command",
        func: command,
        args: []
      }),
      "*"
    );
  }

  playRecord?.addEventListener("click", () => {
    musicPlaying = !musicPlaying;

    if (musicPlaying) {
      vinyl?.classList.add("spinning");
      playRecord.textContent = "Ⅱ";
      playRecord.setAttribute("aria-label", "Pause music");
      sendYouTubeCommand("playVideo");
    } else {
      vinyl?.classList.remove("spinning");
      playRecord.textContent = "▶";
      playRecord.setAttribute("aria-label", "Play music");
      sendYouTubeCommand("pauseVideo");
    }
  });

  // -----------------------------
  // MOUNTAIN REVEAL
  // -----------------------------

  const mountainReveal = document.getElementById("mountain-reveal");
  const mountainButton = document.getElementById("mountain-button");

  mountainButton?.addEventListener("click", () => {
    mountainReveal?.classList.add("opened");
    mountainButton.textContent = "A little wish for you ✨";
    mountainButton.disabled = true;
  });

  // -----------------------------
  // SECRET CODE
  // -----------------------------

  const secretCode = document.getElementById("secret-code");
  const unlockButton = document.getElementById("unlock-button");
  const codeFeedback = document.getElementById("code-feedback");
  const secretMessage = document.getElementById("secret-message");

  // Change this code before sharing the website if you want.
  const correctCode = "MAHI2026";

  function unlockSecret() {
    const enteredCode = secretCode?.value.trim().toUpperCase();

    if (!enteredCode) {
      if (codeFeedback) {
        codeFeedback.textContent = "Enter the secret code first. ✨";
      }
      return;
    }

    if (enteredCode === correctCode) {
      if (codeFeedback) {
        codeFeedback.textContent = "You found it! 💛";
      }

      secretMessage?.classList.add("show");

      if (secretCode) secretCode.disabled = true;
      if (unlockButton) unlockButton.disabled = true;
    } else {
      if (codeFeedback) {
        codeFeedback.textContent = "Hmm... that's not the code. Try again!";
      }

      if (secretCode) {
        secretCode.value = "";
        secretCode.focus();
      }
    }
  }

  unlockButton?.addEventListener("click", unlockSecret);

  secretCode?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") unlockSecret();
  });

  // -----------------------------
  // INITIAL STATE
  // -----------------------------

  showSlide(0);

})();
