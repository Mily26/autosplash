import { useEffect, useState } from 'preact/hooks'

import { fetchCarById } from '../api/cars'
import { CarImage } from '../components/CarImage'
import type { Car } from '../types/car'

interface CarDetailProps {
  carId: number
  onGoHome: () => void
  onEditCar: (carId: number) => void
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(price)
}

export function CarDetail({ carId, onGoHome, onEditCar }: CarDetailProps) {
  const [car, setCar] = useState<Car | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    fetchCarById(carId)
      .then((data) => {
        if (!isMounted) {
          return
        }
        setCar(data)
      })
      .catch((requestError: Error) => {
        if (!isMounted) {
          return
        }
        setError(requestError.message)
      })
      .finally(() => {
        if (!isMounted) {
          return
        }
        setLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [carId])

  return (
    <main class="page">
      <button type="button" class="back-button" onClick={onGoHome}>
        ← Volver al Home
      </button>

      {loading && <p class="status">Cargando detalle...</p>}
      {error && <p class="status status-error">{error}</p>}

      {!loading && !error && car && (
        <article class="detail-card">
          <CarImage
            class="detail-image"
            src={car.image_url}
            alt={`${car.marca} ${car.modelo}`}
            loading="lazy"
          />
          <h1>{car.marca} {car.modelo}</h1>
          <p><strong>Marca:</strong> {car.marca}</p>
          <p><strong>Modelo:</strong> {car.modelo}</p>
          <p><strong>Año:</strong> {car.anio}</p>
          <p><strong>Kilometraje:</strong> {car.kilometraje.toLocaleString()} km</p>
          <p><strong>Precio:</strong> {formatPrice(car.precio)}</p>
          <button type="button" class="edit-button" onClick={() => onEditCar(car.id)}>
            Editar auto
          </button>
        </article>
      )}
    </main>
  )
}
