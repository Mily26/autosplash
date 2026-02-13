import { useEffect, useState } from 'preact/hooks'

import { fetchCars } from '../api/cars'
import { CarCarousel } from '../components/CarCarousel'
import type { Car } from '../types/car'

interface HomeProps {
  onViewCar: (carId: number) => void
}

export function Home({ onViewCar }: HomeProps) {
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
        <CarCarousel cars={cars} onViewCar={onViewCar} />
      )}
    </main>
  )
}
