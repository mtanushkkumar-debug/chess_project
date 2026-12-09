
from pydantic import BaseModel, ConfigDict, Field
from typing import Optional


class GameCreate(BaseModel):
    white_player: str
    black_player: str

    current_board: list[list[Optional[str]]]
    castling_rights: dict
    en_passant_target: Optional[dict] = None
    current_player: str = "W"
    halfmove_clock: int = 0
    fullmove_number: int = 1


class MoveCreate(BaseModel):
    move_number: int
    player_color: str
    from_row: int
    from_col: int
    to_row: int
    to_col: int
    promotion: Optional[str] = None
    special_move: Optional[str] = None
    captured_piece: Optional[str] = None
    resulting_board: list[list[Optional[str]]]
    resulting_fen: Optional[str] = None

    current_player: str
    castling_rights: dict
    en_passant_target: Optional[dict] = None
    halfmove_clock: int
    fullmove_number: int
    game_status: str = "PLAYING"
    result: Optional[str] = None


class MoveResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    move_number: int
    player_color: str

    from_row: int
    from_col: int
    to_row: int
    to_col: int

    promotion: Optional[str]
    special_move: Optional[str]
    captured_piece: Optional[str]
    resulting_board: list[list[Optional[str]]]
    resulting_fen: Optional[str]


class GameResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    white_player: str
    black_player: str
    current_player: str
    current_board: list[list[Optional[str]]]
    castling_rights: dict
    en_passant_target: Optional[dict]
    halfmove_clock: int
    fullmove_number: int
    game_status: str
    result: Optional[str]
    moves: list[MoveResponse] = []
