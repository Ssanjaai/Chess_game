//real chessboard data
let board = [
  ["br", "bn", "bb", "bq", "bk", "bb", "bn", "br"],
  ["bp", "bp", "bp", "bp", "bp", "bp", "bp", "bp"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["wp", "wp", "wp", "wp", "wp", "wp", "wp", "wp"],
  ["wr", "wn", "wb", "wq", "wk", "wb", "wn", "wr"],
];
//render function

let selectedSquare = null;
let currentPlayer = "w";
let validMove = false;
let whiteKingMoved = false;
let blackKingMoved = false;
let whiteRookLeftMoved = false;
let whiteRookRightMoved = false;
let blackRookLeftMoved = false;
let blackRookRightMoved = false;
let validMoves = []; // store valid moves for highlighting

function isPathClear(fromRow, fromCol, toRow, toCol) {
  let stepRow = toRow === fromRow ? 0 : toRow > fromRow ? 1 : -1;
  let stepCol = toCol === fromCol ? 0 : toCol > fromCol ? 1 : -1;

  let checkRow = fromRow + stepRow;
  let checkCol = fromCol + stepCol;

  while (checkRow !== toRow || checkCol !== toCol) {
    if (board[checkRow][checkCol] !== "") {
      return false;
    }
    checkRow += stepRow;
    checkCol += stepCol;
  }

  return true;
}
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
function renderBoard() {
  //sselect for the chess id
  let chess = document.getElementById("chess");
  //clear{empty} for the chess div
  chess.innerHTML = "";
  //create 64 div and create class(white,black)
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      let square = document.createElement("div");
      //set square color
      if ((row + col) % 2 === 0) {
        square.classList.add("white");
      } else {
        square.classList.add("black");
      }
      //highlight color
      // highlight selected square
      if (
        selectedSquare &&
        selectedSquare.row === row &&
        selectedSquare.col === col
      ) {
        square.classList.add("selected");
      }

      // highlight valid moves
      for (let move of validMoves) {
        if (move.row === row && move.col === col) {
          square.classList.add("valid-move");
        }
      }

      //if piece place the board
      let piece = board[row][col];
      if (piece !== "") {
        //create img tag
        let img = document.createElement("img");
        img.src = "image/" + piece + ".png";
        //adding indiual div
        square.appendChild(img);
      }
      //CLICK EVENT
      square.addEventListener("click", function () {
        //first click
        let pieceClicked = board[row][col];

        // If clicking empty square or opponent piece after selecting, handle move later
        if (
          selectedSquare === null ||
          (pieceClicked !== "" && pieceClicked[0] === currentPlayer)
        ) {
          if (pieceClicked !== "" && pieceClicked[0] === currentPlayer) {
            // Select this piece
            selectedSquare = { row, col };

            // Recompute valid moves for this new piece

            // Recompute valid moves for this new piece
            validMoves = [];

            for (let r = 0; r < 8; r++) {
              for (let c = 0; c < 8; c++) {
                if (!isValidMove(row, col, r, c)) continue;

                let piece = board[row][col];

                // normal moves
                if (isValidMove(row, col, r, c)) {
                  if (
                    (piece[1] === "r" ||
                      piece[1] === "b" ||
                      piece[1] === "q") &&
                    !isPathClear(row, col, r, c)
                  ) {
                    continue;
                  }
                }

                // ⭐ ADD CASTLING SUPPORT HERE
                if (
                  piece === "wk" &&
                  row === 7 &&
                  col === 4 &&
                  !whiteKingMoved
                ) {
                  // kingside
                  if (
                    !whiteRookRightMoved &&
                    board[7][5] === "" &&
                    board[7][6] === ""
                  ) {
                    validMoves.push({ row: 7, col: 6 });
                  }

                  // queenside
                  if (
                    !whiteRookLeftMoved &&
                    board[7][1] === "" &&
                    board[7][2] === "" &&
                    board[7][3] === ""
                  ) {
                    validMoves.push({ row: 7, col: 2 });
                  }
                }

                if (
                  piece === "bk" &&
                  row === 0 &&
                  col === 4 &&
                  !blackKingMoved
                ) {
                  // kingside
                  if (
                    !blackRookRightMoved &&
                    board[0][5] === "" &&
                    board[0][6] === ""
                  ) {
                    validMoves.push({ row: 0, col: 6 });
                  }

                  // queenside
                  if (
                    !blackRookLeftMoved &&
                    board[0][1] === "" &&
                    board[0][2] === "" &&
                    board[0][3] === ""
                  ) {
                    validMoves.push({ row: 0, col: 2 });
                  }
                }

                let tempBoard = board.map((x) => [...x]);

                tempBoard[r][c] = tempBoard[row][col];
                tempBoard[row][col] = "";

                let originalBoard = board;
                board = tempBoard;

                if (!isKingInCheck(currentPlayer)) {
                  validMoves.push({ row: r, col: c });
                }

                board = originalBoard;
              }
            }
            renderBoard();
            return; // stop here, do not try to move yet
          }
        } else {
          //move
          let fromRow = selectedSquare.row;
          let fromCol = selectedSquare.col;
          let piece = board[fromRow][fromCol];
          let validMove = validMoves.some(
            (m) => m.row === row && m.col === col,
          );
          // same color another click to select
          if (board[row][col] != "" && board[row][col][0] === currentPlayer) {
            selectedSquare = { row, col };
            renderBoard();
            return;
          }
          //white and black pawn logic
          pawnmove(piece, fromRow, fromCol, row, col);
          //Rook movement
          rookMove(piece, fromRow, fromCol, row, col);
          //Knight movement
          knightMove(piece, fromRow, fromCol, row, col);
          //King movement
          kingMove(piece, fromRow, fromCol, row, col);
          //Bishop movement
          bishopMove(piece, fromRow, fromCol, row, col);
          //queen movement
          queenMove(piece, fromRow, fromCol, row, col);
          //only move if vaild
          if (validMove) {
            //----- simulate movement to prevent leaving king check-----
            let tempBoard = board.map((r) => [...r]); // deep copy
            tempBoard[row][col] = tempBoard[fromRow][fromCol];
            tempBoard[fromRow][fromCol] = "";

            let originalBoard = board;
            board = tempBoard;
            if (isKingInCheck(currentPlayer)) {
              console.log("Illegal move! king could be in check");
              board = originalBoard; //restore
              selectedSquare = null;
              renderBoard();
              return; //move block
            }
            board = originalBoard; // restore , move safe

            //----Apply the move---

            board[row][col] = piece;
            board[fromRow][fromCol] = "";

            // ADD THIS PART HERE
            // track king movement
            if (piece === "wk") whiteKingMoved = true;
            if (piece === "bk") blackKingMoved = true;

            // track rook movement
            if (piece === "wr" && fromCol === 0) whiteRookLeftMoved = true;
            if (piece === "wr" && fromCol === 7) whiteRookRightMoved = true;

            if (piece === "br" && fromCol === 0) blackRookLeftMoved = true;
            if (piece === "br" && fromCol === 7) blackRookRightMoved = true;

            // Pawn Promotion
            if (piece === "wp" && row === 0) {
              board[row][col] = "wq";
            }

            if (piece === "bp" && row === 7) {
              board[row][col] = "bq";
            }

            selectedSquare = null;
            validMoves = []; // clear old dots
            currentPlayer = currentPlayer === "w" ? "b" : "w";

            if (isKingInCheck(currentPlayer)) {
              if (!hasAnyLegalMoves(currentPlayer)) {
                alert(
                  "CHECKMATE! " +
                    (currentPlayer === "w" ? "Black" : "White") +
                    "wins!",
                );
                return;
              } else {
                alert("CHECK!");
              }
            }
            renderBoard();
          }
        }
      });

      chess.appendChild(square);
    }
  }
}
renderBoard();
//iskingcheck function

//hasanylegalmoves
