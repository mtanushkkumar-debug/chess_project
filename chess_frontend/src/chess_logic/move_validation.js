import pawn_move from "../chess_logic/pieces/pawn";
import rook_move from "../chess_logic/pieces/rook";
import knight_move from "../chess_logic/pieces/knight";
import bishop_move from "../chess_logic/pieces/bishop";
import queen_move from "../chess_logic/pieces/queen";
import king_move from "../chess_logic/pieces/king";
function move_valid(board, old_row, old_col, new_row, new_col) {
  const piece = board[old_row][old_col];
  if (!piece) return false;
  if (new_row<0|| new_row > 7 ||new_col < 0 || new_col > 7)return false;
  if (old_row===new_row && old_col === new_col) return false;
  const target = board[new_row][new_col];
  if (target && target[0]===piece[0]) {
    return false;
  }
  if (piece[1]==="P") {
    return pawn_move(board, old_row, old_col, new_row, new_col);
  }
  if (piece[1]==="R") {
    return rook_move(board, old_row, old_col, new_row, new_col);
  }
  if (piece[1]=== "N") {
    return knight_move(board, old_row, old_col, new_row, new_col);
  }
  if (piece[1]==="B") {
    return bishop_move(board, old_row, old_col, new_row, new_col);
  }
  if (piece[1]==="Q") {
    return queen_move(board, old_row, old_col, new_row, new_col);
  }
  if (piece[1]==="K") {
    return king_move(board, old_row, old_col, new_row, new_col);
  }
  return false;
}
export default move_valid;
