
import move_valid from "./move_validation";
import is_move_safe from "./kingsafety";
import { get_castling_moves } from "./castling";

function is_legal_move(
  board,
  old_row,
  old_col,
  new_row,
  new_col,
  castling_rights = {},
) {
  if (
    old_row < 0 ||
    old_row > 7 ||
    old_col < 0 ||
    old_col > 7 ||
    new_row < 0 ||
    new_row > 7 ||
    new_col < 0 ||
    new_col > 7
  ) {
    return false;
  }

  if (old_row === new_row && old_col === new_col) {
    return false;
  }

  const moving_piece = board[old_row]?.[old_col];
  const target_piece = board[new_row]?.[new_col];

  if (!moving_piece) return false;

  const color = moving_piece[0];
  const piece_type = moving_piece[1];

  if (target_piece && target_piece[1] === "K") {
    return false;
  }

  // Castling
  if (
    piece_type === "K" &&
    old_row === new_row &&
    Math.abs(new_col - old_col) === 2
  ) {
    const castling_moves = get_castling_moves(
      board,
      color,
      castling_rights,
    );

    const valid_castling = castling_moves.some(
      (move) => move.row === new_row && move.col === new_col,
    );

    return valid_castling;
  }

  // Normal move validation
  const valid = move_valid(
    board,
    old_row,
    old_col,
    new_row,
    new_col,
  );

  if (!valid) return false;

  // King safety
  return is_move_safe(
    board,
    old_row,
    old_col,
    new_row,
    new_col,
  );
}

function get_legal_moves(
  board,
  old_row,
  old_col,
  castling_rights = {},
) {
  const moves = [];

  const piece = board[old_row]?.[old_col];

  if (!piece) return moves;

  for (let new_row = 0; new_row < 8; new_row++) {
    for (let new_col = 0; new_col < 8; new_col++) {
      if (
        is_legal_move(
          board,
          old_row,
          old_col,
          new_row,
          new_col,
          castling_rights,
        )
      ) {
        moves.push({
          row: new_row,
          col: new_col,
        });
      }
    }
  }

  return moves;
}

export { is_legal_move, get_legal_moves };
