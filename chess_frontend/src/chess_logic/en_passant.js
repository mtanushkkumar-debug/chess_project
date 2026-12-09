import { is_king_in_check } from "./check_detection";
export function get_en_passant_moves(board, old_row,old_col,en_passant_target) {
  const moves = [];
  if (old_row<0||old_row>7||old_col<0||old_col>7) return moves; 
  const piece=board[old_row]?.[old_col];

  if (!piece ||piece[1]!=="P"||!en_passant_target ) 
    return moves;

  const color = piece[0];
  const direction=color==="W" ? -1 : 1;

  const target_row=old_row + direction;
  const target_col=en_passant_target.col;
  if (target_row < 0 || target_row > 7 ||target_col < 0 || target_col > 7)
    return moves;

  if (
    en_passant_target.row !== target_row ||
    Math.abs(target_col - old_col) !== 1
  ) return moves;

  if (board[target_row][target_col] != null) {
    return moves;
  }

  const captured_piece=board[old_row][target_col];

  if (captured_piece!==(color==="W"?"BP":"WP")) {
    return moves;
  }
  moves.push({
    row: target_row,
    col: target_col,
    special: "en_passant"
  });
  return moves;
}
export function apply_en_passant(
  board,
  old_row,
  old_col,
  new_row,
  new_col
) {
  const new_board = board.map(row => [...row]);
  const moving_piece = new_board[old_row][old_col];
  if (!moving_piece || moving_piece[1] !== "P") {
    return new_board;
  }

  new_board[new_row][new_col] = moving_piece;
  new_board[old_row][old_col] = null;
  new_board[old_row][new_col] = null;
  return new_board;
}

export function is_en_passant_safe(
  board,
  old_row,
  old_col,
  new_row,
  new_col
) {
  const moving_piece = board[old_row]?.[old_col];
  if (!moving_piece) return false;
  const new_board = apply_en_passant(
    board,
    old_row,
    old_col,
    new_row,
    new_col
  );

  return !is_king_in_check(new_board, moving_piece[0]);
}
