
import { get_position_key } from "../chess_logic/draw_rules";

function copy_board(board) {
  return board.map(row => [...row]);
}
function update_castling_rights(
  rights,
  moving_piece,
  old_row,
  old_col,
  captured_piece,
  new_row,
  new_col
) {
  const new_rights = { ...rights };
  //king move
  if (moving_piece[1] === "K") {
    new_rights[moving_piece[0] + "K"] = false;
    new_rights[moving_piece[0] + "Q"] = false;
  }
  //rook
  if (moving_piece[1] === "R") {
    if (old_row === 7 && old_col === 0) new_rights.WQ = false;
    if (old_row === 7 && old_col === 7) new_rights.WK = false;
    if (old_row === 0 && old_col === 0) new_rights.BQ = false;
    if (old_row === 0 && old_col === 7) new_rights.BK = false;
  }

  // White rook capture
  if (captured_piece === "WR") {
    if (new_row === 7 && new_col === 0) new_rights.WQ = false;
    if (new_row === 7 && new_col === 7) new_rights.WK = false;
  }

  // Black rook capture
  if (captured_piece === "BR") {
    if (new_row === 0 && new_col === 0) new_rights.BQ = false;
    if (new_row === 0 && new_col === 7) new_rights.BK = false;
  }

  return new_rights;
}

function apply_move(
  game_state,
  old_row,
  old_col,
  new_row,
  new_col,
  promotion_piece = null
) {
  const board = copy_board(game_state.board);

  const moving_piece = board[old_row][old_col];
  const target_piece = board[new_row][new_col];

  const color = moving_piece[0];
  const piece_type = moving_piece[1];

  const captured_piece = target_piece;

  let special_move = null;

  // Check castling
  const is_castling =
    piece_type === "K" &&
    old_row === new_row &&
    Math.abs(new_col - old_col) === 2;

  if (is_castling) {
    special_move = "castling";

    const rook_old_col = new_col === 6 ? 7 : 0;
    const rook_new_col = new_col === 6 ? 5 : 3;

    const rook = board[old_row][rook_old_col];

    board[new_row][new_col] = moving_piece;
    board[old_row][old_col] = null;

    board[old_row][rook_new_col] = rook;
    board[old_row][rook_old_col] = null;
  } else {
    // Normal movement and captures
    board[new_row][new_col] = moving_piece;
    board[old_row][old_col] = null;
  }

  // Handle pawn promotion
  let promoted_piece = null;

  if (
    piece_type === "P" &&
    (new_row === 0 || new_row === 7)
  ) {
    const allowed_pieces = ["Q", "R", "B", "N"];

    if (!allowed_pieces.includes(promotion_piece)) {
      return game_state;
    }

    promoted_piece = color + promotion_piece;
    board[new_row][new_col] = promoted_piece;
    special_move = "promotion";
  }

  // Update castling rights
  const castling_rights = update_castling_rights(
    game_state.castling_rights,
    moving_piece,
    old_row,
    old_col,
    captured_piece,
    new_row,
    new_col
  );

  // Update draw counters
  const halfmove_clock =
    piece_type === "P" || captured_piece
      ? 0
      : game_state.halfmove_clock + 1;

  const fullmove_number =
    color === "B"
      ? game_state.fullmove_number + 1
      : game_state.fullmove_number;

  const next_player = color === "W" ? "B" : "W";

  // Store move history
  const move_record = {
    piece: moving_piece,
    from: { row: old_row, col: old_col },
    to: { row: new_row, col: new_col },
    captured_piece: captured_piece,
    special_move: special_move,
    promotion: promoted_piece
  };

  // Create position key without En Passant
  const position_key = get_position_key(
    board,
    next_player,
    castling_rights
  );

  return {
    ...game_state,
    board: board,
    current_player: next_player,
    castling_rights: castling_rights,
    halfmove_clock: halfmove_clock,
    fullmove_number: fullmove_number,
    move_history: [...game_state.move_history, move_record],
    position_history: [...game_state.position_history, position_key],
    pending_promotion: null,
    last_move: {
      from: { row: old_row, col: old_col },
      to: { row: new_row, col: new_col }
    }
  };
}

export function execute_move(
  game_state,
  old_row,
  old_col,
  new_row,
  new_col
) {
  const moving_piece = game_state.board[old_row][old_col];

  if (!moving_piece) return game_state;

  const needs_promotion =
    moving_piece[1] === "P" &&
    (new_row === 0 || new_row === 7);

  // Wait for promotion choice
  if (needs_promotion) {
    return {
      ...game_state,
      pending_promotion: {
        from: { row: old_row, col: old_col },
        to: { row: new_row, col: new_col },
        color: moving_piece[0]
      }
    };
  }

  return apply_move(
    game_state,
    old_row,
    old_col,
    new_row,
    new_col
  );
}

export function complete_promotion(game_state, promotion_piece) {
  if (!game_state.pending_promotion) return game_state;

  const allowed_pieces = ["Q", "R", "B", "N"];

  if (!allowed_pieces.includes(promotion_piece)) {
    return game_state;
  }

  const { from, to } = game_state.pending_promotion;

  return apply_move(
    game_state,
    from.row,
    from.col,
    to.row,
    to.col,
    promotion_piece
  );
}
