import { useEffect, useMemo, useState } from 'preact/hooks'

import type { Car } from '../types/car'
import { CarImage } from './CarImage'

interface CarCarouselProps {
  cars: Car[]
  onViewCar: (carId: number) => void
}

const CARS_PER_SLIDE = 2
const AUTOPLAY_INTERVAL_MS = 3500

function formatPrice(price: number) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(price)
}

export function CarCarousel({ cars, onViewCar }: CarCarouselProps) {
  const carSlides = useMemo(() => {
    const slides: Car[][] = []
    for (let index = 0; index < cars.length; index += CARS_PER_SLIDE) {
      slides.push(cars.slice(index, index + CARS_PER_SLIDE))
    }
    return slides
  }, [cars])

  const [activeSlideIndex, setActiveSlideIndex] = useState(0)

  useEffect(() => {
    setActiveSlideIndex(0)
  }, [carSlides.length])

  useEffect(() => {
    if (carSlides.length <= 1) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveSlideIndex((previousIndex) => (previousIndex + 1) % carSlides.length)
    }, AUTOPLAY_INTERVAL_MS)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [carSlides.length])

  return (
    <section class="carousel" aria-label="Carrusel de autos">
      <div
        class="carousel-track"
        style={{ transform: `translateX(-${activeSlideIndex * 100}%)` }}
      >
        {carSlides.map((slideCars, slideIndex) => (
          <div class="carousel-slide" key={`slide-${slideIndex}`}>
            {slideCars.map((car) => (
              <article class="car-card" key={car.id}>
                <CarImage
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
            {slideCars.length < CARS_PER_SLIDE && <div class="car-card car-card-empty" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </section>
  )
}
