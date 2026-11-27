import { is_king_in_check } from "./check_detection";
function is_move_safe(board, old_row, old_col, new_row, new_col) {
  const moving_piece = board[old_row][old_col];
  if (!moving_piece) return false;
  const new_board = board.map((row) => [...row]);
  new_board[new_row][new_col] = moving_piece;
  new_board[old_row][old_col] = null;
  const king_color = moving_piece[0];
  if (is_king_in_check(new_board, king_color)) {
    return false;
  }
  return true;
}

export default is_move_safe;
