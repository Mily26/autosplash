from __future__ import annotations

from fastapi import APIRouter, HTTPException

from app.db import get_connection
from app.schemas.car import CarResponse

router = APIRouter(prefix="/cars", tags=["cars"])


@router.get("", response_model=list[CarResponse])
def list_cars() -> list[CarResponse]:
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT id, marca, modelo, anio, kilometraje, precio, image_url
            FROM cars
            ORDER BY id ASC
            """
        ).fetchall()

    return [CarResponse(**dict(row)) for row in rows]


@router.get("/{car_id}", response_model=CarResponse)
def get_car(car_id: int) -> CarResponse:
    with get_connection() as connection:
        row = connection.execute(
            """
            SELECT id, marca, modelo, anio, kilometraje, precio, image_url
            FROM cars
            WHERE id = ?
            """,
            (car_id,),
        ).fetchone()

    if row is None:
        raise HTTPException(status_code=404, detail="Auto no encontrado")

    return CarResponse(**dict(row))
