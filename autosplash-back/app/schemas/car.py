from pydantic import BaseModel


class CarResponse(BaseModel):
    id: int
    marca: str
    modelo: str
    anio: int
    kilometraje: int
    precio: float
    image_url: str


class CarUpdateRequest(BaseModel):
    marca: str
    modelo: str
    anio: int
    kilometraje: int
    precio: float
    image_url: str
