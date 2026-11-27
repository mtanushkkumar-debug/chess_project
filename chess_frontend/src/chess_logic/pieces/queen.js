function queen_move(board, old_row, old_col, new_row, new_col) {
  const piece=board[old_row][old_col];
  const target=board[new_row][new_col];
  if (old_row===new_row&&old_col===new_col)return false;

  const straight=old_row===new_row||old_col===new_col;
  const diagonal=Math.abs(new_row-old_row) ===Math.abs(new_col-old_col);
  //only st and diag
  if (!straight&&!diagonal)return false;
  if (target && target[0] === piece[0])return false;
  let row_step=Math.sign(new_row-old_row);
  let col_step=Math.sign(new_col-old_col);
  let row=old_row +row_step;
  let col=old_col +col_step;
  while (row!==new_row||col!==new_col) {
    if (board[row][col] !== null) return false;
    row+=row_step;
    col+=col_step;
  }
  return true;
}
export default queen_move;
