let timerDisplay = document.querySelector('.timerDisplay');
let startBtn = document.getElementById('startBtn');
let stopBtn = document.getElementById('stopBtn');
let resetBtn = document.getElementById('resetBtn');
let lapBtn = document.getElementById('lapBtn');
let laps = document.getElementById('laps');

let startSound = document.getElementById('startSound');
let stopSound = document.getElementById('stopSound');
let lapSound = document.getElementById('lapSound');
let resetSound = document.getElementById('resetSound');

let msec = 0, secs = 0, mins = 0;
let timerId = null;
let running = false;

/* Start */
startBtn.onclick = () => {
  if (!running) {
    startSound.play();
    running = true;
    timerId = setInterval(startTimer, 10);
  }
};

/* Pause */
stopBtn.onclick = () => {
  stopSound.play();
  clearInterval(timerId);
  running = false;
};

/* Reset */
resetBtn.onclick = () => {
  resetSound.play();
  clearInterval(timerId);
  running = false;
  msec = secs = mins = 0;
  timerDisplay.innerHTML = "00 : 00 : 00";
  laps.innerHTML = "";
};

/* Lap */
lapBtn.onclick = () => {
  if (running) {
    lapSound.play();
    const li = document.createElement("li");
    li.textContent = timerDisplay.innerHTML;
    laps.appendChild(li);
  }
};

/* Timer Logic */
function startTimer() {
  msec++;
  if (msec === 100) {
    msec = 0;
    secs++;
    if (secs === 60) {
      secs = 0;
      mins++;
    }
  }

  timerDisplay.innerHTML =
    `${mins < 10 ? "0"+mins : mins} : ${secs < 10 ? "0"+secs : secs} : ${msec < 10 ? "0"+msec : msec}`;
}

/* Dark / Light Mode */
document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("light");
};
