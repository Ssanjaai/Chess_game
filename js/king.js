function kingMove(piece, fromRow, fromCol, row, col) {
  if (piece === "wk" || piece === "bk") {
    let rowDiff = Math.abs(row - fromRow);
    let colDiff = Math.abs(col - fromCol);

    // normal king move
    if (rowDiff <= 1 && colDiff <= 1) {
      if (board[row][col] === "" || board[row][col][0] !== piece[0]) {
        validMove = true;
      }
    }

    // CASTLING
    if (piece === "wk" && !whiteKingMoved && fromRow === 7 && fromCol === 4) {
      // kingside
      if (row === 7 && col === 6 && !whiteRookRightMoved) {
        if (board[7][5] === "" && board[7][6] === "") {
          validMove = true;
          board[7][5] = "wr";
          board[7][7] = "";
        }
      }

      // queenside
      if (row === 7 && col === 2 && !whiteRookLeftMoved) {
        if (board[7][1] === "" && board[7][2] === "" && board[7][3] === "") {
          validMove = true;
          board[7][3] = "wr";
          board[7][0] = "";
        }
      }
    }

    if (piece === "bk" && !blackKingMoved && fromRow === 0 && fromCol === 4) {
      // kingside
      if (row === 0 && col === 6 && !blackRookRightMoved) {
        if (board[0][5] === "" && board[0][6] === "") {
          validMove = true;
          board[0][5] = "br";
          board[0][7] = "";
        }
      }

      // queenside
      if (row === 0 && col === 2 && !blackRookLeftMoved) {
        if (board[0][1] === "" && board[0][2] === "" && board[0][3] === "") {
          validMove = true;
          board[0][3] = "br";
          board[0][0] = "";
        }
      }
    }
  }
}
