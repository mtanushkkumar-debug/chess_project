function rook_move(board,old_row,old_col,new_row,new_col){
    const piece=board[old_row][old_col];
    const target=board[new_row][new_col];

    //case:1
    if(old_row!=new_row&&old_col!=new_col){
        return false;
    }
    if(target&&target[0]===piece[0]) return false;
    //case :2
    let row_step=0;
    let col_step=0;
    if(new_row>old_row) row_step=1;
    if(new_row<old_row) row_step=-1;
    if(new_col>old_col) col_step=1;
    if(new_col<old_col) col_step=-1;
    
    //case3
    let row=old_row+row_step;
    let col=old_col+col_step;
    while(row!==new_row||col!==new_col){
        if(board[row][col]!==null){
            return false;
        }
        row+=row_step;
        col+=col_step;
    }
    return true; 
}
export default rook_move;