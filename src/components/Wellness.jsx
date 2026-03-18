import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useGalleryImages } from '../hooks/useGalleryImages'

const Wellness = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  const sectionRef = useRef(null)
  const { images } = useGalleryImages()

  const displayImages = useMemo(() => {
    if (images && images.length > 0) {
      return images.slice(0, 15).map((img, idx) => ({
        url: img.url,
        alt: img.name || `Gallery image ${idx + 1}`,
        span: idx === 0 ? 'md:col-span-2 md:row-span-2' : 
              idx === 4 ? 'md:row-span-2' : 
              idx === 5 ? 'md:col-span-2' : 
              idx === 8 ? 'md:col-span-2' : 
              idx === 10 ? 'md:col-span-2' : ''
      }))
    }
    return []
  }, [images])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])


  return (
    <section 
      ref={sectionRef}
      className="bg-[#AEB6A0] pt-32 lg:pt-36 pb-8"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-[#3a4030] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            VISUAL JOURNEY
          </p>
          <h2 className="text-[#3a4030] font-serif text-4xl sm:text-5xl lg:text-6xl font-light mb-6 leading-tight">
            Moments at
            <br />
            <span className="italic font-normal">Acre & Nest</span>
          </h2>
        </div>

        {displayImages.length > 0 ? (
          <div className="max-w-7xl mx-auto">
            <div 
              className={`grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4 grid-flow-dense transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {displayImages.map((image, index) => (
                <div 
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  className={`group relative overflow-hidden rounded-sm cursor-pointer transition-all duration-1000 ${image.span}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/gallery"
                className="inline-block px-8 py-3 bg-[#5a624e] text-cream-50 rounded-full text-sm tracking-[0.25em] uppercase font-semibold hover:bg-[#4a5240] transition-colors"
              >
                Show Full Gallery
              </Link>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-[#3a4030]">No gallery images available yet.</p>
          </div>
        )}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl"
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
                alt={selectedImage.alt}
                className="w-full max-h-[80vh] object-contain bg-black"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Wellness
