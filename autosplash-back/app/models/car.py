from dataclasses import dataclass


@dataclass(frozen=True)
class Car:
    id: int
    marca: str
    modelo: str
    anio: int
    kilometraje: int
    precio: float
    image_url: str
