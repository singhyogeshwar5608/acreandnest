import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useGalleryImages } from '../hooks/useGalleryImages'

const Values = () => {
  const [isVisible, setIsVisible] = useState(false)
  const { images } = useGalleryImages()
  const sectionRef = useRef(null)

  const valueImages = useMemo(() => {
    if (images && images.length > 0) {
      return images.slice(0, 3).map((img, idx) => ({
        src: img.url,
        alt: img.name || `Gallery image ${idx + 1}`
      }))
    }
    return [
      {
        src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop',
        alt: 'Forest path'
      },
      {
        src: 'https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=800&auto=format&fit=crop',
        alt: 'Green leaves'
      },
      {
        src: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=800&auto=format&fit=crop',
        alt: 'Mossy stones'
      }
    ]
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
      className="bg-transparent py-0"
    >
      <div className="values-full-bleed px-0 ">
        <div 
          className={`grid grid-cols-1 md:grid-cols-4 gap-0 md:gap-[3px] transition-all duration-1000  ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div 
            className={`transition-all duration-1000  ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '0ms' }}
          >
            <div className="overflow-hidden rounded-sm h-[220px] sm:h-[280px] md:h-[460px] lg:h-[520px] w-screen md:w-full -mx-[50vw] md:mx-0 relative left-1/2 md:left-0 bg-transparent">
              <img
                src={valueImages[0].src}
                alt={valueImages[0].alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 fixed top-0 left-0"
              />
            </div>
          </div>

          <div 
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="bg-sage-600 p-8 lg:p-12 rounded-sm h-[220px] sm:h-[280px] md:h-[460px] lg:h-[520px] w-screen md:w-full -mx-[50vw] md:mx-0 relative left-1/2 md:left-0 flex flex-col justify-center">
              <h3 className="text-cream-50 font-serif text-3xl lg:text-4xl font-light mb-2.5 leading-tight">
                Farmstead Harmony
              </h3>
              <p className="text-cream-100 text-lg lg:text-xl leading-relaxed">
                Acre & Nest was built so guests could settle into Punjab's slower rhythm—sunlit verandas, handmade details, and heartfelt hosting that keeps every gathering grounded and calm.
              </p>
            </div>
          </div>

          <div 
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <div className="overflow-hidden rounded-sm h-[220px] sm:h-[280px] md:h-[460px] lg:h-[520px] w-screen md:w-full -mx-[50vw] md:mx-0 relative left-1/2 md:left-0 bg-transparent">
              <img
                src={valueImages[1].src}
                alt={valueImages[1].alt}
                className="2xl:hidden w-full h-full object-cover hover:scale-105 transition-transform duration-700 fixed top-0 left-0"
              />
            </div>
          </div>

          <div 
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <div className="overflow-hidden rounded-sm h-[220px] sm:h-[280px] md:h-[460px] lg:h-[520px] w-screen md:w-full -mx-[50vw] md:mx-0 relative left-1/2 md:left-0 bg-transparent">
              <img
                src={valueImages[2].src}
                alt={valueImages[2].alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 fixed top-0 left-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Values
