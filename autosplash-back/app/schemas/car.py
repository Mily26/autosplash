from pydantic import BaseModel


class CarResponse(BaseModel):
    id: int
    marca: str
    modelo: str
    anio: int
    kilometraje: int
    precio: float
    image_url: str
