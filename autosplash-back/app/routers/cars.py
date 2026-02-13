from __future__ import annotations

from fastapi import APIRouter, HTTPException

from app.db import get_connection
from app.schemas.car import CarResponse, CarUpdateRequest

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


@router.put("/{car_id}", response_model=CarResponse)
def update_car(car_id: int, payload: CarUpdateRequest) -> CarResponse:
    with get_connection() as connection:
        existing_row = connection.execute(
            """
            SELECT id
            FROM cars
            WHERE id = ?
            """,
            (car_id,),
        ).fetchone()

        if existing_row is None:
            raise HTTPException(status_code=404, detail="Auto no encontrado")

        connection.execute(
            """
            UPDATE cars
            SET marca = ?,
                modelo = ?,
                anio = ?,
                kilometraje = ?,
                precio = ?,
                image_url = ?
            WHERE id = ?
            """,
            (
                payload.marca,
                payload.modelo,
                payload.anio,
                payload.kilometraje,
                payload.precio,
                payload.image_url,
                car_id,
            ),
        )

        updated_row = connection.execute(
            """
            SELECT id, marca, modelo, anio, kilometraje, precio, image_url
            FROM cars
            WHERE id = ?
            """,
            (car_id,),
        ).fetchone()
        connection.commit()

    if updated_row is None:
        raise HTTPException(status_code=500, detail="No se pudo actualizar el auto")

    return CarResponse(**dict(updated_row))
