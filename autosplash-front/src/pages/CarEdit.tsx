import { useEffect, useState } from 'preact/hooks'

import { fetchCarById, updateCarById } from '../api/cars'
import type { Car } from '../types/car'

interface CarEditProps {
  carId: number
  onGoHome: () => void
}

interface CarFormData {
  marca: string
  modelo: string
  anio: string
  kilometraje: string
  precio: string
  image_url: string
}

function toFormData(car: Car): CarFormData {
  return {
    marca: car.marca,
    modelo: car.modelo,
    anio: String(car.anio),
    kilometraje: String(car.kilometraje),
    precio: String(car.precio),
    image_url: car.image_url,
  }
}

export function CarEdit({ carId, onGoHome }: CarEditProps) {
  const [formData, setFormData] = useState<CarFormData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    setLoading(true)
    setError(null)
    setSuccessMessage(null)

    fetchCarById(carId)
      .then((car) => {
        if (!isMounted) {
          return
        }
        setFormData(toFormData(car))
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

  const updateField = (field: keyof CarFormData, value: string) => {
    setFormData((current) => {
      if (!current) {
        return current
      }
      return {
        ...current,
        [field]: value,
      }
    })
  }

  const handleSubmit = async (event: Event) => {
    event.preventDefault()

    if (!formData) {
      return
    }

    setSaving(true)
    setError(null)
    setSuccessMessage(null)

    const anio = Number(formData.anio)
    const kilometraje = Number(formData.kilometraje)
    const precio = Number(formData.precio)

    if (!formData.marca.trim() || !formData.modelo.trim() || !formData.image_url.trim()) {
      setSaving(false)
      setError('Completá marca, modelo e imagen.')
      return
    }

    if (!Number.isFinite(anio) || !Number.isFinite(kilometraje) || !Number.isFinite(precio)) {
      setSaving(false)
      setError('Año, kilometraje y precio deben ser números válidos.')
      return
    }

    try {
      const updatedCar = await updateCarById(carId, {
        marca: formData.marca.trim(),
        modelo: formData.modelo.trim(),
        anio,
        kilometraje,
        precio,
        image_url: formData.image_url.trim(),
      })
      setFormData(toFormData(updatedCar))
      setSuccessMessage('Auto actualizado correctamente.')
    } catch (requestError) {
      if (requestError instanceof Error) {
        setError(requestError.message)
      } else {
        setError('No se pudo actualizar el auto')
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <main class="page">
      <button type="button" class="back-button" onClick={onGoHome}>
        ← Volver al Home
      </button>

      <h1>Panel administración · Editar auto #{carId}</h1>

      {loading && <p class="status">Cargando auto...</p>}
      {error && <p class="status status-error">{error}</p>}
      {successMessage && <p class="status status-success">{successMessage}</p>}

      {!loading && formData && (
        <form class="admin-form" onSubmit={handleSubmit}>
          <label class="admin-field">
            <span>Marca</span>
            <input
              type="text"
              value={formData.marca}
              onInput={(event) => updateField('marca', (event.target as HTMLInputElement).value)}
              required
            />
          </label>

          <label class="admin-field">
            <span>Modelo</span>
            <input
              type="text"
              value={formData.modelo}
              onInput={(event) => updateField('modelo', (event.target as HTMLInputElement).value)}
              required
            />
          </label>

          <label class="admin-field">
            <span>Año</span>
            <input
              type="number"
              value={formData.anio}
              onInput={(event) => updateField('anio', (event.target as HTMLInputElement).value)}
              required
            />
          </label>

          <label class="admin-field">
            <span>Kilometraje</span>
            <input
              type="number"
              value={formData.kilometraje}
              onInput={(event) => updateField('kilometraje', (event.target as HTMLInputElement).value)}
              required
            />
          </label>

          <label class="admin-field">
            <span>Precio (ARS)</span>
            <input
              type="number"
              step="1"
              value={formData.precio}
              onInput={(event) => updateField('precio', (event.target as HTMLInputElement).value)}
              required
            />
          </label>

          <label class="admin-field admin-field-full">
            <span>URL de imagen</span>
            <input
              type="url"
              value={formData.image_url}
              onInput={(event) => updateField('image_url', (event.target as HTMLInputElement).value)}
              required
            />
          </label>

          <button type="submit" class="admin-save-button" disabled={saving}>
            {saving ? 'Guardando...' : 'Guardar cambios'}
          </button>
        </form>
      )}
    </main>
  )
}
