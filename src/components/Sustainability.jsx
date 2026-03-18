import React, { useEffect, useRef, useState } from 'react'

const Sustainability = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  const scrollToServices = () => {
    const target = document.getElementById('home-services')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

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
      className="bg-[#5a624e] py-20 lg:py-32 z-100"
    >
      <div className="values-full-bleed">
        <div className="mx-auto px-4 sm:px-6 lg:px-[50px]">
          <div
            className={`w-full bg-[#E0E4D8] p-8 lg:p-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
              <div className="space-y-8">
                <h2 className="text-[#4a5240] font-serif text-3xl sm:text-4xl lg:text-5xl font-light leading-tight uppercase tracking-wide">

                  Our Story<br />
                  Acre & 
                  Nest<br />
                </h2>
                <button
                  type="button"
                  onClick={scrollToServices}
                  className="px-6 py-2.5 bg-[#5a624e] text-cream-50 text-xs tracking-widest uppercase font-medium hover:bg-[#4a5240] transition-colors"
                >
                  Our Services
                </button>
              </div>
              <div className="space-y-6 text-[#3a4030] text-sm sm:text-base leading-relaxed">
                <p>
                 A thoughtfully restored farmhouse inspired by slow living, hospitality, and the serenity of Punjab's countryside. Every corner carries stories of gatherings, handcrafted details, and family-built memories.
                </p>
                <p>
                 Neena Bhinder and her son Shehzad imagined Acre & Nest as a sanctuary where celebrations feel personal and guests feel at home. Step inside to experience curated warmth, intentional design, and endless acres of calm.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Sustainability
