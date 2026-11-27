function king_move(board, old_row, old_col, new_row, new_col) {
  const piece=board[old_row][old_col];
  const target=board[new_row][new_col];
  const row_diff=Math.abs(new_row-old_row);
  const col_diff=Math.abs(new_col-old_col);
  if (row_diff>1||col_diff>1) return false;
  if (row_diff===0&&col_diff===0)return false;
  if (target && target[0] === piece[0])return false;
  return true;
}
export default king_move;
