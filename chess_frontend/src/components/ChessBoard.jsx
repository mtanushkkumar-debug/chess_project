
import ChessBox from "./ChessBox";
import PromotionDialog from "./PromotionDialog";

function ChessBoard({
    board,
    current_player,
    game_status,
    result,
    selected_square,
    possible_moves,
    pending_promotion,
    handle_square_click,
    handle_promotion,
    handle_resign,
    reset_game
}) {

    const game_finished = ![
        "PLAYING",
        "CHECK"
    ].includes(game_status);

    const columns = ["a", "b", "c", "d", "e", "f", "g", "h"];
    const rows = [8, 7, 6, 5, 4, 3, 2, 1];

    return (
        <div className="chess-container">
            <div className="game-info">
                <p>
                    Current Player: {current_player === "W" ? "White" : "Black"}
                </p>
                <p>
                    Game Status: {game_status}
                </p>
                {game_status === "CHECK" && (
                    <p className="check-message">
                        Check! Protect your king.
                    </p>
                )}
                {game_finished && (
                    <div className="game-result">
                        <h2>
                            {result === "1-0"
                                ? "White Wins!"
                                : result === "0-1"
                                ? "Black Wins!"
                                : "Game Drawn!"}
                        </h2>
                        <p>Final Result: {result}</p>
                        <button onClick={reset_game}>
                            Start New Game
                        </button>
                    </div>
                )}
                {!game_finished && (
                    <button
                        onClick={handle_resign}
                        disabled={!!pending_promotion}
                    >
                        Resign
                    </button>
                )}
                {!game_finished && (
                    <button onClick={reset_game}>
                        Reset Game
                    </button>
                )}
            </div>

            <div className="board-wrapper">
                <div className="rank-labels">
                    {rows.map(number => (
                        <div key={number}>
                            {number}
                        </div>
                    ))}
                </div>

                <div className="chess-board">

                    {board.map((row, rowIndex) => (
                        <div className="chess-row" key={rowIndex}>
                            {row.map((piece, colIndex) => (
                                <ChessBox
                                    key={`${rowIndex}-${colIndex}`}
                                    row={rowIndex}
                                    col={colIndex}
                                    piece={piece}
                                    selected={
                                        selected_square?.row === rowIndex &&
                                        selected_square?.col === colIndex
                                    }
                                    possible={possible_moves.some(
                                        move =>
                                            move.row === rowIndex &&
                                            move.col === colIndex
                                    )}
                                    onClick={() =>
                                        handle_square_click(rowIndex, colIndex)
                                    }
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            <div className="file-labels">
                {columns.map(letter => (
                    <div key={letter}>
                        {letter}
                    </div>
                ))}
            </div>
            {pending_promotion && (
                <PromotionDialog
                    color={pending_promotion.color}
                    onSelect={handle_promotion}
                />
            )}
        </div>
    );
}

export default ChessBoard;
