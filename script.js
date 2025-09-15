const board = document.getElementById("sudoku-board");

// Create Sudoku grid
function createBoard() {
    for (let i = 0; i < 81; i++) {
        let input = document.createElement("input");
        input.type = "text";
        input.classList.add("cell");
        input.maxLength = 1;
        input.dataset.index = i;
        input.addEventListener("input", (e) => {
            if (!/^[1-9]?$/.test(e.target.value)) e.target.value = "";
        });
        board.appendChild(input);
    }
}

createBoard();

// Convert board input to a 2D array
function getBoardMatrix() {
    let matrix = [];
    let inputs = document.querySelectorAll(".cell");
    for (let i = 0; i < 9; i++) {
        matrix.push([]);
        for (let j = 0; j < 9; j++) {
            let value = inputs[i * 9 + j].value;
            matrix[i].push(value ? parseInt(value) : 0);
        }
    }
    return matrix;
}

// Check if a number can be placed at (row, col)
function isValid(board, row, col, num) {
    for (let i = 0; i < 9; i++) {
        if (board[row][i] === num || board[i][col] === num) return false;
    }

    let startRow = Math.floor(row / 3) * 3;
    let startCol = Math.floor(col / 3) * 3;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[startRow + i][startCol + j] === num) return false;
        }
    }

    return true;
}

// Backtracking Sudoku Solver
function solve(board) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (board[row][col] === 0) {
                for (let num = 1; num <= 9; num++) {
                    if (isValid(board, row, col, num)) {
                        board[row][col] = num;
                        if (solve(board)) return true;
                        board[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

// Solve Sudoku and update UI
function solveSudoku() {
    let boardMatrix = getBoardMatrix();
    if (solve(boardMatrix)) {
        let inputs = document.querySelectorAll(".cell");
        for (let i = 0; i < 81; i++) {
            inputs[i].value = boardMatrix[Math.floor(i / 9)][i % 9];
        }
    } else {
        alert("No solution exists!");
    }
}

// Clear Sudoku board
function clearBoard() {
    document.querySelectorAll(".cell").forEach(cell => cell.value = "");
}
