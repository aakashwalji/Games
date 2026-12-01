const cells = document.querySelectorAll(".cell");
const resetBtn = document.querySelector("#reset-btn");
const status = document.querySelector("#status");

let currentPlayer = "O";
let gameOver = false;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Handle a click on a cell
cells.forEach((cell) => {
    cell.addEventListener("click", () => {
        // Ignore clicks on filled cells or after the game has ended
        if (gameOver || cell.textContent !== "") return;

        cell.textContent = currentPlayer;
        cell.classList.add("taken", currentPlayer.toLowerCase());

        if (checkWinner()) return;

        if (isDraw()) {
            status.textContent = "It's a draw!";
            gameOver = true;
            return;
        }

        currentPlayer = currentPlayer === "O" ? "X" : "O";
        status.textContent = "Player " + currentPlayer + "'s turn";
    });
});

// Check all winning patterns; returns true if someone won
function checkWinner() {
    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        const val = cells[a].textContent;

        if (val !== "" && val === cells[b].textContent && val === cells[c].textContent) {
            pattern.forEach((i) => cells[i].classList.add("winning"));
            status.textContent = "🎉 Player " + val + " wins!";
            status.classList.add("win");
            gameOver = true;
            return true;
        }
    }
    return false;
}

// Draw = every cell is filled and nobody won
function isDraw() {
    return [...cells].every((cell) => cell.textContent !== "");
}

// Reset the board
function resetGame() {
    currentPlayer = "O";
    gameOver = false;
    status.textContent = "Player O's turn";
    status.classList.remove("win");

    cells.forEach((cell) => {
        cell.textContent = "";
        cell.className = "cell";
    });
}

resetBtn.addEventListener("click", resetGame);
