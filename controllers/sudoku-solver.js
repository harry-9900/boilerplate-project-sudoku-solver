class SudokuSolver {
  validate(puzzleString) {
    if (!puzzleString) {
      return { valid: false, error: 'Required field missing' };
    }
    if (puzzleString.length !== 81) {
      return { valid: false, error: 'Expected puzzle to be 81 characters long' };
    }
    if (/[^1-9.]/.test(puzzleString)) {
      return { valid: false, error: 'Invalid characters in puzzle' };
    }
    return { valid: true };
  }

  checkRowPlacement(puzzleString, row, column, value) {
    const startIdx = row * 9;
    for (let c = 0; c < 9; c++) {
      if (c === column) continue;
      if (puzzleString[startIdx + c] === String(value)) {
        return false;
      }
    }
    return true;
  }

  checkColPlacement(puzzleString, row, column, value) {
    for (let r = 0; r < 9; r++) {
      if (r === row) continue;
      if (puzzleString[r * 9 + column] === String(value)) {
        return false;
      }
    }
    return true;
  }

  checkRegionPlacement(puzzleString, row, column, value) {
    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(column / 3) * 3;

    for (let r = startRow; r < startRow + 3; r++) {
      for (let c = startCol; c < startCol + 3; c++) {
        if (r === row && c === column) continue;
        if (puzzleString[r * 9 + c] === String(value)) {
          return false;
        }
      }
    }
    return true;
  }

  solve(puzzleString) {
    const validation = this.validate(puzzleString);
    if (!validation.valid) {
      return false;
    }

    const board = puzzleString.split('');

    for (let i = 0; i < 81; i++) {
      if (board[i] !== '.') {
        const r = Math.floor(i / 9);
        const c = i % 9;
        const val = board[i];
        const currentStr = board.join('');
        if (
          !this.checkRowPlacement(currentStr, r, c, val) ||
          !this.checkColPlacement(currentStr, r, c, val) ||
          !this.checkRegionPlacement(currentStr, r, c, val)
        ) {
          return false;
        }
      }
    }

    const backtrack = () => {
      const emptyIndex = board.indexOf('.');
      if (emptyIndex === -1) {
        return true;
      }

      const row = Math.floor(emptyIndex / 9);
      const col = emptyIndex % 9;
      const currentStr = board.join('');

      for (let num = 1; num <= 9; num++) {
        const val = String(num);
        if (
          this.checkRowPlacement(currentStr, row, col, val) &&
          this.checkColPlacement(currentStr, row, col, val) &&
          this.checkRegionPlacement(currentStr, row, col, val)
        ) {
          board[emptyIndex] = val;
          if (backtrack()) {
            return true;
          }
          board[emptyIndex] = '.';
        }
      }
      return false;
    };

    if (backtrack()) {
      return board.join('');
    }
    return false;
  }
}

module.exports = SudokuSolver;