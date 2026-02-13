import type { Car } from '../types/car'

const API_BASE = 'http://127.0.0.1:8000'

export async function fetchCars(): Promise<Car[]> {
  const response = await fetch(`${API_BASE}/cars`)
  if (!response.ok) {
    throw new Error('No se pudo cargar la lista de autos')
  }
  return response.json()
}

export async function fetchCarById(id: number): Promise<Car> {
  const response = await fetch(`${API_BASE}/cars/${id}`)
  if (!response.ok) {
    throw new Error('No se pudo cargar el auto')
  }
  return response.json()
}
