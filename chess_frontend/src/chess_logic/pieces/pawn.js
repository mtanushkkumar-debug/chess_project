function pawn_move(board, old_row, old_col, new_row, new_col) {
  const piece = board[old_row][old_col];
  const target = board[new_row][new_col];
  const color = piece[0];
  let direction=color==="W" ? -1 : 1;
  let start_row=color==="W" ? 6 : 1;
  if (new_col===old_col&&new_row===old_row+direction&&!target) {
    return true;
  }
  if (new_col===old_col&&old_row===start_row&&new_row === old_row+2*direction &&!target &&
    !board[old_row + direction][old_col]
  )return true;
  
  //captur
  if (
    Math.abs(new_col-old_col)===1&&new_row===old_row + direction &&target&&
    target[0] !== color) return true;
    
  return false;
}
export default pawn_move;
