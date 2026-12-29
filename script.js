const target = new Date(2027, 0, 1, 0, 0, 0, 0);
const parts = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
};
const message = document.querySelector("#message");

function updateCountdown() {
  const remaining = target.getTime() - Date.now();

  if (remaining <= 0) {
    Object.values(parts).forEach((part) => {
      part.textContent = "00";
    });
    parts.days.textContent = "000";
    message.textContent = "It's here. Happy New Year!";
    return;
  }

  const seconds = Math.floor(remaining / 1000);
  parts.days.textContent = String(Math.floor(seconds / 86400)).padStart(3, "0");
  parts.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  parts.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  parts.seconds.textContent = String(seconds % 60).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
