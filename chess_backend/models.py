from sqlalchemy import (
    Column,
    Integer,
    String,
    DateTime,
    ForeignKey,
    JSON,
    func,
    UniqueConstraint
)
from sqlalchemy.orm import relationship
from database import Base

class Game(Base):
    __tablename__ = "games"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    white_player = Column(String(100), nullable=False)
    black_player = Column(String(100), nullable=False)
    current_player = Column(String(1), nullable=False, default="W")
    current_board = Column(JSON, nullable=False)
    castling_rights = Column(JSON, nullable=False)
    en_passant_target = Column(JSON, nullable=True)

    halfmove_clock = Column(Integer, default=0, nullable=False)
    fullmove_number = Column(Integer, default=1, nullable=False)

    game_status = Column(String(40), default="PLAYING", nullable=False)
    result = Column(String(10), nullable=True)

    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(
        DateTime,
        server_default=func.now(),
        onupdate=func.now()
    )

    moves = relationship(
        "Move",
        back_populates="game",
        cascade="all, delete-orphan",
        order_by="Move.move_number"
    )


class Move(Base):
    __tablename__ = "moves"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    game_id = Column(
        Integer,
        ForeignKey("games.id", ondelete="CASCADE"),
        nullable=False
    )
    move_number = Column(Integer, nullable=False)
    player_color = Column(String(1), nullable=False)
    from_row = Column(Integer, nullable=False)
    from_col = Column(Integer, nullable=False)
    to_row = Column(Integer, nullable=False)
    to_col = Column(Integer, nullable=False)
    promotion = Column(String(1), nullable=True)
    special_move = Column(String(30), nullable=True)
    captured_piece = Column(String(2), nullable=True)
    resulting_board = Column(JSON, nullable=False)
    resulting_fen = Column(String(100), nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    game = relationship("Game", back_populates="moves")

    __table_args__ = (
        UniqueConstraint(
            "game_id",
            "move_number",
            name="unique_game_move_number"
        ),
    )
