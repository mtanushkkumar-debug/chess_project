
import './App.css';
import ChessBoard from './components/ChessBoard';
import { useChessGame } from './hooks/useChessGame';

function App() {

    const {
        board,
        game_id,
        current_player,
        game_status,
        result,
        selected_square,
        possible_moves,
        pending_promotion,
        is_loading,
        is_saving,
        api_error,
        handle_square_click,
        handle_promotion,
        handle_resign,
        reset_game
    } = useChessGame();
    if (is_loading) {
        return <p>Loading chess game...</p>;
    }
    return (
        <div className="app-container">
            <div className="game-header">
                <h1>Chess</h1>
                <p className="game-id">
                    Game ID: {game_id}
                </p>

            </div>
            <div className="app-info">

                {is_saving && (
                    <p>Saving game...</p>
                )}
                {api_error && (
                    <p className="error-message">
                        {api_error}
                    </p>
                )}
            </div>
            <ChessBoard
                board={board}
                current_player={current_player}
                game_status={game_status}
                result={result}
                selected_square={selected_square}
                possible_moves={possible_moves}
                pending_promotion={pending_promotion}
                handle_square_click={handle_square_click}
                handle_promotion={handle_promotion}
                handle_resign={handle_resign}
                reset_game={reset_game}
            />

        </div>
    );
}

export default App;
