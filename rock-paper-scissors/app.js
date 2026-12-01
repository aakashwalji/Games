const WIN_SCORE = 5;
const EMOJI = { Rock: "✊", Paper: "✋", Scissors: "✌️" };
const BEATS = { Rock: "Scissors", Paper: "Rock", Scissors: "Paper" }; // key beats value
const KEYS = { r: "Rock", p: "Paper", s: "Scissors" };

let userScore = 0;
let compScore = 0;
let busy = false; // true while the countdown animation is running

const game = document.querySelector("#game");
const userScoreEl = document.querySelector("#user-score");
const compScoreEl = document.querySelector("#comp-score");
const userPick = document.querySelector("#user-pick");
const compPick = document.querySelector("#comp-pick");
const userText = document.querySelector("#user-text");
const compText = document.querySelector("#comp-text");
const msg = document.querySelector("#msg");
const choiceButtons = document.querySelectorAll(".choice");
const resetBtn = document.querySelector("#reset");

/* ---------- Background floating emojis ---------- */
const floaters = document.querySelector("#floaters");
for (let i = 0; i < 14; i++) {
    const el = document.createElement("span");
    el.className = "floater";
    el.textContent = Object.values(EMOJI)[i % 3];
    el.style.left = Math.random() * 100 + "%";
    el.style.fontSize = 24 + Math.random() * 40 + "px";
    el.style.animationDuration = 14 + Math.random() * 14 + "s";
    el.style.animationDelay = -Math.random() * 20 + "s";
    floaters.appendChild(el);
}

/* ---------- Effects ---------- */
function ripple(button, event) {
    const rect = button.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "ripple";
    // keyboard "clicks" have no position, so use the centre
    const fromKeyboard = event.detail === 0;
    dot.style.left = (fromKeyboard ? rect.width / 2 : event.clientX - rect.left) + "px";
    dot.style.top = (fromKeyboard ? rect.height / 2 : event.clientY - rect.top) + "px";
    button.appendChild(dot);
    setTimeout(() => dot.remove(), 600);
}

function confetti(amount) {
    const colors = ["#34d399", "#fbbf24", "#f472b6", "#60a5fa", "#a78bfa"];
    for (let i = 0; i < amount; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.setProperty("--dx", Math.random() * 200 - 100 + "px");
        piece.style.animationDelay = Math.random() * 0.4 + "s";
        document.body.appendChild(piece);
        setTimeout(() => piece.remove(), 2400);
    }
}

function shakeScreen() {
    game.classList.remove("shake");
    void game.offsetWidth; // restart animation
    game.classList.add("shake");
}

function bump(el) {
    el.classList.add("bump");
    setTimeout(() => el.classList.remove("bump"), 250);
}

/* ---------- Game helpers ---------- */
function getCompChoice() {
    const options = Object.keys(EMOJI);
    return options[Math.floor(Math.random() * options.length)];
}

function showMessage(text, result) {
    msg.textContent = text;
    msg.className = "msg " + result;
}

function setButtonsDisabled(state) {
    choiceButtons.forEach((btn) => (btn.disabled = state));
}

function showPicks(userChoice, compChoice, result) {
    userPick.textContent = EMOJI[userChoice];
    compPick.textContent = EMOJI[compChoice];
    userText.textContent = "You: " + userChoice;
    compText.textContent = "Computer: " + compChoice;

    const userClass = result === "win" ? "win" : result === "lose" ? "lose" : "draw";
    const compClass = result === "win" ? "lose" : result === "lose" ? "win" : "draw";
    userPick.className = "pick-circle pop " + userClass;
    compPick.className = "pick-circle pop " + compClass;
}

function finishRound(userChoice, compChoice) {
    let result;
    if (userChoice === compChoice) {
        result = "draw";
        showMessage("It's a draw!", "draw");
    } else if (BEATS[userChoice] === compChoice) {
        result = "win";
        userScore++;
        userScoreEl.textContent = userScore;
        bump(userScoreEl);
        showMessage("You win this round!", "win");
        confetti(25);
    } else {
        result = "lose";
        compScore++;
        compScoreEl.textContent = compScore;
        bump(compScoreEl);
        showMessage("Computer wins this round!", "lose");
        shakeScreen();
    }

    showPicks(userChoice, compChoice, result);

    // Match over?
    if (userScore === WIN_SCORE || compScore === WIN_SCORE) {
        const userWon = userScore === WIN_SCORE;
        showMessage(userWon ? "🏆 You won the match!" : "💻 Computer won the match!", userWon ? "win" : "lose");
        if (userWon) confetti(120);
        busy = false;
        return; // buttons stay disabled until reset
    }

    busy = false;
    setButtonsDisabled(false);
}

/* ---------- Play a round ---------- */
function playGame(userChoice) {
    if (busy) return;
    busy = true;
    setButtonsDisabled(true);

    // Countdown: both hands shake, then reveal
    userPick.textContent = "✊";
    compPick.textContent = "✊";
    userPick.className = "pick-circle thinking";
    compPick.className = "pick-circle thinking";
    userText.textContent = "You";
    compText.textContent = "Computer";
    showMessage("Rock... Paper... Scissors!", "");

    const compChoice = getCompChoice();
    setTimeout(() => finishRound(userChoice, compChoice), 800);
}

function resetGame() {
    userScore = 0;
    compScore = 0;
    busy = false;
    userScoreEl.textContent = 0;
    compScoreEl.textContent = 0;
    userPick.textContent = "❔";
    compPick.textContent = "❔";
    userPick.className = "pick-circle";
    compPick.className = "pick-circle";
    userText.textContent = "You";
    compText.textContent = "Computer";
    showMessage("Play your move!", "");
    setButtonsDisabled(false);
}

/* ---------- Events ---------- */
choiceButtons.forEach((btn) => {
    btn.addEventListener("click", (event) => {
        if (btn.disabled) return;
        ripple(btn, event);
        playGame(btn.dataset.choice);
    });
});

resetBtn.addEventListener("click", resetGame);

// Keyboard shortcuts: R, P, S
document.addEventListener("keydown", (event) => {
    const choice = KEYS[event.key.toLowerCase()];
    if (!choice || busy) return;
    document.querySelector(`[data-choice="${choice}"]`).click();
});
