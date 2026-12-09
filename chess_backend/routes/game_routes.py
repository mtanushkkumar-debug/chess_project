
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import get_db
from models import Game
from schemas import GameCreate, GameResponse

router = APIRouter(prefix="/games", tags=["Games"])


class GameFinish(BaseModel):
    game_status: str
    result: str


@router.post("/", response_model=GameResponse)
def create_game(
    data: GameCreate,
    db: Session = Depends(get_db)
):

    if len(data.current_board) != 8 or any(
        len(row) != 8 for row in data.current_board
    ):
        raise HTTPException(
            status_code=400,
            detail="Board must be 8x8"
        )

    if data.current_player not in ["W", "B"]:
        raise HTTPException(
            status_code=400,
            detail="Invalid player"
        )

    game = Game(**data.model_dump())

    db.add(game)
    db.commit()
    db.refresh(game)

    return game


@router.get("/{game_id}", response_model=GameResponse)
def get_game(
    game_id: int,
    db: Session = Depends(get_db)
):
    game = db.query(Game).filter(
        Game.id == game_id
    ).first()

    if not game:
        raise HTTPException(
            status_code=404,
            detail="Game not found"
        )

    return game


@router.put("/{game_id}/finish")
def finish_game(
    game_id: int,
    data: GameFinish,
    db: Session = Depends(get_db)
):

    game = db.query(Game).filter(
        Game.id == game_id
    ).first()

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
