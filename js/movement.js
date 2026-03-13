function isValidMove(fromRow, fromCol, row, col) {
  let piece = board[fromRow][fromCol];
  if (piece === "") return false;

  if (board[row][col] !== "" && board[row][col][0] === piece[0]) return false;

  let rowDiff = Math.abs(row - fromRow);
  let colDiff = Math.abs(col - fromCol);

  // KING
  if (piece[1] === "k") {
    return rowDiff <= 1 && colDiff <= 1;
  }

  // KNIGHT
  if (piece[1] === "n") {
    return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2);
  }

  // ROOK
  if (piece[1] === "r") {
    return (
      (row === fromRow || col === fromCol) &&
      isPathClear(fromRow, fromCol, row, col)
    );
  }

  // BISHOP
  if (piece[1] === "b") {
    return rowDiff === colDiff && isPathClear(fromRow, fromCol, row, col);
  }

  // QUEEN
  if (piece[1] === "q") {
    return (
      (row === fromRow || col === fromCol || rowDiff === colDiff) &&
      isPathClear(fromRow, fromCol, row, col)
    );
  }

  // PAWN
  if (piece === "wp") {
    if (row === fromRow - 1 && col === fromCol && board[row][col] === "") {
      return true;
    }

    if (
      fromRow === 6 &&
      row === fromRow - 2 &&
      col === fromCol &&
      board[fromRow - 1][fromCol] === "" &&
      board[row][col] === ""
    ) {
      return true;
    }

    if (
      row === fromRow - 1 &&
      (col === fromCol - 1 || col === fromCol + 1) &&
      board[row][col] !== "" &&
      board[row][col][0] === "b"
    ) {
      return true;
    }
  }

  if (piece === "bp") {
    if (row === fromRow + 1 && col === fromCol && board[row][col] === "") {
      return true;
    }

    if (
      fromRow === 1 &&
      row === fromRow + 2 &&
      col === fromCol &&
      board[fromRow + 1][fromCol] === "" &&
      board[row][col] === ""
    ) {
      return true;
    }

    if (
      row === fromRow + 1 &&
      (col === fromCol - 1 || col === fromCol + 1) &&
      board[row][col] !== "" &&
      board[row][col][0] === "w"
    ) {
      return true;
    }
  }

  return false;
}
