const FALLBACK_IMAGE_SRC = '/car-placeholder.svg'

interface CarImageProps {
  src: string
  alt: string
  class?: string
  loading?: 'lazy' | 'eager'
}

function handleImageError(event: Event) {
  const imageElement = event.currentTarget as HTMLImageElement

  if (imageElement.src.endsWith(FALLBACK_IMAGE_SRC)) {
    return
  }

  imageElement.onerror = null
  imageElement.src = FALLBACK_IMAGE_SRC
}

export function CarImage({ src, alt, class: className, loading = 'lazy' }: CarImageProps) {
  return (
    <img
      class={className}
      src={src}
      alt={alt}
      loading={loading}
      onError={handleImageError}
    />
  )
}