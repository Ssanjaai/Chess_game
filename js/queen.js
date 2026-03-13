function queenMove(piece, fromRow, fromCol, row, col) {
  if (piece === "wq" || piece === "bq") {
    let rowDiff = Math.abs(row - fromRow);
    let colDiff = Math.abs(col - fromCol);

    // rook style move OR bishop style move
    if (
      (row === fromRow || col === fromCol || rowDiff === colDiff) &&
      isPathClear(fromRow, fromCol, row, col)
    ) {
      if (board[row][col] === "" || board[row][col][0] !== piece[0]) {
        validMove = true;
      }
    }
  }
}
