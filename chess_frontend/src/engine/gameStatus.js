
import { get_legal_moves } from "../chess_logic/legal_moves";
import { is_king_in_check } from "../chess_logic/check_detection";

import {
  is_threefold_repetition,
  is_fifty_move_draw,
  is_insufficient_material
} from "../chess_logic/draw_rules";


function has_legal_moves(game_state, color) {
  const board = game_state.board;

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];

      if (piece && piece[0] === color) {
        const moves = get_legal_moves(
          board,
          row,
          col,
          game_state.castling_rights
        );

        if (moves.length > 0) {
          return true;
        }
      }
    }
  }

  return false;
}


export function get_game_status(game_state) {
  const board = game_state.board;
  const current_player = game_state.current_player;

  if (game_state.pending_promotion) {
    return "PROMOTION_PENDING";
  }

  const in_check = is_king_in_check(
    board,
    current_player
  );

  const has_moves = has_legal_moves(
    game_state,
    current_player
  );

  // Checkmate
  if (!has_moves && in_check) {
    return "CHECKMATE";
  }

  // Stalemate
  if (!has_moves && !in_check) {
    return "STALEMATE";
  }

  // Threefold repetition
  const current_position =
    game_state.position_history[
      game_state.position_history.length - 1
    ];

  if (
    is_threefold_repetition(
      game_state.position_history,
      current_position
    )
  ) {
    return "DRAW_THREEFOLD_REPETITION";
  }

  // Fifty-move rule
  if (is_fifty_move_draw(game_state.halfmove_clock)) {
    return "DRAW_FIFTY_MOVE";
  }

  // Insufficient material
  if (is_insufficient_material(board)) {
    return "DRAW_INSUFFICIENT_MATERIAL";
  }

  if (in_check) {
    return "CHECK";
  }

  return "PLAYING";
}
