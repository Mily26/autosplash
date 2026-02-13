import { useEffect, useState } from 'preact/hooks'

import { fetchCars } from '../api/cars'
import { CarCarousel } from '../components/CarCarousel'
import { CarImage } from '../components/CarImage'
import type { Car } from '../types/car'

interface HomeProps {
  onViewCar: (carId: number) => void
  onEditCar: (carId: number) => void
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(price)
}

export function Home({ onViewCar, onEditCar }: HomeProps) {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    fetchCars()
      .then((data) => {
        if (!isMounted) {
          return
        }
        setCars(data)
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
  }, [])

  return (
    <main class="page">
      <h1>Autosplash</h1>
      {loading && <p class="status">Cargando autos...</p>}
      {error && <p class="status status-error">{error}</p>}
      {!loading && !error && cars.length > 0 && (
        <>
          <CarCarousel cars={cars} onViewCar={onViewCar} />

          <section class="car-grid-section" aria-label="Todos los autos disponibles">
            <h2>Todos los autos</h2>
            <div class="car-grid">
              {cars.map((car) => (
                <article class="car-card" key={`grid-${car.id}`}>
                  <CarImage
                    class="car-image"
                    src={car.image_url}
                    alt={`${car.marca} ${car.modelo}`}
                    loading="lazy"
                  />
                  <div class="car-content">
                    <h3>{car.marca} {car.modelo}</h3>
                    <p><strong>Año:</strong> {car.anio}</p>
                    <p><strong>Kilometraje:</strong> {car.kilometraje.toLocaleString()} km</p>
                    <p><strong>Precio:</strong> {formatPrice(car.precio)}</p>
                    <button type="button" onClick={() => onViewCar(car.id)}>
                      Ver auto
                    </button>
                    <button type="button" class="edit-button" onClick={() => onEditCar(car.id)}>
                      Editar auto
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  )
}
