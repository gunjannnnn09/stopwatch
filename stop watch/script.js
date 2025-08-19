let minutes = 0, seconds = 0, milliseconds = 0;
let timer;
let running = false;

const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");

const displayMinutes = document.getElementById("minutes");
const displaySeconds = document.getElementById("seconds");
const displayMilliseconds = document.getElementById("milliseconds");

function startTimer() {
    if (!running) {
        running = true;
        timer = setInterval(() => {
            milliseconds += 10;
            if (milliseconds >= 1000) {
                milliseconds = 0;
                seconds++;
            }
            if (seconds >= 60) {
                seconds = 0;
                minutes++;
            }
            displayMinutes.textContent = String(minutes).padStart(2, "0");
            displaySeconds.textContent = String(seconds).padStart(2, "0");
            displayMilliseconds.textContent = String(milliseconds / 10).padStart(2, "0");
        }, 10);
    }
}

function stopTimer() {
    running = false;
    clearInterval(timer);
}

function resetTimer() {
    running = false;
    clearInterval(timer);
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    displayMinutes.textContent = "00";
    displaySeconds.textContent = "00";
    displayMilliseconds.textContent = "00";
}

startButton.addEventListener("click", startTimer);
stopButton.addEventListener("click", stopTimer);
resetButton.addEventListener("click", resetTimer);
