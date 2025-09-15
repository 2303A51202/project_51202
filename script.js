const box = document.getElementById("box");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const startButton = document.getElementById("start-button");

let score = 0;
let timeLeft = 30;
let gameInterval;
let boxTimeout;

function startGame() {
  score = 0;
  timeLeft = 30;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  startButton.disabled = true;

  moveBox();
  box.style.display = "block";

  gameInterval = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(gameInterval);
  clearTimeout(boxTimeout);
  box.style.display = "none";
  alert(`Time's up! Your score: ${score}`);
  startButton.disabled = false;
}

function moveBox() {
  const maxWidth = window.innerWidth - 60;
  const maxHeight = window.innerHeight - 60;

  const randomX = Math.floor(Math.random() * maxWidth);
  const randomY = Math.floor(Math.random() * maxHeight);

  box.style.left = `${randomX}px`;
  box.style.top = `${randomY}px`;

  boxTimeout = setTimeout(moveBox, 1000);
}

box.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = score;
  moveBox(); // Move the box immediately
});

startButton.addEventListener("click", startGame);
