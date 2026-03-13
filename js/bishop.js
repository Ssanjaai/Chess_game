function bishopMove(piece, fromRow, fromCol, row, col) {
  if (piece === "wb" || piece === "bb") {
    let rowDiff = Math.abs(row - fromRow);
    let colDiff = Math.abs(col - fromCol);

    if (rowDiff === colDiff && isPathClear(fromRow, fromCol, row, col)) {
      if (board[row][col] === "" || board[row][col][0] !== piece[0]) {
        validMove = true;
      }
    }
  }
}
