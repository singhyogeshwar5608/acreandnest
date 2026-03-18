import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useGalleryImages } from '../hooks/useGalleryImages'

const suitableFor = [
  { icon: '🎂', title: 'Birthdays', description: 'Celebrate special moments in nature' },
  { icon: '💛', title: 'Mehndi & Haldi', description: 'Traditional ceremonies with elegance' },
  { icon: '🎊', title: 'Private Celebrations', description: 'Intimate gatherings for any occasion' },
  { icon: '👨‍👩‍👧‍👦', title: 'Family Get-togethers', description: 'Quality time with loved ones' },
  { icon: '💼', title: 'Corporate Offsites', description: 'Team building in peaceful surroundings' }
]

const features = [
  'Spacious green lawns',
  'Open-field countryside backdrop',
  'Power and lighting support',
  'Vendor-friendly venue',
  'Dedicated parking space',
  'Capacity: Up to 100-120 guests'
]

const EVENTS_FALLBACK = {
  hero: {
    src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop',
    alt: 'Evening celebration'
  },
  column: [
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop'
  ],
  finale: [
    'https://images.unsplash.com/photo-1458640904116-093b74971de9?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop'
  ]
}

const FARMSTAY_IMAGE_COUNT = 13

const Events = () => {
  const { images } = useGalleryImages()

  const eventImages = useMemo(() => {
    if (!images || images.length <= FARMSTAY_IMAGE_COUNT) {
      return {
        hero: EVENTS_FALLBACK.hero,
        column: EVENTS_FALLBACK.column.map((src) => ({ src, alt: 'Event moment' })),
        finale: EVENTS_FALLBACK.finale.map((src) => ({ src, alt: 'Courtyard celebration' }))
      }
    }

    const available = images.slice(FARMSTAY_IMAGE_COUNT)
    const pick = (idx, fallbackAlt) => {
      const safe = available[idx]
      if (!safe) {
        return { src: EVENTS_FALLBACK.hero.src, alt: fallbackAlt }
      }
      return { src: safe.url, alt: safe.name || fallbackAlt }
    }

    const hero = pick(0, EVENTS_FALLBACK.hero.alt)
    const column = [pick(1, 'Event gathering'), pick(2, 'Event celebration')]
    const finale = [pick(3, 'Courtyard dinner'), pick(4, 'Lantern evening')]

    return {
      hero,
      column,
      finale
    }
  }, [images])

  return (
    <section className="bg-[#5f6b54] pt-[140px] lg:pt-[170px] pb-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 space-y-14">
        <div className="bg-[#e2e5d7] text-[#2a3021] shadow-xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-[#4b513f] mb-3">Events at Acre & Nest</p>
            <h1 className="font-serif text-4xl lg:text-5xl font-light mb-4">Celebrations Wrapped in Nature</h1>
            <p className="text-sm leading-relaxed">
              From intimate sundowners to soulful mehndi nights, our lawns, courtyards, and indoor suites shape
              experiences that feel bespoke and effortless.
            </p>
          </div>
          <div className="h-64 rounded-md overflow-hidden">
            <img
              src={eventImages.hero.src}
              alt={eventImages.hero.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="bg-[#f5f2e6] p-8 pb-10 lg:pb-16 shadow-lg">
            <p className="text-xs tracking-[0.35em] uppercase text-[#4b513f] mb-2">Events & Gatherings</p>
            <h2 className="font-serif text-3xl text-[#2a3021] mb-4">Celebrate Life at Acre & Nest</h2>
            <p className="text-sm text-[#3a4030] mb-6">
              Host intimate, elegant gatherings surrounded by nature and open skies.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {suitableFor.map(item => (
                <div key={item.title} className="bg-white rounded-md border border-[#dcdad0] p-4 shadow-sm">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <h3 className="text-lg font-serif text-[#2a3021]">{item.title}</h3>
                  <p className="text-sm text-[#4b513f]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-rows-2 gap-4">
            {eventImages.column.map((image, idx) => (
              <div key={`${image.src}-${idx}`} className={`rounded-md overflow-hidden shadow-lg ${idx === 1 ? 'lg:-translate-x-5' : ''}`}>
                <img src={image.src} alt={image.alt} className="w-full h-52 lg:h-[330px] object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#4b513f] text-white p-8 lg:p-10 shadow-lg">
          <h2 className="font-serif text-3xl mb-6">Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map(feature => (
              <div key={feature} className="flex items-start space-x-3">
                <span>✓</span>
                <p className="text-sm">{feature}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {eventImages.finale.map((image, idx) => (
            <div key={`${image.src}-${idx}`} className="h-64 overflow-hidden rounded-md shadow-lg">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="bg-white p-8 shadow-xl border border-[#e5e3d4] flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-[#4b513f] mb-2">Plan Your Event</p>
            <h3 className="font-serif text-3xl text-[#2a3021] mb-2">We make celebrations effortless</h3>
            <p className="text-sm text-[#3a4030]">
              Share your vision with us and we’ll help you design the most graceful gatherings in the countryside.
            </p>
          </div>
          <Link to="/contact" className="px-8 py-3 bg-[#3c7c45] text-white uppercase tracking-[0.35em] text-sm">
            Request a Callback →
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Events
