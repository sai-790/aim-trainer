const gameArea = document.getElementById("gameArea");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("startBtn");

let score = 0;
let timeLeft = 30;
let timer;
let gameRunning = false;

function createTarget() {
    // Remove old target
    const oldTarget = document.querySelector(".target");
    if (oldTarget) {
        oldTarget.remove();
    }

    // Create new target
    const target = document.createElement("div");
    target.classList.add("target");

    // Random position
    const maxX = gameArea.clientWidth - 60;
    const maxY = gameArea.clientHeight - 60;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    target.style.left = x + "px";
    target.style.top = y + "px";

    target.addEventListener("click", () => {
        if (!gameRunning) return;

        score++;
        scoreDisplay.textContent = score;

        createTarget();
    });

    gameArea.appendChild(target);
}

function startGame() {
    score = 0;
    timeLeft = 30;
    gameRunning = true;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;

    startBtn.disabled = true;

    createTarget();

    timer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    gameRunning = false;

    clearInterval(timer);

    const target = document.querySelector(".target");
    if (target) {
        target.remove();
    }

    alert(`🎯 Game Over!\n\nYour Score: ${score}`);

    startBtn.disabled = false;
}

startBtn.addEventListener("click", startGame);