let startTime = 0;
let elapsed = 0;
let interval = null;

const display = document.getElementById("display");
const progress = document.querySelector(".progress");
const startBtn = document.getElementById("startBtn");

const RADIUS = 115;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/* 🔹 IMPORTANT: initialize SVG */
progress.style.strokeDasharray = CIRCUMFERENCE;
progress.style.strokeDashoffset = CIRCUMFERENCE;

function formatTime(ms) {
  const milliseconds = ms % 1000;
  const totalSeconds = Math.floor(ms / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(milliseconds).padStart(3, "0")}`;
}

function updateUI() {
  display.innerText = formatTime(elapsed);

  // progress based on seconds (60s loop)
  const seconds = (elapsed / 1000) % 60;
  const offset = CIRCUMFERENCE - (seconds / 60) * CIRCUMFERENCE;
  progress.style.strokeDashoffset = offset;
}

function start() {
  if (interval) return;

  startBtn.disabled = true;
  startTime = Date.now() - elapsed;

  interval = setInterval(() => {
    elapsed = Date.now() - startTime;
    updateUI();
  }, 10);
}

function pause() {
  clearInterval(interval);
  interval = null;
  startBtn.disabled = false;
}

function reset() {
  pause();
  elapsed = 0;
  display.innerText = "00:00:00:000";
  progress.style.strokeDashoffset = CIRCUMFERENCE;
  document.getElementById("laps").innerHTML = "";
}

function lap() {
  if (!interval) return;

  const laps = document.getElementById("laps");
  [...laps.children].forEach(li => li.classList.remove("latest"));

  const li = document.createElement("li");
  li.innerText = formatTime(elapsed);
  li.classList.add("latest");
  laps.appendChild(li);
}

/* Button bindings */
document.getElementById("startBtn").onclick = start;
document.getElementById("pauseBtn").onclick = pause;
document.getElementById("resetBtn").onclick = reset;
document.getElementById("lapBtn").onclick = lap;

/* Theme toggle */
document.getElementById("themeBtn").onclick = () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
};

/* Keyboard shortcut */
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    interval ? pause() : start();
  }
});