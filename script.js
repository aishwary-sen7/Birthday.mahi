
(() => {
  "use strict";

  // -----------------------------------------
  // ELEMENTS
  // -----------------------------------------

  const slides = Array.from(document.querySelectorAll(".slide"));
  const dotsWrap = document.getElementById("dots");

  const prevButton = document.getElementById("prev");
  const nextButton = document.getElementById("next");
  const counter = document.getElementById("counter");

  const deck = document.getElementById("deck");

  if (!slides.length) return;

  let currentSlide = 0;
  let isPlaying = false;

  // -----------------------------------------
  // SLIDE NAVIGATION
  // -----------------------------------------

  function showSlide(index) {
    currentSlide = Math.max(0, Math.min(index, slides.length - 1));

    slides.forEach((slide, i) => {
      const active = i === currentSlide;

      slide.classList.toggle("active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });

    // Update slide counter
    if (counter) {
      counter.textContent =
        `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    }

    // Update navigation buttons
    if (prevButton) {
      prevButton.disabled = currentSlide === 0;
    }

    if (nextButton) {
      nextButton.disabled = currentSlide === slides.length - 1;
    }

    // Update navigation dots
    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
        dot.setAttribute("aria-current", i === currentSlide ? "step" : "false");
      });
    }

    // Return the slide to its starting scroll position
    slides[currentSlide].scrollTop = 0;
  }

  // Create navigation dots
  if (dotsWrap) {
    dotsWrap.innerHTML = "";

    slides.forEach((_, i) => {
      const dot = document.createElement("button");

      dot.type = "button";
      dot.className = "dot";
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);

      dot.addEventListener("click", () => showSlide(i));

      dotsWrap.appendChild(dot);
    });
  }

  if (prevButton) {
    prevButton.addEventListener("click", () => {
      showSlide(currentSlide - 1);
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      showSlide(currentSlide + 1);
    });
  }

  // Welcome button
  document.getElementById("enter-world")?.addEventListener("click", () => {
    showSlide(1);
  });

  // Replay button
  document.getElementById("replay")?.addEventListener("click", () => {
    showSlide(0);
  });

  // Keyboard navigation
  document.addEventListener("keydown", (event) => {
    const tag = event.target.tagName;

    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "BUTTON" ||
      tag === "IFRAME"
    ) return;

    if (event.key === "ArrowRight") {
      showSlide(currentSlide + 1);
    }

    if (event.key === "ArrowLeft") {
      showSlide(currentSlide - 1);
    }
  });

  // Touch swipe navigation
  let touchStartX = 0;
  let touchStartY = 0;

  if (deck) {
    deck.addEventListener("touchstart", (event) => {
      if (event.touches.length !== 1) return;

      const target = event.target;

      if (
        target.closest("button, input, textarea, iframe, form")
      ) return;

      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    }, { passive: true });

    deck.addEventListener("touchend", (event) => {
      if (!touchStartX && !touchStartY) return;

      const touchEndX = event.changedTouches[0].clientX;
      const touchEndY = event.changedTouches[0].clientY;

      const differenceX = touchEndX - touchStartX;
      const differenceY = touchEndY - touchStartY;

      // Only treat a clear horizontal movement as a swipe
      if (
        Math.abs(differenceX) > 65 &&
        Math.abs(differenceX) > Math.abs(differenceY) * 1.3
      ) {
        if (differenceX < 0) {
          showSlide(currentSlide + 1);
        } else {
          showSlide(currentSlide - 1);
        }
      }

      touchStartX = 0;
      touchStartY = 0;
    }, { passive: true });
  }

  // -----------------------------------------
  // KINDER JOY MESSAGE
  // -----------------------------------------

  const kinderButton = document.getElementById("kinder-button");
  const kinderMessage = document.getElementById("kinder-message");
  const kinderHint = document.getElementById("kinder-hint");

  kinderButton?.addEventListener("click", () => {
    if (!kinderMessage) return;

    kinderMessage.hidden = false;
    kinderMessage.classList.add("revealed");

    kinderButton.textContent = "A little message for you ♡";
    kinderButton.disabled = true;

    if (kinderHint) {
      kinderHint.textContent = "Some surprises are sweeter when shared.";
    }
  });

  // -----------------------------------------
  // VINYL PLAYER
  // -----------------------------------------

  const playButton = document.getElementById("play-record");
  const playIcon = document.getElementById("play-icon");
  const playLabel = document.getElementById("play-label");
  const youtubePlayer = document.getElementById("youtube-player");

  function updatePlayerButton() {
    if (playIcon) {
      playIcon.textContent = isPlaying ? "Ⅱ" : "▶";
    }

    if (playLabel) {
      playLabel.textContent = isPlaying ? "Pause the song" : "Play the song";
    }

    if (playButton) {
      playButton.setAttribute(
        "aria-label",
        isPlaying ? "Pause the song" : "Play the song"
      );
    }
  }

  playButton?.addEventListener("click", () => {
    if (!youtubePlayer) return;

    const command = isPlaying ? "pauseVideo" : "playVideo";

    youtubePlayer.contentWindow?.postMessage(
      JSON.stringify({
        event: "command",
        func: command,
        args: []
      }),
      "*"
    );

    isPlaying = !isPlaying;
    updatePlayerButton();
  });

  // -----------------------------------------
  // RASMALAI MESSAGE
  // -----------------------------------------

  const rasmalaiButton = document.getElementById("rasmalai-button");
  const rasmalaiMessage = document.getElementById("rasmalai-message");

  rasmalaiButton?.addEventListener("click", () => {
    if (!rasmalaiMessage) return;

    rasmalaiMessage.hidden = false;
    rasmalaiMessage.classList.add("revealed");

    rasmalaiButton.textContent = "Message revealed ♡";
    rasmalaiButton.disabled = true;
  });

  // -----------------------------------------
  // MOUNTAIN REVEAL
  // -----------------------------------------

  const mountainButton = document.getElementById("mountain-button");
  const mountainSlide = document.getElementById("slide-5");
  const mountainMessage = document.getElementById("mountain-message");

  mountainButton?.addEventListener("click", () => {
    if (!mountainSlide) return;

    mountainSlide.classList.add("opened");

    mountainButton.disabled = true;
    mountainButton.textContent = "A little moment for you ♡";

    if (mountainMessage) {
      mountainMessage.hidden = false;
    }

    const leftShutter = mountainSlide.querySelector(".mountain-shutter-left");
    const rightShutter = mountainSlide.querySelector(".mountain-shutter-right");

    // The shutters move in, then slide away to reveal the mountain.
    if (leftShutter && rightShutter) {
      leftShutter.style.transform = "translateX(0)";
      rightShutter.style.transform = "translateX(0)";

      window.setTimeout(() => {
        leftShutter.style.transform = "translateX(-105%)";
        rightShutter.style.transform = "translateX(105%)";
      }, 1200);
    }
  });

  // -----------------------------------------
  // SECRET CODE
  // -----------------------------------------

  const secretForm = document.getElementById("secret-form");
  const secretInput = document.getElementById("secret-code");
  const unlockButton = document.getElementById("unlock-button");
  const codeFeedback = document.getElementById("code-feedback");
  const secretMessage = document.getElementById("secret-message");

  secretForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const enteredCode = secretInput?.value.trim().toUpperCase();

    if (enteredCode === "MAHI2026") {
      if (secretMessage) {
        secretMessage.hidden = false;
        secretMessage.classList.add("revealed");
      }

      if (codeFeedback) {
        codeFeedback.textContent = "You found it. This one's just for you. ♡";
        codeFeedback.classList.add("success");
      }

      if (secretInput) {
        secretInput.disabled = true;
      }

      if (unlockButton) {
        unlockButton.textContent = "Unlocked ♡";
        unlockButton.disabled = true;
      }
    } else {
      if (codeFeedback) {
        codeFeedback.textContent = "Not quite! Take another guess.";
        codeFeedback.classList.remove("success");
      }

      if (secretInput) {
        secretInput.focus();
        secretInput.select();
      }
    }
  });

  // -----------------------------------------
  // INITIAL SETUP
  // -----------------------------------------

  slides.forEach((slide, i) => {
    slide.setAttribute("aria-hidden", String(i !== 0));
  });

  showSlide(0);
  updatePlayerButton();

})();
