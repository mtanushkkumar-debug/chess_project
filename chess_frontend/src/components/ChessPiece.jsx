const pieceSymbols = {
  WK: "♔",
  WQ: "♕",
  WR: "♖",
  WB: "♗",
  WN: "♘",
  WP: "♙",
////////black
  BK: "♚",
  BQ: "♛",
  BR: "♜",
  BB: "♝",
  BN: "♞",
  BP: "♟"
};
function ChessPiece({ piece }) {
  let color ="";
  if (piece[0]==="W") {
    color="white-piece";
  } else {
    color="black-piece";
  }
  return (
    <div className={`chess-piece ${color}`}>
      {pieceSymbols[piece]}
    </div>
  );
}

export default ChessPiece;