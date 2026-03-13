function hasAnyLegalMoves(color) {
  for (let fromRow = 0; fromRow < 8; fromRow++) {
    for (let fromCol = 0; fromCol < 8; fromCol++) {
      let piece = board[fromRow][fromCol];
      if (piece === "" || piece[0] !== color) continue;

      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          // skip same square
          if (fromRow === row && fromCol === col) continue;

          // cannot capture same color
          if (board[row][col] !== "" && board[row][col][0] === color) continue;

          if (!isValidMove(fromRow, fromCol, row, col)) continue;

          let tempBoard = board.map((r) => [...r]);

          tempBoard[row][col] = tempBoard[fromRow][fromCol];
          tempBoard[fromRow][fromCol] = "";

          let originalBoard = board;
          board = tempBoard;

          let stillInCheck = isKingInCheck(color);

          board = originalBoard;

          if (!stillInCheck) {
            return true;
          }
        }
      }
    }
  }

  return false;
}
