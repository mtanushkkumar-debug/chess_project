
function get_position_key(board, current_player, castling_rights) {
  const board_key = board.map((row) => row.join(",")).join("/");

  const castling_key = ["WK", "WQ", "BK", "BQ"]
    .filter((right) => castling_rights[right])
    .join("") || "-";

  return (
    board_key +
    "|" +
    current_player +
    "|" +
    castling_key
  );
}

function is_threefold_repetition(position_history, current_position) {
  let count = 0;

  for (const position of position_history) {
    if (position === current_position) {
      count++;
    }
  }

  return count >= 3;
}

function is_fifty_move_draw(halfmove_clock) {
  return halfmove_clock >= 100;
}

function is_insufficient_material(board) {
  const pieces = [];

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];

      if (piece && piece[1] !== "K") {
        pieces.push({
          type: piece[1],
          square_color: (row + col) % 2
        });
      }
    }
  }

  if (pieces.length === 0) {
    return true;
  }

  if (
    pieces.length === 1 &&
    ["B", "N"].includes(pieces[0].type)
  ) {
    return true;
  }

  if (
    pieces.every((piece) => piece.type === "B") &&
    new Set(pieces.map((piece) => piece.square_color)).size === 1
  ) {
    return true;
  }

  return false;
}

export {
  get_position_key,
  is_threefold_repetition,
  is_fifty_move_draw,
  is_insufficient_material
};
