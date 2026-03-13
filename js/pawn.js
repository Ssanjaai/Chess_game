function pawnmove(piece, fromRow, fromCol, row, col) {
  //white pawn
  if (piece === "wp") {
    // 1 step forward move
    if (row === fromRow - 1 && col === fromCol && board[row][col] === "") {
      validMove = true;
    }
    //2 step forward move
    if (
      fromRow === 6 &&
      row === fromRow - 2 &&
      col === fromCol &&
      board[fromRow - 2][fromCol] === "" &&
      board[row][col] === ""
    ) {
      validMove = true;
    }
    //diagonal capture left
    if (
      row === fromRow - 1 &&
      col === fromCol - 1 &&
      board[row][col] != "" &&
      board[row][col][0] === "b"
    ) {
      validMove = true;
    }
    //diagonal capture right
    if (
      row === fromRow - 1 &&
      col === fromCol + 1 &&
      board[row][col] != "" &&
      board[row][col][0] === "b"
    ) {
      validMove = true;
    }
  }
  //black pawn
  if (piece === "bp") {
    // 1 step forward move
    if (row === fromRow + 1 && col === fromCol && board[row][col] === "") {
      validMove = true;
    }
    // 2 step forward move
    if (
      fromRow === 1 &&
      row === fromRow + 2 &&
      col === fromCol &&
      board[fromRow + 1][fromCol] === "" &&
      board[row][col] === ""
    ) {
      validMove = true;
    }
    //diagonal capture left
    if (
      row === fromRow + 1 &&
      col === fromCol - 1 &&
      board[row][col] != "" &&
      board[row][col][0] === "w"
    ) {
      validMove = true;
    }
    //diagonal capture right
    if (
      row === fromRow + 1 &&
      col === fromCol + 1 &&
      board[row][col] != "" &&
      board[row][col][0] === "w"
    ) {
      validMove = true;
    }
  }
}
function pawnPromotion() {
  // Pawn Promotion
  if (piece === "wp" && row === 0) {
    board[row][col] = "wq";
  }

  if (piece === "bp" && row === 7) {
    board[row][col] = "bq";
  }
}
