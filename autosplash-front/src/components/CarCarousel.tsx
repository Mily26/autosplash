import type { Car } from '../types/car'

interface CarCarouselProps {
  cars: Car[]
  onViewCar: (carId: number) => void
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(price)
}

export function CarCarousel({ cars, onViewCar }: CarCarouselProps) {
  return (
    <section class="carousel" aria-label="Carrusel de autos">
      <div class="carousel-track">
        {cars.map((car) => (
          <article class="car-card" key={car.id}>
            <img
              class="car-image"
              src={car.image_url}
              alt={`${car.marca} ${car.modelo}`}
              loading="lazy"
            />
            <div class="car-content">
              <h2>{car.marca} {car.modelo}</h2>
              <p><strong>Año:</strong> {car.anio}</p>
              <p><strong>Kilometraje:</strong> {car.kilometraje.toLocaleString()} km</p>
              <p><strong>Precio:</strong> {formatPrice(car.precio)}</p>
              <button type="button" onClick={() => onViewCar(car.id)}>
                Ver auto
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
