import ChessPiece from "./ChessPiece";
function ChessBox({ row, col, piece, selected, possible, onClick }) {
  const isLight = (row + col) % 2 === 1;
  return (
    <div
      className={`chess-box
        ${isLight ? "light" : "dark"}
        ${selected ? "selected" : ""}
        ${possible ? (piece ? "capture" : "possible") : ""}
      `}
      onClick={onClick}>
      {piece && <ChessPiece piece={piece} />}
    </div>
  );
}
export default ChessBox;
