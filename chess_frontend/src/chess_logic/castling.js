import { is_square_attacked } from "./check_detection";
export const initial_castling_rights = { WK: true, WQ: true, BK: true,BQ: true};

export function get_castling_moves(board, color, castling_rights) {
  const moves=[];
  const row=color==="W"?7:0;
  const opponent=color==="W"?"B":"W";
  const king=color+"K";
  const rook = color+"R";
  if (board[row][4]!==king) return moves;
  if (is_square_attacked(board, row, 4, opponent)) return moves;
  if (castling_rights[color + "K"] &&board[row][7] === rook &&board[row][5] === null &&board[row][6] === null &&
    !is_square_attacked(board, row, 5, opponent) &&!is_square_attacked(board, row, 6, opponent)) {
    moves.push({row: row,col: 6,special: "castling",side: "K"});
  }
  // Qn side
  if (castling_rights[color + "Q"] &&board[row][0] === rook &&board[row][1] === null &&board[row][2] === null &&
    board[row][3] === null &&
    !is_square_attacked(board, row, 3, opponent) &&
    !is_square_attacked(board, row, 2, opponent)
  ) {
    moves.push({row: row,col: 2,special: "castling",side: "Q"});
  }
  return moves;
}
