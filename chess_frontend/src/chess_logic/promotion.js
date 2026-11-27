
const promotion_pieces = ["Q", "R", "B", "N"];

function is_promotion_move(piece, new_row) {
  if (!piece || piece[1] !== "P") {
    return false;
  }

  if (piece[0] === "W" && new_row === 0) {
    return true;
  }

  if (piece[0] === "B" && new_row === 7) {
    return true;
  }

  return false;
}


function promote_pawn(board, row, col, piece_type) {
  if (!promotion_pieces.includes(piece_type)) {
    return null;
  }

  const new_board = board.map((r) => [...r]);
  const piece = new_board[row][col];

  if (!piece || piece[1] !== "P") {
    return null;
  }

  if (
    (piece[0] === "W" && row !== 0) ||
    (piece[0] === "B" && row !== 7)
  ) {
    return null;
  }

  new_board[row][col] = piece[0] + piece_type;

  return new_board;
}

export { is_promotion_move, promote_pawn, promotion_pieces };
