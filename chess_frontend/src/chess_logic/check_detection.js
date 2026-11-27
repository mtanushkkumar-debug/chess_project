function is_square_attacked(board, target_row, target_col, b_color) {
  //pawn
  const pawn_row = b_color==="W" ? target_row + 1 : target_row-1;
  for (let col of [target_col - 1, target_col + 1]) {
    if (pawn_row >= 0 && pawn_row < 8 &&col >= 0 && col < 8 &&board[pawn_row][col] === b_color + "P")
      return true;
  }
  // Check knight attacks
  const knight_moves = [
    [-2, -1], [-2, 1],
    [-1, -2], [-1, 2],
    [1, -2], [1, 2],
    [2, -1], [2, 1]
  ];
  for (let [row_change, col_change] of knight_moves) {
    const row = target_row + row_change;
    const col = target_col + col_change;
    if (row >= 0 && row < 8 &&col >= 0 && col < 8 &&board[row][col] === b_color + "N")
      return true;
  }

  // Check king attacks
  for (let row_change = -1; row_change <= 1; row_change++) {
    for (let col_change = -1; col_change <= 1; col_change++) {
      if (row_change === 0 && col_change === 0) continue;
      const row = target_row + row_change;
      const col = target_col + col_change;
      if (
        row >= 0 && row < 8 &&
        col >= 0 && col < 8 &&
        board[row][col] === b_color + "K"
      ) {
        return true;
      }
    }
  }
  // Check rook, bishop and queen attacks
  const directions = [
    [-1, 0], [1, 0], [0, -1], [0, 1],
    [-1, -1], [-1, 1], [1, -1], [1, 1]
  ];
  for (let [row_change, col_change] of directions) {
    let row = target_row + row_change;
    let col = target_col + col_change;
    while (row >= 0 && row < 8 && col >= 0 && col < 8) {
      const piece = board[row][col];
      if (piece) {
        if (piece[0] === b_color) {
          const is_straight = row_change === 0 || col_change === 0;
          const is_diagonal = row_change !== 0 && col_change !== 0;
          if (piece[1]==="Q" ||(piece[1]=== "R"&&is_straight) ||(piece[1]==="B"&&is_diagonal))return true;   
        }
        break;
      }
      row+=row_change;
      col+=col_change;
    }
  }
  return false;
}

function is_king_in_check(board, king_color) {
  const king=king_color + "K";
  for (let row =0;row<8;row++) {
    for (let col=0;col<8;col++) {
      if (board[row][col]===king) {
        const opponent = king_color === "W" ? "B" : "W";
        return is_square_attacked(board, row, col, opponent);
      }
    }
  }
  return false;
}
export { is_square_attacked, is_king_in_check };
