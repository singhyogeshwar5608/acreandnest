import React, { useEffect, useState } from 'react'
import { useGalleryImages } from '../hooks/useGalleryImages'

const Gallery = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  const { images, loading } = useGalleryImages()

  useEffect(() => {
    setIsVisible(true)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [])

  const getGridSpan = (index) => {
    if (index % 11 === 0) return 'md:col-span-2 md:row-span-2'
    if (index % 7 === 0) return 'md:row-span-2'
    if (index % 5 === 0) return 'md:col-span-2'
    return ''
  }

  return (
    <section 
      className="bg-[#AEB6A0] pt-32 lg:pt-36 pb-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-[#3a4030] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            COMPLETE COLLECTION
          </p>
          <h1 className="text-[#3a4030] font-serif text-4xl sm:text-5xl lg:text-6xl font-light mb-6 leading-tight">
            Gallery
            <br />
            <span className="italic font-normal">Acre & Nest</span>
          </h1>
          <p className="text-[#3a4030] text-base max-w-2xl mx-auto">
            Explore our complete visual collection capturing the essence of farm life, celebrations, and serene moments at Acre & Nest.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#5a624e]"></div>
            <p className="text-[#3a4030] mt-4">Loading gallery...</p>
          </div>
        ) : images && images.length > 0 ? (
          <div className="max-w-7xl mx-auto">
            <div 
              className={`grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4 grid-flow-dense transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {images.map((image, index) => (
                <div 
                  key={image.id}
                  onClick={() => setSelectedImage(image)}
                  className={`group relative overflow-hidden rounded-sm cursor-pointer transition-all duration-1000 ${getGridSpan(index)}`}
                  style={{ transitionDelay: `${(index % 20) * 50}ms` }}
                >
                  <img
                    src={image.url}
                    alt={image.name || `Gallery image ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <p className="text-[#3a4030] text-sm">
                Showing {images.length} {images.length === 1 ? 'image' : 'images'}
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <svg className="w-20 h-20 mx-auto text-[#3a4030]/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-[#3a4030] text-lg">No images in gallery yet</p>
            <p className="text-[#3a4030]/70 text-sm mt-2">Images uploaded through the admin panel will appear here</p>
          </div>
        )}
      </div>
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                type="button"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white text-lg flex items-center justify-center hover:bg-black"
                onClick={() => setSelectedImage(null)}
                aria-label="Close image"
              >
                ×
              </button>
              <img
                src={selectedImage.url}
                alt={selectedImage.name || 'Gallery full view'}
                className="w-full max-h-[85vh] object-contain bg-black"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery
