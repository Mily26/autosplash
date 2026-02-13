from __future__ import annotations

import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent.parent / "data" / "autosplash.db"

SEED_CARS: tuple[tuple[str, str, int, int, float, str], ...] = (
    (
        "Toyota",
        "Corolla",
        2020,
        48000,
        18990.0,
        "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Honda",
        "Civic",
        2021,
        36000,
        21450.0,
        "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Mazda",
        "CX-5",
        2019,
        59000,
        23900.0,
        "https://images.unsplash.com/photo-1549927681-8f92f423b5cc?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Ford",
        "Mustang",
        2018,
        41000,
        32990.0,
        "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80",
    ),
)


def get_connection() -> sqlite3.Connection:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def init_db() -> None:
    with get_connection() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS cars (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                marca TEXT NOT NULL,
                modelo TEXT NOT NULL,
                anio INTEGER NOT NULL,
                kilometraje INTEGER NOT NULL,
                precio REAL NOT NULL,
                image_url TEXT NOT NULL
            )
            """
        )
        count = connection.execute("SELECT COUNT(*) FROM cars").fetchone()[0]
        if count == 0:
            connection.executemany(
                """
                INSERT INTO cars (marca, modelo, anio, kilometraje, precio, image_url)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                SEED_CARS,
            )
        connection.commit()
