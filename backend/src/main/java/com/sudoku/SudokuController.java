package com.sudoku;

import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = {"http://127.0.0.1:5500", "http://localhost:5500"}) // ✅ allows frontend connection
public class SudokuController {

    @PostMapping("/solve")
    public int[][] solveSudoku(@RequestBody int[][] board) {
        SudokuSolver.solve(board);
        return board;
    }
}
