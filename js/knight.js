function knightMove(piece, fromRow, fromCol, row, col) {
  if (piece === "wn" || piece === "bn") {
    let rowDiff = Math.abs(row - fromRow);
    let colDiff = Math.abs(col - fromCol);

    // L-shaped move: 2+1 or 1+2
    if ((rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2)) {
      // cannot capture own piece
      if (board[row][col] === "" || board[row][col][0] !== piece[0]) {
        validMove = true;
      }
    }
  }
}
