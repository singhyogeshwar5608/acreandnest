import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useGalleryImages } from '../hooks/useGalleryImages'

const features = [
  'Golden-hour courtyards & verandas',
  'Power access & styling stations',
  'Private access for your crew',
  'Concierge support for setups'
]

const stats = [
  { value: '120+', label: 'Golden Hour Frames' },
  { value: '85+', label: 'Creative Teams Hosted' },
  { value: '15', label: 'Unique Backdrops' }
]

const FALLBACK_SECTIONS = [
  {
    hero: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop',
    heroAlt: 'Life on the Farms hero',
    title: 'Life on the Farms',
    cards: [
      { label: 'Harvest Trails', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=900&auto=format&fit=crop', alt: 'Harvest Trails' },
      { label: 'Morning Dew', image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=900&auto=format&fit=crop', alt: 'Morning Dew' },
      { label: 'Forest Edge', image: 'https://images.unsplash.com/photo-1459664018906-085c36f472af?q=80&w=900&auto=format&fit=crop', alt: 'Forest Edge' },
      { label: 'Earth Walks', image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?q=80&w=900&auto=format&fit=crop', alt: 'Earth Walks' },
      { label: 'Listening Post', image: 'https://images.unsplash.com/photo-1431440869543-efaf3388c585?q=80&w=900&auto=format&fit=crop', alt: 'Listening Post' }
    ]
  },
  {
    hero: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop',
    heroAlt: 'Forest Conversations hero',
    title: 'Forest Conversations',
    cards: [
      { label: 'Creekside', image: 'https://images.unsplash.com/photo-1500534310685-86dadc2d7e46?q=80&w=900&auto=format&fit=crop', alt: 'Creekside' },
      { label: 'Hammock Reads', image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=900&auto=format&fit=crop', alt: 'Hammock Reads' },
      { label: 'Sky Gazing', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=900&auto=format&fit=crop', alt: 'Sky Gazing' },
      { label: 'Silence Walks', image: 'https://images.unsplash.com/photo-1439396087961-98bc12c21176?q=80&w=900&auto=format&fit=crop', alt: 'Silence Walks' }
    ]
  },
  {
    hero: 'https://images.unsplash.com/photo-1451471016731-e963a8588be8?q=80&w=1600&auto=format&fit=crop',
    heroAlt: 'Evenings by Firelight hero',
    title: 'Evenings by Firelight',
    cards: [
      { label: 'Local Stories', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=900&auto=format&fit=crop', alt: 'Local Stories' },
      { label: 'Clay & Craft', image: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=900&auto=format&fit=crop', alt: 'Clay & Craft' },
      { label: 'Moonlit Notes', image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=900&auto=format&fit=crop', alt: 'Moonlit Notes' },
      { label: 'Slow Evenings', image: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?q=80&w=900&auto=format&fit=crop', alt: 'Slow Evenings' }
    ]
  }
]

const FARMSTAY_IMAGE_COUNT = 13
const EVENTS_IMAGE_COUNT = 5
const TOTAL_RESERVED_IMAGES = FARMSTAY_IMAGE_COUNT + EVENTS_IMAGE_COUNT

const Experiences = () => {
  const { images } = useGalleryImages()

  const gallerySections = useMemo(() => {
    if (!images || images.length <= TOTAL_RESERVED_IMAGES) {
      return FALLBACK_SECTIONS
    }

    const pool = images.slice(TOTAL_RESERVED_IMAGES)
    let poolIndex = 0

    const getFromPool = (fallback) => {
      const img = pool[poolIndex]
      if (img) {
        poolIndex += 1
        return {
          src: img.url,
          alt: img.name || fallback.alt || fallback.label || fallback.title || 'Acre & Nest experience'
        }
      }
      return { src: fallback.image || fallback.hero, alt: fallback.alt || fallback.label || fallback.title }
    }

    return FALLBACK_SECTIONS.map((section) => {
      const heroData = getFromPool({ hero: section.hero, title: section.title, alt: section.heroAlt })

      const cards = section.cards.map((card) => {
        const cardData = getFromPool(card)
        return {
          ...card,
          image: cardData.src,
          alt: cardData.alt
        }
      })

      return {
        ...section,
        hero: heroData.src,
        heroAlt: heroData.alt,
        cards
      }
    })
  }, [images])

  return (
    <section className="bg-[#5f6b54] pt-[100px] lg:pt-[120px] pb-20">
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <div className="bg-[#dde1cd] text-[#3a4030] px-6 sm:px-10 py-12 shadow-lg mt-4 lg:mt-8 mb-16">
          <p className="text-xs tracking-[0.3em] uppercase mb-4">Photoshoots at Acre & Nest</p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-4">Frame Every Story with Natural Poetry</h1>
          <p className="text-sm leading-relaxed mb-6">
            Blooming bougainvillea walls, vintage verandas, and dew-soaked lawns offer a cinematic canvas for wedding, fashion, and content shoots.
            Move seamlessly between indoor warmth and open skies without leaving the farm.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {features.map(feature => (
              <div key={feature} className="flex items-center space-x-3 text-sm">
                <span className="text-lg">◆</span>
                <p>{feature}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 mb-8">
            <Link
              to="/gallery"
              className="px-6 py-3 border border-[#3c7c45] text-[#3c7c45] text-sm tracking-[0.2em] uppercase hover:bg-[#3c7c45] hover:text-white transition-colors"
            >
              View Gallery
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {stats.map(stat => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-3xl text-[#3c7c45]">{stat.value}</p>
                <p className="text-xs tracking-[0.35em] uppercase text-[#5a624e]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {gallerySections.map(section => (
          <div key={section.title} className="mb-20">
            <div className="mb-8">
              <img src={section.hero} alt={section.heroAlt || section.title} className="w-full h-[260px] sm:h-[320px] lg:h-[380px] object-cover shadow-md" />
            </div>
            <div className="text-center mb-10">
              <p className="text-cream-200 text-xs tracking-[0.4em] uppercase mb-2">Walden Living</p>
              <h2 className="text-cream-50 font-serif text-3xl lg:text-4xl font-light">{section.title}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.cards.map(card => (
                <div key={card.label} className="bg-[#f4efe3] shadow-xl p-4">
                  <div className="w-full h-[220px] overflow-hidden">
                    <img src={card.image} alt={card.alt || card.label} className="w-full h-full object-cover" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <section className="bg-[#8FA07E] text-[#1f2015] rounded-md px-6 sm:px-10 py-12 shadow-2xl">
          <div className="text-center mb-8">
            <p className="text-xs tracking-[0.35em] uppercase text-white mb-2">What Makes Acre & Nest Perfect for Shoots</p>
            <h2 className="font-serif text-3xl text-white">What Makes Acre & Nest Perfect for Shoots</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {[
              'Blooming flower beds',
              'Expansive green lawns',
              'Traditional architectural elements',
              'Warm golden-hour light',
              'Open countryside backdrop',
              'Versatile natural settings'
            ].map(text => (
              <div key={text} className="flex items-center space-x-3 bg-white/90 border border-white/60 px-4 py-3 rounded-sm shadow">
                <span className="text-[#3c7c45] text-lg">✓</span>
                <p className="text-sm text-[#1f2015]">{text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-[#1f2015] mb-6">
            Dedicated photoshoot bookings available. Contact us to discuss your creative vision and schedule your session.
          </p>
          <div className="flex justify-center">
            <button className="px-8 py-3 rounded-full bg-white text-[#3c7c45] text-sm tracking-[0.25em] uppercase hover:bg-[#f5f5f5]">
              Book a Photoshoot
            </button>
          </div>
        </section>
      </div>
    </section>
  )
}

export default Experiences
