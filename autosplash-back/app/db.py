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
        "https://www.motortrend.com/uploads/sites/5/2020/06/2020-Toyota-Corolla-01.jpg",
    ),
    (
        "Honda",
        "Civic",
        2021,
        36000,
        33200000.0,
        "https://www.autotrader.com/wp-content/uploads/2020/08/2021-honda-civic-hatchback-front-left-side.jpg?resize=880",
    ),
    (
        "Ford",
        "Ranger",
        2022,
        31000,
        46800000.0,
        "https://images.carexpert.com.au/resize/3000/-/app/uploads/2022/04/NextGenRanger_Sport_Front-3QTR_static.jpeg",
    ),
    (
        "Chevrolet",
        "Tracker",
        2021,
        44000,
        31900000.0,
        "https://cdn.motor1.com/images/mgl/z2nrL/s1/chevrolet-tracker-2021---imagens-do-site.jpg",
    ),
    (
        "Fiat",
        "Cronos",
        2023,
        18000,
        25800000.0,
        "https://guiaauto.com.br/wp-content/uploads/2022/02/Cronos-1.jpg",
    ),
    (
        "Peugeot",
        "208",
        2022,
        29000,
        27400000.0,
        "https://cdn.motor1.com/images/mgl/3WQYkj/s1/peugeot-208-1.2-puretech-130-gt-2022-im-test.jpg",
    ),
    (
        "Volkswagen",
        "Taos",
        2022,
        35000,
        38600000.0,
        "https://autonxt.net/wp-content/uploads/2020/10/2022_Volkswagen_Taos_6.jpg",
    ),
    (
        "Renault",
        "Duster",
        2021,
        51000,
        29800000.0,
        "https://1.bp.blogspot.com/-lPaEgECdk9k/XlnBzHVbtYI/AAAAAAAAbWw/8uG7yl_d4mIAO5SMtvuJky_CIxLqoe_pwCLcBGAsYHQ/s1600/Novo-Renault-Duster-2021%2B%25285%2529.jpg",
    ),
    (
        "Nissan",
        "Kicks",
        2022,
        27000,
        34100000.0,
        "https://autotest.com.ar/wp-content/uploads/2020/11/NISSAN-KICKS-2022-PORTADA.jpg",
    ),
    (
        "Jeep",
        "Renegade",
        2021,
        39000,
        37200000.0,
        "https://media.ed.edmunds-media.com/jeep/renegade/2021/oem/2021_jeep_renegade_4dr-suv_80th-anniversary-edition_fq_oem_1_1280.jpg",
    ),
    (
        "Toyota",
        "Hilux",
        2020,
        62000,
        45900000.0,
        "https://media.autoexpress.co.uk/image/private/s--JjTwsrSq--/v1607339917/autoexpress/2020/12/Toyota%20Hilux%20UK%202020-17.jpg",
    ),
    (
        "Volkswagen",
        "Amarok",
        2019,
        73000,
        41800000.0,
        "https://carsguide-res.cloudinary.com/image/upload/f_auto,fl_lossy,q_auto,t_cg_hero_large/v1/editorial/2019-Volkswagen-Amarok-Core-V6-1001x565p%20v2.JPG",
    ),
    (
        "Renault",
        "Sandero",
        2020,
        56000,
        22400000.0,
        "https://www.autodato.com/wp-content/uploads/2019/07/Renault-Sandero-2020-2.jpg",
    ),
    (
        "Citroën",
        "C4 Cactus",
        2021,
        42000,
        30700000.0,
        "https://1.bp.blogspot.com/-djWOH4Vwp8U/X5rR8Jfh6CI/AAAAAAAAlLs/kq8fWJ0xg0Ufe3t1XxaMe99SBJHPh1fiwCLcBGAsYHQ/s2048/citroen-c4-cactus-c-series%2B%252811%2529.jpg",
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
