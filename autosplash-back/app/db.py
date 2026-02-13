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
        27500000.0,
        "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Honda",
        "Civic",
        2021,
        36000,
        33200000.0,
        "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Ford",
        "Ranger",
        2022,
        31000,
        46800000.0,
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Chevrolet",
        "Tracker",
        2021,
        44000,
        31900000.0,
        "https://images.unsplash.com/photo-1549399542-7e8f2e9ef5f6?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Fiat",
        "Cronos",
        2023,
        18000,
        25800000.0,
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Peugeot",
        "208",
        2022,
        29000,
        27400000.0,
        "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Volkswagen",
        "Taos",
        2022,
        35000,
        38600000.0,
        "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Renault",
        "Duster",
        2021,
        51000,
        29800000.0,
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Nissan",
        "Kicks",
        2022,
        27000,
        34100000.0,
        "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Jeep",
        "Renegade",
        2021,
        39000,
        37200000.0,
        "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Toyota",
        "Hilux",
        2020,
        62000,
        45900000.0,
        "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Volkswagen",
        "Amarok",
        2019,
        73000,
        41800000.0,
        "https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Renault",
        "Sandero",
        2020,
        56000,
        22400000.0,
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",
    ),
    (
        "Citroën",
        "C4 Cactus",
        2021,
        42000,
        30700000.0,
        "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80",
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

        existing_rows = connection.execute(
            """
            SELECT marca, modelo, anio
            FROM cars
            """
        ).fetchall()
        existing_keys = {
            (row["marca"], row["modelo"], row["anio"]) for row in existing_rows
        }

        cars_to_insert = [
            car for car in SEED_CARS if (car[0], car[1], car[2]) not in existing_keys
        ]

        if cars_to_insert:
            connection.executemany(
                """
                INSERT INTO cars (marca, modelo, anio, kilometraje, precio, image_url)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                cars_to_insert,
            )
        connection.commit()
