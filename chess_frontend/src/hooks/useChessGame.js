import { useState, useEffect, useRef } from "react";

import {
  start_new_game,
  get_moves_for_piece,
  play_move,
  choose_promotion as engine_choose_promotion,
} from "../engine/gameEngine";
import {
  create_game,
  get_game,
  save_move,
  finish_game,
} from "../services/gameApi";

import { get_position_key } from "../chess_logic/draw_rules";

function get_result(game_status, player_color) {
  if (game_status === "CHECKMATE") return player_color === "W" ? "1-0" : "0-1";
  if (game_status === "STALEMATE" || game_status.startsWith("DRAW_"))
    return "1/2-1/2";
  return null;
}

export function useChessGame() {
  const [game_state, set_game_state] = useState(() => start_new_game());
  const [game_id, set_game_id] = useState(null);
  const [selected_square, set_selected_square] = useState(null);
  const [possible_moves, set_possible_moves] = useState([]);

  const [is_loading, set_is_loading] = useState(true);
  const [is_saving, set_is_saving] = useState(false);
  const [api_error, set_api_error] = useState(null);

  const initialized = useRef(false);

  async function create_new_game(
    white_player = "Player 1",
    black_player = "Player 2",
  ) {
    set_is_loading(true);
    set_api_error(null);

    try {
      const initial_state = start_new_game();
      const response = await create_game({
        white_player,
        black_player,
        current_board: initial_state.board,
        current_player: initial_state.current_player,
        castling_rights: initial_state.castling_rights,
        halfmove_clock: initial_state.halfmove_clock,
        fullmove_number: initial_state.fullmove_number,
      });
      localStorage.setItem("chess_game_id", response.id);
      set_game_id(response.id);
      set_game_state(initial_state);
      set_selected_square(null);
      set_possible_moves([]);
    } 
    catch (error) {
      console.error("Game creation failed:", error);
      set_api_error("Could not create game.");
    } 
    finally {
      set_is_loading(false);
    }
  }

  //restoring
  async function restore_game(saved_id) {
    const response = await get_game(saved_id);
    let previous_board = start_new_game().board;
    const restored_moves = (response.moves || []).map((move) => {
      const moving_piece = previous_board[move.from_row][move.from_col];
      previous_board = move.resulting_board;
      return {
        piece: moving_piece,  
        from: {
          row: move.from_row,
          col: move.from_col,
        },
        to: {
          row: move.to_row,
          col: move.to_col,
        },
        captured_piece: move.captured_piece,
        special_move: move.special_move,
        promotion: move.promotion ? move.player_color + move.promotion : null,
      };
    });
        const restored_state = {
        ...start_new_game(),
        board: response.current_board,
        current_player: response.current_player,
        castling_rights: response.castling_rights,
        halfmove_clock: response.halfmove_clock,
        fullmove_number: response.fullmove_number,
        game_status: response.game_status,
        result: response.result,
        move_history: restored_moves,
        position_history: [
          get_position_key(
            response.current_board,
            response.current_player,
            response.castling_rights,
          ),
        ],

        pending_promotion: null,

        last_move:
          restored_moves.length > 0
            ? {
                from: restored_moves[restored_moves.length - 1].from,
                to: restored_moves[restored_moves.length - 1].to,
              }
            : null,
      };

    set_game_id(response.id);
    set_game_state(restored_state);
    set_selected_square(null);
    set_possible_moves([]);
  }

  // initalizing
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    async function initialize_game() {
      const saved_id = localStorage.getItem("chess_game_id");

      if (saved_id) {
        try {
          await restore_game(saved_id);
          set_is_loading(false);
          return;
        } catch (error) {
          console.error("Game restoration failed:", error);

          localStorage.removeItem("chess_game_id");
        }
      }

      await create_new_game();
    }

    initialize_game();
  }, []);

  // Saving
  async function persist_move(updated_state) {
    if (!game_id) throw new Error("No active game ID");
    const move =updated_state.move_history[updated_state.move_history.length - 1];
    const player_color = move.piece[0];
    const result = get_result(updated_state.game_status, player_color);

    const move_data = {
      move_number: updated_state.move_history.length,
      player_color,
      from_row: move.from.row,
      from_col: move.from.col,
      to_row: move.to.row,
      to_col: move.to.col,
      promotion: move.promotion ? move.promotion[1] : null,
      special_move: move.special_move,
      captured_piece: move.captured_piece,
      resulting_board: updated_state.board,
      resulting_fen: null,
      current_player: updated_state.current_player,
      castling_rights: updated_state.castling_rights,
      halfmove_clock: updated_state.halfmove_clock,
      fullmove_number: updated_state.fullmove_number,
      game_status: updated_state.game_status,
      result,
    };
    set_is_saving(true);
    set_api_error(null);
    try {
      await save_move(game_id, move_data);
      set_game_state({
        ...updated_state,
        result,
      });
    } 
    catch (error) {
      console.error("Move saving failed:", error);
      set_api_error("Move could not be saved. Please try again.");
      throw error;
    } 
    finally {
      set_is_saving(false);
    }
  }

  //click -handle
    async function handle_square_click(row, col) {
      if (
        is_loading ||
        is_saving ||
        game_state.pending_promotion ||
        !["PLAYING", "CHECK"].includes(game_state.game_status)
      ) {
        return;
      }

      const clicked_piece = game_state.board[row][col];

      if (selected_square) {
        const is_possible_move = possible_moves.some(
          (move) => move.row === row && move.col === col,
        );

        if (is_possible_move) {
          const updated_state = play_move(
            game_state,
            selected_square.row,
            selected_square.col,
            row,
            col,
          );

          set_selected_square(null);
          set_possible_moves([]);

          if (updated_state === game_state) return;

          if (updated_state.pending_promotion) {
            set_game_state(updated_state);
            return;
          }

          try {
            await persist_move(updated_state);
          } catch (error) {}

          return;
        }
      }

      if (clicked_piece && clicked_piece[0] === game_state.current_player) {
        set_selected_square({ row, col });

        const moves = get_moves_for_piece(game_state, row, col);

        set_possible_moves(moves);

        return;
      }

      set_selected_square(null);
      set_possible_moves([]);
    }

  // promtion block
  async function handle_promotion(piece_type) {
    if (is_saving || !game_state.pending_promotion) {
      return;
    }

    const updated_state = engine_choose_promotion(game_state, piece_type);

    if (updated_state === game_state) return;

    try {
      await persist_move(updated_state);
      set_selected_square(null);
      set_possible_moves([]);
    } catch (error) {}
  }
//reign block
  async function handle_resign() {
    if (
      !game_id ||
      is_loading ||
      is_saving ||
      !["PLAYING", "CHECK"].includes(game_state.game_status)
    ) {
      return;
    }

    const confirmed = window.confirm(
      `${game_state.current_player === "W" ? "White" : "Black"} wants to resign. Are you sure?`,
    );

    if (!confirmed) return;

    const result = game_state.current_player === "W" ? "0-1" : "1-0";

    set_is_saving(true);
    set_api_error(null);

    try {
      await finish_game(game_id, {
        game_status: "RESIGNED",
        result,
      });

      set_game_state((previous) => ({
        ...previous,
        game_status: "RESIGNED",
        result,
      }));

      set_selected_square(null);
      set_possible_moves([]);
    } catch (error) {
      console.error("Resignation failed:", error);
      set_api_error("Could not finish the game. Please try again.");
    } finally {
      set_is_saving(false);
    }
  }
//rest block
  async function reset_game() {
    await create_new_game("Player 1", "Player 2");
  }

  return {
    game_state,
    game_id,
    board: game_state.board,
    current_player: game_state.current_player,
    game_status: game_state.game_status,
    result: game_state.result,
    selected_square,
    possible_moves,
    pending_promotion: game_state.pending_promotion,
    last_move: game_state.last_move,
    is_loading,
    is_saving,
    api_error,
    handle_square_click,
    handle_promotion,
    handle_resign,
    reset_game,
  };
}
