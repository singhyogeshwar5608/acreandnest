import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { servicesService } from '../services/firebaseService'

const ServicesShowcase = () => {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [itemsPerView, setItemsPerView] = useState(1)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedService, setSelectedService] = useState(null)

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true)
      const result = await servicesService.getServices()
      if (result.success) {
        setServices(result.data)
      }
      setLoading(false)
    }

    fetchServices()
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setItemsPerView(4)
      } else if (window.innerWidth >= 1024) {
        setItemsPerView(3)
      } else if (window.innerWidth >= 640) {
        setItemsPerView(2)
      } else {
        setItemsPerView(1)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    setCurrentIndex(0)
  }, [itemsPerView, services.length])

  const maxIndex = useMemo(() => {
    if (services.length <= itemsPerView) return 0
    return services.length - itemsPerView
  }, [services.length, itemsPerView])

  const handlePrev = () => {
    setCurrentIndex(prev => Math.max(prev - 1, 0))
  }

  const handleNext = () => {
    setCurrentIndex(prev => Math.min(prev + 1, maxIndex))
  }

  const truncateDescription = (text = '') => {
    if (!text) return ''
    const words = text.trim().split(/\s+/)
    const preview = words.slice(0, 25).join(' ')
    return `${preview}...`
  }

  const handleCardClick = (service) => {
    setSelectedService(service)
  }

  const closeModal = () => {
    setSelectedService(null)
  }

  return (
    <section id="home-services" className="bg-[#eef0e3] py-20">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.35em] uppercase text-[#5a624e] mb-3">Walden Offerings</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2a3021] font-light">Curated Acre & Nest Services</h2>
          <p className="text-sm text-[#3a4030] max-w-3xl mx-auto mt-4">
            Retreat stays, farm dinners, and gatherings shaped by Punjab's warmth. Browse a sampling of experiences hosted on the farm.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-2 border-[#5a624e] border-t-transparent"></div>
            <p className="text-[#3a4030] mt-4">Loading services...</p>
          </div>
        ) : services.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-10 text-center text-[#3a4030]">
            No services have been published yet. Add them in the admin panel to showcase them here.
          </div>
        ) : (
          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500"
                style={{ transform: `translateX(-${(currentIndex * 100) / itemsPerView}%)` }}
              >
                {services.map(service => (
                  <article
                    key={service.id}
                    className="w-full px-3 flex-shrink-0"
                    style={{ maxWidth: `${100 / itemsPerView}%` }}
                  >
                    <div 
                      onClick={() => handleCardClick(service)}
                      className="bg-white h-full rounded-3xl shadow-sm overflow-hidden flex flex-col cursor-pointer hover:shadow-lg transition-shadow"
                    >
                      {service.imageUrl && (
                        <div className="h-52 overflow-hidden">
                          <img
                            src={service.imageUrl}
                            alt={service.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-6 flex flex-col gap-4 flex-1">
                        <h3 className="font-serif text-2xl text-[#2a3021]">{service.title}</h3>

                        {service.description && (
                          <p className="text-sm text-[#3a4030]/90 leading-relaxed break-words">
                            {truncateDescription(service.description)}
                          </p>
                        )}

                        <div className="mt-auto pt-2">
                          <Link
                            to="/contact"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center text-sm font-semibold text-[#5a624e] hover:text-[#3c4932]"
                          >
                            Plan this experience →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {services.length > itemsPerView && (
              <div className="flex justify-between items-center mt-6">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className={`px-4 py-2 rounded-full border border-[#5a624e] text-[#5a624e] text-sm font-semibold transition-colors ${
                    currentIndex === 0 ? 'opacity-40 cursor-not-allowed' : 'hover:bg-[#5a624e] hover:text-white'
                  }`}
                >
                  Prev
                </button>
                <div className="flex gap-2">
                  {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-2 w-2 rounded-full ${idx === currentIndex ? 'bg-[#5a624e]' : 'bg-[#c9d0bd]'}`}
                    ></span>
                  ))}
                </div>
                <button
                  onClick={handleNext}
                  disabled={currentIndex === maxIndex}
                  className={`px-4 py-2 rounded-full border border-[#5a624e] text-[#5a624e] text-sm font-semibold transition-colors ${
                    currentIndex === maxIndex ? 'opacity-40 cursor-not-allowed' : 'hover:bg-[#5a624e] hover:text-white'
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}

        {selectedService && (
          <div 
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <div 
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedService.imageUrl && (
                <div className="max-h-[70vh] min-h-[16rem] w-full flex items-center justify-center bg-black/5 rounded-t-3xl overflow-hidden">
                  <img
                    src={selectedService.imageUrl}
                    alt={selectedService.title}
                    className="max-h-full w-full object-contain"
                  />
                </div>
              )}
              <div className="p-8">
                <h2 className="font-serif text-3xl text-[#2a3021] mb-4">{selectedService.title}</h2>
                {selectedService.description && (
                  <p className="text-base text-[#3a4030] leading-relaxed mb-6 whitespace-pre-wrap break-words">
                    {selectedService.description}
                  </p>
                )}
                <div className="flex gap-4">
                  <Link
                    to="/contact"
                    className="px-6 py-3 bg-[#5a624e] text-white rounded-full text-sm font-semibold hover:bg-[#4a5240] transition-colors"
                  >
                    Plan this experience
                  </Link>
                  <button
                    onClick={closeModal}
                    className="px-6 py-3 border border-gray-300 rounded-full text-sm font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default ServicesShowcase
