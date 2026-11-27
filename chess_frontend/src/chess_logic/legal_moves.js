import move_valid from "./move_validation";
import is_move_safe from "./king_safety";
function is_legal_move(board, old_row, old_col, new_row, new_col) {
  const valid = move_valid(board,old_row,old_col,new_row,new_col
  );
  if (!valid) return false;
  const safe = is_move_safe(board,old_row,old_col,new_row,new_col);
  if (!safe) return false;
  return true;
}
function get_legal_moves(board, old_row, old_col) {
  const moves = [];
  for (let row=0;row<8;row++) {
    for (let col=0;col<8;col++) {
      const legal = is_legal_move(board,old_row,old_col,row,col
      );
      if (legal) {
        moves.push({ row, col });
      }
    }
  }
  return moves;
}
export { is_legal_move, get_legal_moves };
