
import { create_initial_game_state } from "./gameState";
import { execute_move, complete_promotion } from "./moveHandler";
import { is_legal_move, get_legal_moves } from "../chess_logic/legal_moves";
import { get_game_status } from "./gameStatus";

export function start_new_game() {
  return create_initial_game_state();
}

export function get_moves_for_piece(game_state, row, col) {
  if (
    game_state.game_status !== "PLAYING" &&
    game_state.game_status !== "CHECK"
  ) {
    return [];
  }

  if (game_state.pending_promotion) return [];

  const piece = game_state.board[row]?.[col];

  if (!piece || piece[0] !== game_state.current_player) {
    return [];
  }

  const moves = get_legal_moves(
    game_state.board,
    row,
    col,
    game_state.castling_rights,
  );

  return moves;
}

export function play_move(
  game_state,
  old_row,
  old_col,
  new_row,
  new_col,
) {
  if (
    game_state.game_status !== "PLAYING" &&
    game_state.game_status !== "CHECK"
  ) {
    return game_state;
  }

  if (game_state.pending_promotion) return game_state;

  const moving_piece = game_state.board[old_row]?.[old_col];

  if (!moving_piece || moving_piece[0] !== game_state.current_player) {
    return game_state;
  }

  const valid_move = is_legal_move(
    game_state.board,
    old_row,
    old_col,
    new_row,
    new_col,
    game_state.castling_rights,
  );

  if (!valid_move) return game_state;

  const updated_state = execute_move(
    game_state,
    old_row,
    old_col,
    new_row,
    new_col,
  );

  if (updated_state.pending_promotion) {
    return {
      ...updated_state,
      game_status: "PROMOTION_PENDING",
    };
  }

  return {
    ...updated_state,
    game_status: get_game_status(updated_state),
  };
}

export function choose_promotion(game_state, promotion_piece) {
  if (!game_state.pending_promotion) return game_state;

  const updated_state = complete_promotion(
    game_state,
    promotion_piece,
  );

  if (updated_state === game_state) return game_state;

  return {
    ...updated_state,
    game_status: get_game_status(updated_state),
  };
}
