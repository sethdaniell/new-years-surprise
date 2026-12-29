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
let countdownEnded = false;

function updateCountdown() {
  const remaining = target.getTime() - Date.now();

  if (remaining <= 0) {
    if (!countdownEnded) {
      countdownState.hidden = true;
      revealGate.hidden = false;
      countdownEnded = true;
    }
    return;
  }

  const seconds = Math.floor(remaining / 1000);
  parts.days.textContent = String(Math.floor(seconds / 86400)).padStart(3, "0");
  parts.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  parts.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  parts.seconds.textContent = String(seconds % 60).padStart(2, "0");
}

revealButton.addEventListener("click", () => {
  revealGate.hidden = true;
  reveal.hidden = false;
  revealHeadline.focus();
});

updateCountdown();
setInterval(updateCountdown, 1000);
