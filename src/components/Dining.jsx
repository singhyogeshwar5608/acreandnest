import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useGalleryImages } from '../hooks/useGalleryImages'

const heroStats = [
  {
    value: '20+',
    title: 'ingredients',
    description: 'Fresh Picks — sourced daily from within the farm.'
  },
  {
    value: '4 moods',
    title: 'dining styles',
    description: 'Courtyard, verandah, picnics, and indoor experiences.'
  },
  {
    value: 'Masala chai & jaggery scones',
    title: 'guest favorites',
    description: 'Warm pours and nostalgic bites served every weekend.'
  }
]

const courses = [
  {
    title: 'Course 1',
    name: 'Kitchen Garden to Table',
    description: 'Curated tasting menus built around herbs and greens harvested hours before plating.'
  },
  {
    title: 'Course 2',
    name: 'Heritage Fire Feast',
    description: 'Chulha-fired breads, slow roasts, and clay-pot curries served under starlit pergolas.'
  },
  {
    title: 'Course 3',
    name: 'Sunset Graze Boards',
    description: 'Seasonal cheeses, honeycomb, and artisanal breads layered for intimate celebrations.'
  }
]

const FALLBACK_DINING_IMAGES = {
  hero: {
    src: 'https://images.unsplash.com/photo-1496417273033-288b4ab9f5c7?q=80&w=1200&auto=format&fit=crop',
    alt: 'Dining suite'
  },
  gallery: [
    {
      label: 'Dining spread',
      image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1200&auto=format&fit=crop'
    },
    {
      label: 'Evening dinner',
      image: 'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=1200&auto=format&fit=crop'
    },
    {
      label: 'Breakfast nook',
      image: 'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?q=80&w=1200&auto=format&fit=crop'
    },
    {
      label: 'Outdoor picnic',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop'
    }
  ]
}

const experienceCards = [
  {
    title: 'Morning Rituals',
    description: 'Sunrise chai flights & brass tiffin breakfasts.'
  },
  {
    title: 'Chef on Call',
    description: 'Collaborate on menus for intimate celebrations.'
  },
  {
    title: 'Picnic Edit',
    description: 'Rattan baskets, gingham spreads, and curated playlists.'
  }
]

const features = [
  'Seasonal Thali',
  'Outdoor Fire Pit',
  'Dessert Cart',
  "Chef's Pantry"
]

const FARMSTAY_IMAGE_COUNT = 13
const EVENTS_IMAGE_COUNT = 5
const RESERVED_OFFSET = FARMSTAY_IMAGE_COUNT + EVENTS_IMAGE_COUNT
const DINING_IMAGE_COUNT = 5 // hero + 4 gallery cards

const Dining = () => {
  const { images } = useGalleryImages()

  const diningImages = useMemo(() => {
    if (!images || images.length <= RESERVED_OFFSET) {
      return {
        hero: FALLBACK_DINING_IMAGES.hero,
        gallery: FALLBACK_DINING_IMAGES.gallery
      }
    }

    const available = images.slice(RESERVED_OFFSET)
    const pick = (idx, fallback) => {
      const item = available[idx]
      if (item) {
        return {
          src: item.url,
          alt: item.name || fallback.alt || fallback.label
        }
      }
      return { src: fallback.image || fallback.src, alt: fallback.alt || fallback.label }
    }

    const hero = pick(0, FALLBACK_DINING_IMAGES.hero)
    const gallery = FALLBACK_DINING_IMAGES.gallery.map((shot, idx) => {
      const selected = pick(idx + 1, shot)
      return {
        label: shot.label,
        image: selected.src,
        alt: selected.alt || shot.label
      }
    })

    return { hero, gallery }
  }, [images])

  return (
    <section className="bg-gradient-to-b from-[#697858] via-[#3c4932] to-[#11160f] text-cream-50 pt-32 lg:pt-36 pb-16 lg:pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Hero */}
        <div className="grid lg:grid-cols-[1.2fr,0.8fr] gap-10 lg:gap-14 mb-24">
          <div className="space-y-6">
            <p className="text-xs tracking-[0.4em] uppercase text-cream-200">Dining & Farm Fresh Experiences</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-tight">Slow Mornings, Warm Plates</h1>
            <p className="text-sm sm:text-base text-cream-200/90 max-w-2xl">
              Open-air dinners and golden hour table stories. Lantern-lit gatherings, pastel tablescapes, and menus that glow with seasonal produce. We plate what the land offers — thoughtful, intentional, and full of heart.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {heroStats.map((stat) => (
                <div key={stat.value} className="bg-white/10 border border-white/15 rounded-xl p-4 min-h-[150px]">
                  <p className="text-2xl font-serif text-cream-50 mb-1">{stat.value}</p>
                  <p className="text-sm uppercase tracking-[0.2em] text-cream-200">{stat.title}</p>
                  <p className="text-xs text-cream-100/80 mt-3 leading-relaxed">{stat.description}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-[#d4cfbe] text-[#1f2015] text-xs tracking-[0.3em] uppercase font-semibold hover:bg-[#f4efe3] transition-colors"
              >
                Plan a Feast
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full border border-white/40 text-cream-50 text-xs tracking-[0.3em] uppercase font-semibold hover:bg-white/10 transition-colors"
              >
                View Stay Menus
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60 rounded-[32px]" />
            <img
              src={diningImages.hero.src}
              alt={diningImages.hero.alt}
              className="w-full h-full min-h-[320px] object-cover rounded-[32px] shadow-2xl"
            />
          </div>
        </div>

        {/* Seasonal Tables */}
        <div className="grid lg:grid-cols-[0.9fr,1.1fr] gap-10 items-start mb-20">
          <div className="bg-[#5a624e] border border-[#6f7a5e] rounded-[28px] p-8 shadow-xl">
            <p className="text-xs tracking-[0.35em] uppercase text-cream-200 mb-3">Seasonal Tables</p>
            <h2 className="font-serif text-3xl text-cream-50 mb-4">What&apos;s on the Plate</h2>
            <p className="text-sm text-cream-100/90 mb-8">
              Menus shift with the harvest – think citrus-marinated greens in winter, rose-petal kheer during summer, and fire-roasted root vegetables through autumn evenings.
            </p>
            <div className="space-y-6">
              {courses.map((course) => (
                <div key={course.title} className="bg-white/15 rounded-2xl p-5 border border-white/20">
                  <p className="text-xs tracking-[0.4em] uppercase text-cream-200 mb-1">{course.title}</p>
                  <h3 className="font-serif text-xl text-cream-50 mb-2">{course.name}</h3>
                  <p className="text-sm text-cream-100/80 leading-relaxed">{course.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {diningImages.gallery.map((shot) => (
              <div key={shot.label} className="bg-white/10 rounded-[26px] p-3 border border-white/10 shadow-xl">
                <div className="h-[220px] rounded-[22px] overflow-hidden">
                  <img src={shot.image} alt={shot.alt || shot.label} className="w-full h-full object-cover" />
                </div>
                <p className="text-sm text-cream-100/80 mt-3">{shot.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Experience cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-24">
          {experienceCards.map((item) => (
            <div key={item.title} className="bg-[#7a8b63] border border-[#94a078] rounded-2xl p-6 shadow-lg text-[#1f2015]">
              <p className="text-xs tracking-[0.35em] uppercase text-cream-200 mb-2">{item.title}</p>
              <p className="text-sm text-[#1f2015] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Chef note */}
        <div className="bg-[#7A8B63] text-cream-50 rounded-[32px] p-8 lg:p-12 shadow-2xl">
          <p className="text-xs tracking-[0.35em] uppercase text-[#f4f2e9] mb-3">Chef&apos;s Note</p>
          <blockquote className="font-serif text-2xl sm:text-3xl lg:text-4xl text-cream-50 mb-6">
            “Food tastes like home when it travels the shortest distance.”
          </blockquote>
          <p className="text-sm text-cream-50/80 max-w-3xl mb-6">
            We plan every menu with generous pauses – time to chat with our culinary team, watch your meal being cooked, and toast the moment. Vegetarian-forward by default, but always playful.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full bg-cream-50 text-[#3c7c45] text-xs tracking-[0.3em] uppercase font-semibold hover:bg-[#f4efe3] transition-colors"
            >
              Discuss Menus
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full border border-cream-50/30 text-cream-50 text-xs tracking-[0.3em] uppercase font-semibold hover:bg-white/10 transition-colors"
            >
              Book Private Dining
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {features.map((feature) => (
              <div key={feature} className="border border-white/30 rounded-2xl px-5 py-4 bg-white/10">
                <p className="text-xs tracking-[0.35em] uppercase text-[#f4f2e9] mb-1">Feature</p>
                <p className="text-sm font-medium text-cream-50">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dining
