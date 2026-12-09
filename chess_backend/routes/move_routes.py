from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import get_db
from models import Game, Move
from schemas import MoveCreate, MoveResponse


router = APIRouter(prefix="/games", tags=["Moves"])


@router.post("/{game_id}/moves", response_model=MoveResponse)
def save_move(
    game_id: int,
    data: MoveCreate,
    db: Session = Depends(get_db)
):
    game = db.query(Game).filter(Game.id == game_id).first()

    if not game:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )

    if game.game_status not in ["PLAYING", "CHECK"]:
        raise HTTPException(
            status_code=400,
            detail="Game is already finished"
        )

    if data.player_color != game.current_player:
        raise HTTPException(
            status_code=400,
            detail="Not this player's turn"
        )

    if data.current_player != ("B" if data.player_color == "W" else "W"):
        raise HTTPException(
            status_code=400,
            detail="Invalid next player"
        )

    move_count = db.query(Move).filter(
        Move.game_id == game_id
    ).count()

    if data.move_number != move_count + 1:
        raise HTTPException(
            status_code=400,
            detail="Invalid move number"
        )

    try:
        move_data = data.model_dump()

        
        state_fields = [
            "current_player",
            "castling_rights",
            "en_passant_target",
            "halfmove_clock",
            "fullmove_number",
            "game_status",
            "result"
        ]

        for field in state_fields:
            move_data.pop(field, None)

        move = Move(
            game_id=game_id,
            **move_data
        )

        # Update latest game state.
        game.current_board = data.resulting_board
        game.current_player = data.current_player
        game.castling_rights = data.castling_rights
        game.en_passant_target = data.en_passant_target
        game.halfmove_clock = data.halfmove_clock
        game.fullmove_number = data.fullmove_number
        game.game_status = data.game_status
        game.result = data.result

        db.add(move)
        db.commit()
        db.refresh(move)

        return move

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Could not save move"
        )


@router.get("/{game_id}/moves")
def get_moves(
    game_id: int,
    db: Session = Depends(get_db)
):

    game = db.query(Game).filter(Game.id == game_id).first()

    if not game:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )

    moves = db.query(Move).filter(
        Move.game_id == game_id
    ).order_by(Move.move_number).all()

    return moves
class GameFinish(BaseModel):
    game_status: str
    result: str



@router.put("/{game_id}/finish")
def finish_game(
    game_id: int,
    data: GameFinish,
    db: Session = Depends(get_db)
):

    game = db.query(Game).filter(Game.id == game_id).first()

    if not game:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )

    if game.game_status not in ["PLAYING", "CHECK"]:
        raise HTTPException(
            status_code=400,
            detail="Game is already finished"
        )

    if data.game_status != "RESIGNED":
        raise HTTPException(
            status_code=400,
            detail="Invalid finish status"
        )

    if data.result not in ["1-0", "0-1"]:
        raise HTTPException(
            status_code=400,
            detail="Invalid resignation result"
        )

    expected_result = (
        "0-1" if game.current_player == "W" else "1-0"
    )

    if data.result != expected_result:
        raise HTTPException(
            status_code=400,
            detail="Invalid resignation winner"
        )

    game.game_status = "RESIGNED"
    game.result = data.result

    db.commit()
    db.refresh(game)

    return {
        "message": "Game finished successfully",
        "game_id": game.id,
        "game_status": game.game_status,
        "result": game.result
    }
