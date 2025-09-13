let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

const statusDisplay = document.getElementById("status");

function renderBoard() {
    const boardDiv = document.getElementById("game-board");
    boardDiv.innerHTML = "";
    board.forEach((cell, idx) => {
        const cellDiv = document.createElement("div");
        cellDiv.className = "square";
        cellDiv.textContent = cell;
        cellDiv.addEventListener("click", () => handleMove(idx));
        boardDiv.appendChild(cellDiv);
    });
}

function handleMove(idx) {
    if (!gameActive || board[idx] !== "") return;
    board[idx] = currentPlayer;
    renderBoard();
    if (checkWin()) {
        statusDisplay.textContent = `${currentPlayer} wins!`;
        gameActive = false;
    } else if (board.every(cell => cell !== "")) {
        statusDisplay.textContent = "It's a draw!";
        gameActive = false;
    } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusDisplay.textContent = `Current Player: ${currentPlayer}`;
    }
}

function checkWin() {
    const winPatterns = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];
    return winPatterns.some(pattern =>
        pattern.every(idx => board[idx] === currentPlayer)
    );
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    statusDisplay.textContent = `Current Player: ${currentPlayer}`;
    renderBoard();
}

window.onload = () => {
    statusDisplay.textContent = `Current Player: ${currentPlayer}`;
    renderBoard();
};
