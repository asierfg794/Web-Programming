// Gameboard Module (IIFE - Module Pattern)
const Gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;
    
    const setMark = (index, mark) => {
        if (board[index] === "") {
            board[index] = mark;
            return true;
        }
        return false;
    };

    const reset = () => {
        board = ["", "", "", "", "", "", "", "", ""];
    };

    const isFull = () => board.every(cell => cell !== "");

    return { getBoard, setMark, reset, isFull };
})();

// Player Factory
const Player = (name, mark) => {
    return { name, mark };
};

// Game Controller Module (IIFE - Module Pattern)
const GameController = (() => {
    let players = [];
    let currentPlayerIndex = 0;
    let gameOver = false;

    const winningCombinations = [
        [0, 1, 2], // Top row
        [3, 4, 5], // Middle row
        [6, 7, 8], // Bottom row
        [0, 3, 6], // Left column
        [1, 4, 7], // Middle column
        [2, 5, 8], // Right column
        [0, 4, 8], // Diagonal \
        [2, 4, 6]  // Diagonal /
    ];

    const initializePlayers = (player1Name, player2Name) => {
        const name1 = player1Name.trim() || "Player 1";
        const name2 = player2Name.trim() || "Player 2";
        players = [
            Player(name1, "X"),
            Player(name2, "O")
        ];
        currentPlayerIndex = 0;
        gameOver = false;
    };

    const getCurrentPlayer = () => players[currentPlayerIndex];

    const switchPlayer = () => {
        currentPlayerIndex = currentPlayerIndex === 0 ? 1 : 0;
    };

    const checkWinner = () => {
        const board = Gameboard.getBoard();
        
        for (let combination of winningCombinations) {
            const [a, b, c] = combination;
            if (board[a] !== "" && 
                board[a] === board[b] && 
                board[a] === board[c]) {
                return { winner: getCurrentPlayer(), winningLine: combination };
            }
        }
        return null;
    };

    const checkTie = () => {
        return Gameboard.isFull() && !checkWinner();
    };

    const playTurn = (index) => {
        if (gameOver) return false;

        const currentPlayer = getCurrentPlayer();
        const markPlaced = Gameboard.setMark(index, currentPlayer.mark);

        if (!markPlaced) return false;

        // Check for winner
        const winnerResult = checkWinner();
        if (winnerResult) {
            gameOver = true;
            return { type: "win", player: winnerResult.winner, winningLine: winnerResult.winningLine };
        }

        // Check for tie
        if (checkTie()) {
            gameOver = true;
            return { type: "tie" };
        }

        // Switch player
        switchPlayer();
        return { type: "continue" };
    };

    const resetGame = () => {
        Gameboard.reset();
        currentPlayerIndex = 0;
        gameOver = false;
    };

    const isGameOver = () => gameOver;

    return {
        initializePlayers,
        getCurrentPlayer,
        playTurn,
        resetGame,
        isGameOver
    };
})();

// Display Controller Module (IIFE - Module Pattern)
const DisplayController = (() => {
    const setupScreen = document.getElementById("setupScreen");
    const gameScreen = document.getElementById("gameScreen");
    const gameboard = document.getElementById("gameboard");
    const currentPlayerDiv = document.getElementById("currentPlayer");
    const resultMessage = document.getElementById("resultMessage");
    const startBtn = document.getElementById("startBtn");
    const restartBtn = document.getElementById("restartBtn");
    const newGameBtn = document.getElementById("newGameBtn");
    const player1Input = document.getElementById("player1Name");
    const player2Input = document.getElementById("player2Name");

    const cells = document.querySelectorAll(".cell");

    const init = () => {
        startBtn.addEventListener("click", startGame);
        restartBtn.addEventListener("click", restartGame);
        newGameBtn.addEventListener("click", newGame);

        cells.forEach(cell => {
            cell.addEventListener("click", handleCellClick);
        });
    };

    const startGame = () => {
        const player1Name = player1Input.value;
        const player2Name = player2Input.value;

        GameController.initializePlayers(player1Name, player2Name);
        
        setupScreen.classList.add("hidden");
        gameScreen.classList.remove("hidden");
        
        updateDisplay();
    };

    const handleCellClick = (e) => {
        if (GameController.isGameOver()) return;

        const index = parseInt(e.target.dataset.index);
        const cell = e.target;

        if (cell.classList.contains("taken")) return;

        const result = GameController.playTurn(index);

        if (result) {
            updateDisplay();

            if (result.type === "win") {
                showWinner(result.player, result.winningLine);
            } else if (result.type === "tie") {
                showTie();
            }
        }
    };

    const updateDisplay = () => {
        const board = Gameboard.getBoard();
        
        cells.forEach((cell, index) => {
            cell.textContent = board[index];
            cell.className = "cell";
            
            if (board[index] !== "") {
                cell.classList.add("taken");
                cell.classList.add(board[index].toLowerCase());
            }
        });

        if (!GameController.isGameOver()) {
            const currentPlayer = GameController.getCurrentPlayer();
            currentPlayerDiv.textContent = `Turn for: ${currentPlayer.name} (${currentPlayer.mark})`;
        }
    };

    const showWinner = (player, winningLine) => {
        currentPlayerDiv.textContent = "";
        resultMessage.textContent = `🎉 ${player.name} has won!`;
        resultMessage.className = "result-message winner";
        resultMessage.classList.remove("hidden");

        // Highlight winning cells
        winningLine.forEach(index => {
            cells[index].classList.add("winning");
        });
    };

    const showTie = () => {
        currentPlayerDiv.textContent = "";
        resultMessage.textContent = "🤝 It's a tie!";
        resultMessage.className = "result-message tie";
        resultMessage.classList.remove("hidden");
    };

    const restartGame = () => {
        GameController.resetGame();
        resultMessage.classList.add("hidden");
        updateDisplay();
    };

    const newGame = () => {
        GameController.resetGame();
        resultMessage.classList.add("hidden");
        gameScreen.classList.add("hidden");
        setupScreen.classList.remove("hidden");
        player1Input.value = "";
        player2Input.value = "";
        
        cells.forEach(cell => {
            cell.textContent = "";
            cell.className = "cell";
        });
    };

    return { init };
})();

// Initialize the game when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    DisplayController.init();
});