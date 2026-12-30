const target = new Date(2027, 0, 1, 0, 0, 0, 0);
const parts = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
};
const message = document.querySelector("#message");
const countdownState = document.querySelector("#countdown-state");
const revealGate = document.querySelector("#reveal-gate");
const reveal = document.querySelector("#reveal");
const revealButton = document.querySelector("#reveal-button");
const revealHeadline = document.querySelector("#reveal-headline");
const letterView = document.querySelector("#letter-view");
const letterLocked = document.querySelector("#letter-locked");
const letterLockedMessage = document.querySelector("#letter-locked-message");
const letterOpenButton = document.querySelector("#letter-open-button");
const voiceNoteButton = document.querySelector("#voice-note-button");
const voiceNoteCards = document.querySelector("#voice-note-cards");
const missYouButton = document.querySelector("#miss-you-button");
const missYouContent = document.querySelector("#miss-you-content");
const loveReasonButton = document.querySelector("#love-reason-button");
const loveReasonMessage = document.querySelector("#love-reason-message");
const reassuranceButton = document.querySelector("#reassurance-button");
const reassuranceMessage = document.querySelector("#reassurance-message");
const surprise = document.querySelector(".surprise");
const notesLocked = document.querySelector("#notes-locked");
const notesContent = document.querySelector("#notes-content");
const reasonsLocked = document.querySelector("#reasons-locked");
const reasonsContent = document.querySelector("#reasons-content");
const pageViews = [...document.querySelectorAll("[data-page-view]")];
const viewLinks = [...document.querySelectorAll("[data-view-link]")];
const navLinks = [...document.querySelectorAll(".section-nav [data-view-link]")];
let countdownEnded = false;
let letterOpened = false;
let currentView = null;

// Edit these reasons to change the random love message shown by the button.
const loveReasons = [
  "I love how creative you are and how much color you bring into everything you make.",
  "I love the way you make me smile, even when we’re far apart.",
  "I love your beautiful heart and how much care you give to the people you love.",
  "I love that I get to call you my fiancée and imagine our future together.",
  "I love how being myself feels easy when I’m talking to you.",
  "I love your little quirks and the things that make you unmistakably you.",
  "I love how passionate you are about the things that matter to you.",
  "I love how you can make an ordinary day feel special.",
  "I love how thoughtful you are, including in the little things.",
  "I love your laugh and how hearing it can brighten my whole day.",
  "I love how strong you are, even when you don’t always see it in yourself.",
  "I love that we can share silly moments as well as serious ones.",
  "I love how much I look forward to telling you about my day.",
  "I love dreaming about the life we’re building together.",
  "I love you for who you are, not for what you do for me.",
];

// Edit these messages to change the random reassurance shown by the button.
const reassuranceMessages = [
  "The distance never changes how much I love you.",
  "You never have to earn my love. I love you for who you are, baby.",
  "I’m proud of you, even on the days you don’t feel proud of yourself.",
  "You can always be honest with me about how you’re feeling. I’m here to listen.",
  "You’re beautiful to me, inside and out, gorgeous.",
  "I choose you, and I’m grateful we’re building our future together.",
  "Even on busy days, you’re still in my thoughts.",
  "You don’t have to face hard days alone. I’m here for you.",
  "I miss you because you mean so much to me.",
  "No matter how far apart we are tonight, you’re close to my heart.",
  "You don’t need to have everything figured out for me to love you.",
  "It’s okay to have difficult days. You can always talk to me.",
  "I believe in you, and I’ll be cheering you on from here.",
  "You deserve patience, kindness, and care—including from yourself.",
  "If you need comfort, laughter, or someone to listen, I’m here.",
  "We’re on the same team, even when the miles make things hard.",
  "You can take things one moment at a time. I’ll be here beside you in the ways I can.",
  "You are cherished, appreciated, and deeply loved.",
  "A quiet day or a busy day doesn’t make me love you any less.",
  "I’m thankful for you, and I don’t take us for granted.",
];

function finishCountdown() {
  if (countdownEnded) return;
  countdownEnded = true;
  countdownState.hidden = true;
  revealGate.hidden = false;
  letterLockedMessage.textContent = "Your New Year letter is ready, Hadi.";
  letterOpenButton.hidden = false;
  notesLocked.hidden = true;
  notesContent.hidden = false;
  reasonsLocked.hidden = true;
  reasonsContent.hidden = false;
}

function updateCountdown() {
  const remaining = target.getTime() - Date.now();
  if (remaining <= 0) {
    finishCountdown();
    return;
  }

  const seconds = Math.floor(remaining / 1000);
  parts.days.textContent = String(Math.floor(seconds / 86400)).padStart(3, "0");
  parts.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  parts.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  parts.seconds.textContent = String(seconds % 60).padStart(2, "0");
}

function getViewFromHash() {
  const requestedView = window.location.hash.slice(1);
  return pageViews.some((view) => view.dataset.pageView === requestedView)
    ? requestedView
    : "home";
}

function showView(name, { focusHeading = false } = {}) {
  const nextView = pageViews.find((view) => view.dataset.pageView === name);
  if (!nextView) return;

  const viewChanged = currentView !== name;
  pageViews.forEach((view) => {
    const isCurrent = view === nextView;
    view.hidden = !isCurrent;
    if (isCurrent && viewChanged) {
      view.classList.remove("is-active");
      void view.offsetWidth;
      view.classList.add("is-active");
    } else if (!isCurrent) {
      view.classList.remove("is-active");
    }
  });
  navLinks.forEach((link) => {
    if (link.dataset.viewLink === name) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  currentView = name;

  if (focusHeading) {
    const heading = name === "my-letter" && letterOpened
      ? revealHeadline
      : name === "little-notes"
        ? (countdownEnded ? notesContent : notesLocked).querySelector("[data-view-heading]")
        : name === "reasons"
          ? (countdownEnded ? reasonsContent : reasonsLocked).querySelector("[data-view-heading]")
          : nextView.querySelector("[data-view-heading]");
    window.scrollTo({ top: 0, behavior: "auto" });
    heading?.focus({ preventScroll: true });
  }
}

function navigateToView(name, { focusHeading = true } = {}) {
  const nextHash = `#${name}`;
  if (window.location.hash !== nextHash) {
    window.history.pushState({ view: name }, "", nextHash);
  }
  showView(name, { focusHeading });
}

function openLetter() {
  if (!countdownEnded) return;
  letterOpened = true;
  letterLocked.hidden = true;
  reveal.hidden = false;
  surprise.classList.add("is-revealed");
  letterView.classList.add("is-revealed");
  navigateToView("my-letter");
}

revealButton.addEventListener("click", openLetter);
letterOpenButton.addEventListener("click", openLetter);

viewLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigateToView(link.dataset.viewLink);
  });
});

window.addEventListener("popstate", () => {
  showView(getViewFromHash(), { focusHeading: true });
});

voiceNoteButton.addEventListener("click", () => {
  const isOpening = voiceNoteCards.hidden;
  voiceNoteCards.hidden = !isOpening;
  voiceNoteButton.setAttribute("aria-expanded", String(isOpening));
  voiceNoteButton.textContent = isOpening
    ? "Hide voice messages 🩵"
    : "Hear something from me 🩵";

  if (!isOpening) {
    voiceNoteCards.querySelectorAll(".voice-message-button").forEach((button) => {
      const player = document.getElementById(button.getAttribute("aria-controls"));
      player.pause();
      player.hidden = true;
      button.setAttribute("aria-expanded", "false");
      button.textContent = button.dataset.playLabel;
    });
  }
});

missYouButton.addEventListener("click", () => {
  const isOpeningNote = missYouContent.hidden;
  missYouContent.hidden = !isOpeningNote;
  missYouButton.setAttribute("aria-expanded", String(isOpeningNote));
  missYouButton.textContent = isOpeningNote
    ? "Close this note 🩵"
    : "Open when you miss me 🩵";
});

document.querySelectorAll(".voice-note-player").forEach((player) => {
  const placeholder = player.nextElementSibling;
  player.addEventListener("loadedmetadata", () => {
    placeholder.hidden = true;
  });
  player.addEventListener("error", () => {
    placeholder.hidden = false;
  });
  player.load();
});

document.querySelectorAll(".voice-message-button").forEach((button) => {
  const player = document.getElementById(button.getAttribute("aria-controls"));

  button.addEventListener("click", () => {
    const isOpening = player.hidden;
    player.hidden = !isOpening;
    button.setAttribute("aria-expanded", String(isOpening));
    button.textContent = isOpening ? button.dataset.hideLabel : button.dataset.playLabel;

    if (!isOpening) player.pause();
  });
});

document.querySelectorAll(".memory-photo-image").forEach((image) => {
  const photo = image.closest(".memory-photo");
  const placeholder = image.nextElementSibling;
  const showImage = () => {
    photo.classList.add("has-photo");
    image.hidden = false;
    placeholder.hidden = true;
  };
  const showPlaceholder = () => {
    photo.classList.remove("has-photo");
    image.hidden = true;
    placeholder.hidden = false;
  };

  image.addEventListener("load", showImage);
  image.addEventListener("error", showPlaceholder);
  if (image.complete) {
    image.naturalWidth > 0 ? showImage() : showPlaceholder();
  }
});

document.querySelectorAll(".memory-toggle").forEach((button) => {
  const detail = document.getElementById(button.getAttribute("aria-controls"));
  const title = button.closest(".memory-card").querySelector("h3").textContent;

  button.addEventListener("click", () => {
    const isOpening = detail.hidden;
    detail.hidden = !isOpening;
    button.setAttribute("aria-expanded", String(isOpening));
    button.textContent = isOpening ? "Close this memory 🩵" : "Open this memory 🩵";
    button.setAttribute("aria-label", `${isOpening ? "Close" : "Open"} memory: ${title}`);
  });
});

function setupRandomMessage(button, output, messages) {
  let previousIndex = -1;

  button.addEventListener("click", () => {
    const choices = messages
      .map((text, index) => ({ text, index }))
      .filter(({ index }) => index !== previousIndex);
    const choice = choices[Math.floor(Math.random() * choices.length)];
    previousIndex = choice.index;
    output.textContent = choice.text;
    output.hidden = false;
  });
}

setupRandomMessage(loveReasonButton, loveReasonMessage, loveReasons);
setupRandomMessage(reassuranceButton, reassuranceMessage, reassuranceMessages);

const isLocalPreviewHost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const previewParams = new URLSearchParams(window.location.search);
const isButtonPreview = isLocalPreviewHost && previewParams.get("letter-button") === "1";
const isOpenedLetterPreview = isLocalPreviewHost && previewParams.get("letter-opened") === "1";

if (isButtonPreview || isOpenedLetterPreview) {
  finishCountdown();
  document.documentElement.classList.add("letter-button-preview");
}

if (isOpenedLetterPreview) {
  letterOpened = true;
  letterLocked.hidden = true;
  reveal.hidden = false;
  surprise.classList.add("is-revealed");
  letterView.classList.add("is-revealed");
}

const initialView = isOpenedLetterPreview
  ? "my-letter"
  : isButtonPreview
    ? "home"
    : getViewFromHash();
showView(initialView);
updateCountdown();
setInterval(updateCountdown, 1000);
