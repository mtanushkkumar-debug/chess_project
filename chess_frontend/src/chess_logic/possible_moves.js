import move_valid from "./move_validation";
function get_possible_moves(board, old_row, old_col) {
  const moves = [];
  for (let row=0;row<8;row++) {
    for (let col=0;col<8;col++) {
      const valid = move_valid(board, old_row,old_col,row,col);
      if (valid) {
        moves.push({ row, col });
      }
    }
  }
  return moves;
} 
export default get_possible_moves;
