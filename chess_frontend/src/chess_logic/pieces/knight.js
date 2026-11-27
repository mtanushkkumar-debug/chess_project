function knight_move(board, old_row, old_col, new_row, new_col) {
    const piece=board[old_row][old_col];
    const target=board[new_row][new_col];
    const row_diff=Math.abs(old_row-new_row);
    const col_diff=Math.abs(old_col-new_col);
    const c_move=(row_diff===2&&col_diff===1)||(row_diff===1&&col_diff===2);
    if(!c_move) return false;
    if (target && target[0]===piece[0])
    return false;
    return  true;  
}
export default knight_move;