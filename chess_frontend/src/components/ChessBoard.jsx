import { useState } from "react";
import initialBoard from "../chess_logic/boardSetup";
import ChessBox from "./ChessBox";
import move_valid from "../chess_logic/move_validation";
import get_possible_moves from "../chess_logic/possible_moves";
function ChessBoard() {
  const [board, setBoard] = useState(initialBoard.map((row) => [...row]));
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [currentPlayer, setCurrentPlayer] = useState("W");
  const [possible_moves, set_possible_moves] = useState([]);
  function handleSquareClick(row, col) {
    const piece = board[row][col];
    if (!selectedPiece) {
      if (!piece) return;
      if (piece[0] !== currentPlayer) return;
      setSelectedPiece({ row, col });
      const moves = get_possible_moves(board, row, col);
      set_possible_moves(moves);
      return;
    }
    if (piece&&piece[0]===currentPlayer) {
      setSelectedPiece({ row, col });
      const moves = get_possible_moves(board, row, col);
      set_possible_moves(moves);
      return;
    }
    const old_row=selectedPiece.row;
    const old_col=selectedPiece.col;
    const moving_piece=board[old_row][old_col];
    const valid_move=move_valid(board, old_row, old_col, row, col);
    if (!valid_move) return;
    const new_board=board.map((r) => [...r]);
    new_board[row][col]=moving_piece;
    new_board[old_row][old_col]=null;
    setBoard(new_board);
    setSelectedPiece(null);
    set_possible_moves([]);
    setCurrentPlayer(currentPlayer==="W"?"B":"W");
  }
  return (
    <div className="chess-board">
      {board.map((row, rowIndex) => (
        <div className="chess-row" key={rowIndex}>
          {row.map((piece, colIndex) => (
            <ChessBox
              key={`${rowIndex}-${colIndex}`}
              row={rowIndex}
              col={colIndex}
              piece={piece}
              selected={
                selectedPiece?.row===rowIndex &&
                selectedPiece?.col===colIndex
              }
              possible={possible_moves.some(
                (move) => move.row===rowIndex && move.col === colIndex,
              )}
              onClick={() => handleSquareClick(rowIndex, colIndex)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
export default ChessBoard;
