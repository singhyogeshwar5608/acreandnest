import { useEffect, useMemo, useState } from 'react'
import { galleryService } from '../services/firebaseService'

const galleryCache = {
  data: null,
  promise: null
}

const normalizeImages = (data = []) => {
  return [...data]
    .filter(Boolean)
    .sort((a, b) => {
      const aTime = a?.uploadedAt?.seconds ?? a?.uploadedAt ?? 0
      const bTime = b?.uploadedAt?.seconds ?? b?.uploadedAt ?? 0
      return bTime - aTime
    })
}

export const useGalleryImages = () => {
  const [images, setImages] = useState(galleryCache.data || [])
  const [loading, setLoading] = useState(!galleryCache.data)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    const fetchImages = async () => {
      const shouldShowSpinner = !galleryCache.data
      if (shouldShowSpinner) {
        setLoading(true)
      }
      try {
        if (!galleryCache.promise) {
          galleryCache.promise = galleryService
            .getImages()
            .then((result) => {
              if (!result.success) {
                throw new Error(result.error || 'Failed to load gallery images')
              }
              galleryCache.data = normalizeImages(result.data)
              return result.data
            })
            .finally(() => {
              galleryCache.promise = null
            })
        }

        const data = await galleryCache.promise
        const normalized = normalizeImages(data)
        if (isMounted) {
          setImages(normalized)
          setError(null)
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load gallery images')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    if (galleryCache.data) {
      setImages(galleryCache.data)
    }

    fetchImages()

    return () => {
      isMounted = false
    }
  }, [])

  const refresh = async () => {
    setLoading(true)
    try {
      const result = await galleryService.getImages()
      if (!result.success) {
        throw new Error(result.error || 'Failed to load gallery images')
      }
      const normalized = normalizeImages(result.data)
      galleryCache.data = normalized
      setImages(normalized)
      setError(null)
    } catch (err) {
      setError(err.message || 'Failed to load gallery images')
    } finally {
      setLoading(false)
    }
  }

  return useMemo(
    () => ({
      images,
      loading,
      error,
      refresh
    }),
    [images, loading, error]
  )
}
