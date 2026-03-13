function isKingInCheck(color) {
  let kingRow, kingCol;
  // find the king
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === color + "k") {
        kingRow = r;
        kingCol = c;
      }
    }
  }

  let opponent = color === "w" ? "b" : "w";

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      let piece = board[r][c];
      if (piece === "" || piece[0] !== opponent) continue;

      let fromRow = r,
        fromCol = c;
      let row = kingRow,
        col = kingCol;
      let validMove = false;

      // Pawn attack
      if (
        piece === "bp" &&
        row === fromRow + 1 &&
        (col === fromCol - 1 || col === fromCol + 1)
      ) {
        validMove = true;
      }

      if (
        piece === "wp" &&
        row === fromRow - 1 &&
        (col === fromCol - 1 || col === fromCol + 1)
      ) {
        validMove = true;
      }

      // Knight attack
      if (piece[1] === "n") {
        let rowDiff = Math.abs(row - fromRow);
        let colDiff = Math.abs(col - fromCol);
        if (
          (rowDiff === 2 && colDiff === 1) ||
          (rowDiff === 1 && colDiff === 2)
        ) {
          validMove = true;
        }
      }

      // King attack
      if (
        piece[1] === "k" &&
        Math.abs(row - fromRow) <= 1 &&
        Math.abs(col - fromCol) <= 1
      ) {
        validMove = true;
      }

      // Rook / Bishop / Queen
      if (piece[1] === "r" || piece[1] === "b" || piece[1] === "q") {
        let rowDiff = row - fromRow;
        let colDiff = col - fromCol;

        // Rook/Queen straight
        if (
          (piece[1] === "r" || piece[1] === "q") &&
          (row === fromRow || col === fromCol)
        ) {
          if (isPathClear(fromRow, fromCol, row, col)) {
            validMove = true;
          }
        }

        // Bishop/Queen diagonal
        if (
          (piece[1] === "b" || piece[1] === "q") &&
          Math.abs(rowDiff) === Math.abs(colDiff)
        ) {
          if (isPathClear(fromRow, fromCol, row, col)) {
            validMove = true;
          }
        }
      }

      if (validMove) return true; // king is in check
    }
  }

  return false; // king safe
}
