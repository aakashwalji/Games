let gameSequence = [];
let userSequence = [];
let level = 0;
let started = false;

const displayBoard = document.querySelector("#display-board");
const buttons = ["red", "yellow", "purple", "green"];

//  Start Game on First Key Press
document.addEventListener("keypress", () => {
  if (!started) {
    started = true;
    levelUp();
  }
});

function levelUp() {
  userSequence = [];
  level++;
  displayBoard.innerText = `Level ${level}`;

  // Generate a random color
  const randomIndex = Math.floor(Math.random() * buttons.length);
  const randomColor = buttons[randomIndex];
  const randomButton = document.querySelector(`#${randomColor}`);

  gameSequence.push(randomColor);
  flashButton(randomButton);
}

function flashButton(button) {
  button.classList.add("btn-flash");
  setTimeout(() => {
    button.classList.remove("btn-flash");
  }, 150);
}

function handleButtonClick() {
  const clickedColor = this.id;
  userSequence.push(clickedColor);
  flashButton(this);
  checkUserSequence(userSequence.length - 1);
}

function checkUserSequence(currentIndex) {
  if (userSequence[currentIndex] === gameSequence[currentIndex]) {
    if (userSequence.length === gameSequence.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    // Game Over
    displayBoard.innerHTML = `Game Over! Your score was <b>${level}</b><br>Press any key to restart.`;
    document.body.style.backgroundColor = "#F03A47";
    setTimeout(() => {
      document.body.style.backgroundColor = "white";
    }, 200);
    resetGame();
  }
}

function resetGame() {
  gameSequence = [];
  userSequence = [];
  level = 0;
  started = false;
}

const allButtons = document.querySelectorAll(".btn");
allButtons.forEach((button) => {
  button.addEventListener("click", handleButtonClick);
});
