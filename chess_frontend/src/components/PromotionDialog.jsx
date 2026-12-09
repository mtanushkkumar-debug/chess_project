
function PromotionDialog({ color, onSelect }) {
  const pieces = [{ type: "Q", name: "Queen" },
    { type: "R", name: "Rook" },
    { type: "B", name: "Bishop" },
    { type: "N", name: "Knight" }
  ];
  const symbols = {
    W: {Q: "♕",R: "♖",B: "♗",N: "♘"},
    B: {Q: "♛",R: "♜",B: "♝",N: "♞"}
  };

  return (
    <div className="promotion-overlay">
      <div className="promotion-dialog">
        <h3>Choose your promotion</h3>  
        <div className="promotion-options">
          {pieces.map(piece => (
            <button
              key={piece.type}
              onClick={() => onSelect(piece.type)}
              title={piece.name}>
              <span>{symbols[color][piece.type]}</span>
              <small>{piece.name}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PromotionDialog;
