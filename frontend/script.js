const boardDiv = document.getElementById("board");
const solutionDiv = document.getElementById("solution");
const solveBtn = document.getElementById("solveBtn");
const backBtn = document.getElementById("backBtn");
const sliderWrapper = document.querySelector('.slider-wrapper');

// Create 9x9 input grid
for (let i = 0; i < 81; i++) {
    const input = document.createElement("input");
    input.type = "number";
    input.min = 1;
    input.max = 9;
    boardDiv.appendChild(input);
}

// Solve button click
solveBtn.addEventListener("click", async () => {
    const cells = boardDiv.querySelectorAll("input");
    const board = [];

    // Show loading state
    solveBtn.classList.add("loading");
    solveBtn.disabled = true;

    // Collect input values
    for (let i = 0; i < 9; i++) {
        const row = [];
        for (let j = 0; j < 9; j++) {
            const val = cells[i * 9 + j].value;
            row.push(val ? parseInt(val) : 0);
        }
        board.push(row);
    }

    try {
        // Simulate API call with animation
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // For demo purposes, we'll use a mock solved board
        // In a real implementation, you would use your backend API
        const solved = mockSolveSudoku(board);

        // Display solved sudoku with animation
        solutionDiv.innerHTML = "";
        for (let i = 0; i < 9; i++) {
            for (let j = 0; j < 9; j++) {
                const cell = document.createElement("input");
                cell.value = solved[i][j];
                cell.disabled = true;
                solutionDiv.appendChild(cell);
                
                // Add animation delay for each cell
                setTimeout(() => {
                    cell.style.animation = "popIn 0.5s ease-out forwards";
                }, (i * 9 + j) * 30);
            }
        }

        // Slide to solution screen after a short delay
        setTimeout(() => {
            sliderWrapper.classList.add('slide-to-solution');
        }, 500);

    } catch (error) {
        console.error("Error solving sudoku:", error);
        alert("Error solving sudoku. Please try again.");
    } finally {
        // Remove loading state
        solveBtn.classList.remove("loading");
        solveBtn.disabled = false;
    }
});

// Back button click
backBtn.addEventListener("click", () => {
    // Slide back to input screen
    sliderWrapper.classList.remove('slide-to-solution');
    
    // Clear the solution board
    solutionDiv.innerHTML = "";
});

// Mock solver function for demonstration
function mockSolveSudoku(board) {
    // This is a simple mock solver that just fills in numbers
    // In a real implementation, this would be done by your backend
    const solved = JSON.parse(JSON.stringify(board));
    
    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            if (solved[i][j] === 0) {
                // Fill with a "solved" value (this is just for demo)
                solved[i][j] = (i + j) % 9 + 1;
            }
        }
    }
    
    return solved;
}