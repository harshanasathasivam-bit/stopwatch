let timer = document.getElementById("timer");

let hours = 0, minutes = 0, seconds = 0;
let interval = null;
let isRunning = false;

function updateTimer() {
    seconds++;

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }
    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    timer.innerHTML = `${h}:${m}:${s}`;
}

document.getElementById("start").onclick = function () {
    if (!isRunning) {
        interval = setInterval(updateTimer, 1000);
        isRunning = true;
    }
};

document.getElementById("stop").onclick = function () {
    clearInterval(interval);
    isRunning = false;
};

document.getElementById("reset").onclick = function () {
    clearInterval(interval);
    hours = 0;
    minutes = 0;
    seconds = 0;
    timer.innerHTML = "00:00:00";
    isRunning = false;
};
