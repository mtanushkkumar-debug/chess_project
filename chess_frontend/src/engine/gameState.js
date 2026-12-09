
import initialBoard from "../chess_logic/boardsetUp";
import { get_position_key } from "../chess_logic/draw_rules";
import { initial_castling_rights } from "../chess_logic/castling";

export function create_initial_game_state() {
  const board = initialBoard.map(row => [...row]);

  const current_player = "W";

  const castling_rights = { ...initial_castling_rights };

  const initial_position = get_position_key(
    board,
    current_player,
    castling_rights
  );

  return {
    board,
    current_player,
    castling_rights,
    halfmove_clock: 0,
    fullmove_number: 1,
    position_history: [initial_position],
    move_history: [],
    game_status: "PLAYING",
    pending_promotion: null,
    last_move: null
  };
}
