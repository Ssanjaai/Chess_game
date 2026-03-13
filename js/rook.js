function rookMove(piece, fromRow, fromCol, row, col) {
  if (piece === "wr" || piece === "br") {
    if (row === fromRow || col === fromCol) {
      if (isPathClear(fromRow, fromCol, row, col)) {
        if (board[row][col] === "" || board[row][col][0] !== piece[0]) {
          validMove = true;
        }
      }
    }
  }
}
