let score = 1000;
let hints = 3;
let timer = 0;
let interval;
let currentBoard = [];
let solution = [];

// ======================= START GAME =======================

function startGame() {
    const difficulty = document.getElementById("difficulty").value;

    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");

    score = 1000;
    hints = 3;
    timer = 0;

    document.getElementById("score").innerText = "Score: 1000";

    clearInterval(interval);
    interval = setInterval(() => {
        timer++;
        score--;
        document.getElementById("timer").innerText = "Time: " + formatTime(timer);
        document.getElementById("score").innerText = "Score: " + score;
    }, 1000);

    generateSudoku(difficulty);
    renderGrid();
}

// ======================= GENERATOR =======================

function generateSudoku(difficulty) {
    solution = createEmptyBoard();
    fillBoard(solution);

    currentBoard = solution.map(row => [...row]);

    let cellsToRemove;

    if (difficulty === "easy") cellsToRemove = 30;
    else if (difficulty === "medium") cellsToRemove = 45;
    else cellsToRemove = 55;

    while (cellsToRemove > 0) {
        let r = Math.floor(Math.random() * 9);
        let c = Math.floor(Math.random() * 9);

        if (currentBoard[r][c] !== 0) {
            currentBoard[r][c] = 0;
            cellsToRemove--;
        }
    }
}

function createEmptyBoard() {
    return Array.from({ length: 9 }, () => Array(9).fill(0));
}

function fillBoard(board) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (board[row][col] === 0) {
                let numbers = shuffle([1,2,3,4,5,6,7,8,9]);
                for (let num of numbers) {
                    if (isValid(board, row, col, num)) {
                        board[row][col] = num;
                        if (fillBoard(board)) return true;
                        board[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

function isValid(board, row, col, num) {
    for (let i = 0; i < 9; i++) {
        if (board[row][i] === num) return false;
        if (board[i][col] === num) return false;
    }

    let startRow = row - row % 3;
    let startCol = col - col % 3;

    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            if (board[r + startRow][c + startCol] === num)
                return false;
        }
    }

    return true;
}

// ======================= RENDER =======================

function renderGrid() {
    const grid = document.getElementById("grid");
    grid.innerHTML = "";

    currentBoard.forEach((row, r) => {
        row.forEach((val, c) => {
            const input = document.createElement("input");
            input.className = "cell";
            if (c % 3 === 0) {
    input.style.borderLeft = "3px solid #333";
}
if (r % 3 === 0) {
    input.style.borderTop = "3px solid #333";
}
if (c === 8) {
    input.style.borderRight = "3px solid #333";
}
if (r === 8) {
    input.style.borderBottom = "3px solid #333";
}
            input.maxLength = 1;

            if (val !== 0) {
                input.value = val;
                input.disabled = true;
            }

            input.oninput = function() {
                validate(input, r, c);
            };

            grid.appendChild(input);
        });
    });
}

// ======================= VALIDATION =======================

function validate(el, r, c) {
    let value = parseInt(el.value);

    if (!value || value < 1 || value > 9) {
        el.classList.add("wrong");
        return;
    }

    if (value !== solution[r][c]) {
        el.classList.add("wrong");
        score -= 10;
    } else {
        el.classList.remove("wrong");
        currentBoard[r][c] = value;
    }

    document.getElementById("score").innerText = "Score: " + score;

    checkWin();
}

// ======================= WIN CHECK =======================

function checkWin() {
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (currentBoard[r][c] !== solution[r][c]) {
                return;
            }
        }
    }

    clearInterval(interval);
    alert("🎉 Congratulations! You solved it!\nFinal Score: " + score);
}

// ======================= HINT =======================

function giveHint() {
    if (hints <= 0) return;

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (currentBoard[r][c] === 0) {
                currentBoard[r][c] = solution[r][c];
                renderGrid();
                hints--;
                score -= 50;
                document.getElementById("score").innerText = "Score: " + score;
                return;
            }
        }
    }
}

// ======================= TIME FORMAT =======================

function formatTime(s) {
    return (
        Math.floor(s / 60).toString().padStart(2, "0") +
        ":" +
        (s % 60).toString().padStart(2, "0")
    );
}