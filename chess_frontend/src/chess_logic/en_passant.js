
function get_en_passant_moves(board, old_row, old_col, en_passant_target) {
  const moves = [];
  const piece = board[old_row][old_col];

  if (!piece || piece[1] !== "P" || !en_passant_target) {
    return moves;
  }

  const color = piece[0];
  const direction = color === "W" ? -1 : 1;

  const target_row = en_passant_target.row;
  const target_col = en_passant_target.col;

  // En passant target must be one step forward and one column away
  if (
    target_row !== old_row + direction ||
    Math.abs(target_col - old_col) !== 1
  ) {
    return moves;
  }

  // Target square must be empty
  if (board[target_row][target_col] !== null) {
    return moves;
  }

  // Opponent pawn must be beside our pawn
  const captured_pawn = board[old_row][target_col];

  if (captured_pawn !== (color === "W" ? "BP" : "WP")) {
    return moves;
  }

  moves.push({
    row: target_row,
    col: target_col,
    special: "en_passant"
  });

  return moves;
}


// Apply the en passant capture to a copied board
function apply_en_passant(board, old_row, old_col, new_row, new_col) {
  const new_board = board.map((row) => [...row]);

  const moving_piece = new_board[old_row][old_col];

  new_board[new_row][new_col] = moving_piece;
  new_board[old_row][old_col] = null;

  // Remove the captured pawn from its actual square
  new_board[old_row][new_col] = null;

  return new_board;
}

export { get_en_passant_moves, apply_en_passant };
