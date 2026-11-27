function bishop_move(board, old_row, old_col, new_row, new_col) {
  const piece=board[old_row][old_col];
  const target=board[new_row][new_col];
  const row_diff=Math.abs(new_row - old_row);
  const col_diff=Math.abs(new_col - old_col);
  if (row_diff!==col_diff)return false;
  if (target && target[0] === piece[0]) return false;
  let row_step=new_row>old_row?1:-1;
  let col_step = new_col>old_col?1:-1;
  let row = old_row + row_step;
  let col = old_col + col_step;
  while (row!==new_row&&col!==new_col) {
    if (board[row][col] !== null) {
      return false;
    }
    row += row_step;
    col += col_step;
  }
  return true;
}

export default bishop_move;
