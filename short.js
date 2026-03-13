// REAL CHESS BOARD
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

let selectedSquare = null;
let currentPlayer = "w";
let validMoves = [];

// CHECK PATH CLEAR
function isPathClear(fromRow, fromCol, toRow, toCol) {
  let stepRow = toRow === fromRow ? 0 : toRow > fromRow ? 1 : -1;
  let stepCol = toCol === fromCol ? 0 : toCol > fromCol ? 1 : -1;

  let r = fromRow + stepRow;
  let c = fromCol + stepCol;

  while (r !== toRow || c !== toCol) {
    if (board[r][c] !== "") {
      return false;
    }

    r += stepRow;
    c += stepCol;
  }

  return true;
}

// CHECK VALID MOVE
function isValidMove(fromRow, fromCol, row, col) {
  let piece = board[fromRow][fromCol];
  if (piece === "") return false;

  if (board[row][col] !== "" && board[row][col][0] === piece[0]) {
    return false;
  }

  if (piece === "wp" || piece === "bp") {
    return pawnMove(board, fromRow, fromCol, row, col, piece);
  }

  if (piece[1] === "r") {
    return rookMove(fromRow, fromCol, row, col, isPathClear);
  }

  if (piece[1] === "n") {
    return knightMove(fromRow, fromCol, row, col);
  }

  if (piece[1] === "b") {
    return bishopMove(fromRow, fromCol, row, col, isPathClear);
  }

  if (piece[1] === "q") {
    return queenMove(fromRow, fromCol, row, col, isPathClear);
  }

  if (piece[1] === "k") {
    return kingMove(fromRow, fromCol, row, col);
  }

  return false;
}

// CALCULATE VALID MOVES
function calculateValidMoves(row, col) {
  validMoves = [];

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (isValidMove(row, col, r, c)) {
        validMoves.push({ row: r, col: c });
      }
    }
  }
}

// RENDER BOARD
function renderBoard() {
  let chess = document.getElementById("chess");
  chess.innerHTML = "";

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      let square = document.createElement("div");

      if ((row + col) % 2 === 0) {
        square.classList.add("white");
      } else {
        square.classList.add("black");
      }

      // selected square
      if (
        selectedSquare &&
        selectedSquare.row === row &&
        selectedSquare.col === col
      ) {
        square.classList.add("selected");
      }

      // valid moves
      for (let move of validMoves) {
        if (move.row === row && move.col === col) {
          square.classList.add("valid-move");
        }
      }

      let piece = board[row][col];

      if (piece !== "") {
        let img = document.createElement("img");
        img.src = "image/" + piece + ".png";
        square.appendChild(img);
      }

      square.addEventListener("click", function () {
        handleClick(row, col);
      });

      chess.appendChild(square);
    }
  }
}

// CLICK HANDLER
function handleClick(row, col) {
  let piece = board[row][col];

  // SELECT PIECE
  if (selectedSquare === null) {
    if (piece !== "" && piece[0] === currentPlayer) {
      selectedSquare = { row, col };

      calculateValidMoves(row, col);

      renderBoard();
    }

    return;
  }

  let fromRow = selectedSquare.row;
  let fromCol = selectedSquare.col;

  for (let move of validMoves) {
    if (move.row === row && move.col === col) {
      board[row][col] = board[fromRow][fromCol];
      board[fromRow][fromCol] = "";

      // pawn promotion
      if (board[row][col] === "wp" && row === 0) {
        board[row][col] = "wq";
      }

      if (board[row][col] === "bp" && row === 7) {
        board[row][col] = "bq";
      }

      currentPlayer = currentPlayer === "w" ? "b" : "w";

      break;
    }
  }

  selectedSquare = null;
  validMoves = [];

  renderBoard();
}

renderBoard();

///
if (piece === "wk" && row === 7 && col === 4 && !whiteKingMoved) {
  // kingside
  if (!whiteRookRightMoved && board[7][5] === "" && board[7][6] === "") {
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

if (piece === "bk" && row === 0 && col === 4 && !blackKingMoved) {
  // kingside
  if (!blackRookRightMoved && board[0][5] === "" && board[0][6] === "") {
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
