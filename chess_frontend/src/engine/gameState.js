import initialBoard from "./chess_logic/boardsetUp";
import { get_position_key } from "../chess_logic/draw_rules";
export const initial_castling_rights = {
  WK: true,
  WQ: true,
  BK: true,
  BQ: true
};

export function create_initial_game_state() {
  const board = initialBoard.map(row => [...row]);

  const current_player = "W";

  const castling_rights = {
    ...initial_castling_rights
  };

  const en_passant_target = null;

  const initial_position = get_position_key(
    board,
    current_player,
    castling_rights,
    en_passant_target
  );

  return {
    // Main chessboard
    board: board,

    // W = White, B = Black
    current_player: current_player,

    // Castling availability
    castling_rights: castling_rights,

    // En passant target square
    en_passant_target: en_passant_target,

    // Draw rule counters
    halfmove_clock: 0,
    fullmove_number: 1,

    // Game history
    position_history: [initial_position],
    move_history: [],

    // Game status
    game_status: "PLAYING",

    // Used when a pawn reaches the final rank
    pending_promotion: null,

    // Previous move (useful for highlighting)
    last_move: null
  };
}
