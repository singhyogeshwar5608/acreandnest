import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useGalleryImages } from '../hooks/useGalleryImages'

const accommodationHighlights = [
  'Modern English bungalow-style cottage with 2 bedrooms',
  'Expansive views of open fields and green lawns',
  'Fully equipped kitchen',
  'Comfortable living and dining spaces',
  'Veranda overlooking the farm',
  'Clean, modern bathrooms',
  'Pool access',
  'Bonfire and barbecue setup'
]

const farmLifePoints = [
  'Organic farm produce',
  'Open green spaces',
  'Peaceful environment',
  'Farm activities'
]

const diningExpectations = [
  'Fresh organic ingredients',
  'Traditional Punjabi flavors',
  'Customizable menu options',
  'Dietary preferences accommodated'
]

const perfectFor = [
  'Weekend getaways from Chandigarh and Mohali',
  'Families, couples, and close friends',
  'NRIs visiting Punjab',
  'Travelers exploring Chandigarh or any part of Punjab',
  'Guests seeking privacy, calm, and a meaningful break from routine',
  'Short daytime stays for a few hours of relaxation and reset'
]

const fallbackGallery = {
  hero: {
    src: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop',
    alt: 'Farmstay cottage'
  },
  pair: [
    {
      src: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?q=80&w=1600&auto=format&fit=crop',
      alt: 'Forest trail'
    },
    {
      src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop',
      alt: 'Golden hour lawns'
    }
  ],
  trio: [
    {
      src: 'https://images.unsplash.com/photo-1500534310685-86dadc2d7e46?q=80&w=1600&auto=format&fit=crop',
      alt: 'Creekside walk'
    },
    {
      src: 'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=1600&auto=format&fit=crop',
      alt: 'Outdoor dining'
    },
    {
      src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop',
      alt: 'Evening bonfire'
    }
  ],
  mosaic: [
    'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop'
  ],
  dining: {
    src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=1200&auto=format&fit=crop',
    alt: 'Dining table'
  },
  duo: [
    {
      src: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=1600&auto=format&fit=crop',
      alt: 'Garden detail'
    },
    {
      src: 'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?q=80&w=1600&auto=format&fit=crop',
      alt: 'Poolside evening'
    }
  ]
}

const Farmstay = () => {
  const { images } = useGalleryImages()

  const gallerySets = useMemo(() => {
    if (!images || images.length === 0) {
      return fallbackGallery
    }

    const pick = (index, fallbackImage) => {
      if (!images || images.length === 0) return fallbackImage
      const safeIndex = index % images.length
      const img = images[safeIndex]
      return {
        src: img.url,
        alt: img.name || fallbackImage.alt
      }
    }

    const hero = pick(0, fallbackGallery.hero)
    const pair = [pick(1, fallbackGallery.pair[0]), pick(2, fallbackGallery.pair[1])]
    const trio = [pick(3, fallbackGallery.trio[0]), pick(4, fallbackGallery.trio[1]), pick(5, fallbackGallery.trio[2])]
    const mosaic = [pick(6, { alt: 'Farm visual 1' }), pick(7, { alt: 'Farm visual 2' }), pick(8, { alt: 'Farm visual 3' }), pick(9, { alt: 'Farm visual 4' })]
    const dining = pick(10, fallbackGallery.dining)
    const duo = [pick(11, fallbackGallery.duo[0]), pick(12, fallbackGallery.duo[1])]

    return {
      hero,
      pair,
      trio,
      mosaic: mosaic.map((item, idx) => ({ ...item, src: item.src || fallbackGallery.mosaic[idx] })),
      dining,
      duo
    }
  }, [images])
  return (
    <section className="bg-[#5f6b54] pt-[140px] lg:pt-[170px] pb-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-[#e2e5d7] shadow-xl p-8 lg:p-12">
          <div>
            <p className="text-xs tracking-[0.35em] uppercase text-[#4b513f] mb-3">Your Home Away From Home</p>
            <h1 className="text-[#2a3021] font-serif text-4xl lg:text-5xl font-light mb-4">Comfortable Accommodation</h1>
            <p className="text-[#3a4030] text-base leading-relaxed">
              Farmstay Accommodation – a thoughtfully designed haven where modern comfort meets countryside calm.
            </p>
          </div>
          <div className="rounded-md overflow-hidden h-64 shadow-lg">
            <img
              src={gallerySets.hero.src}
              alt={gallerySets.hero.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-64 md:h-72 overflow-hidden rounded-md shadow-lg">
            <img
              src={gallerySets.pair[0].src}
              alt={gallerySets.pair[0].alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-64 md:h-72 overflow-hidden rounded-md shadow-lg">
            <img
              src={gallerySets.pair[1].src}
              alt={gallerySets.pair[1].alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {gallerySets.trio.map(image => (
            <div key={image.src} className="h-60 overflow-hidden rounded-md shadow-lg">
              <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 bg-[#f5f2e6] p-8 shadow-lg">
            <h2 className="font-serif text-3xl text-[#2a3021] mb-6">What You Get</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {accommodationHighlights.map(item => (
                <div key={item} className="flex items-start space-x-3">
                  <span className="text-[#3c7c45]">✓</span>
                  <p className="text-[#1f2015] text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#4b513f] text-white p-8 shadow-lg">
            <h3 className="font-serif text-2xl mb-4">Farm Life</h3>
            <p className="text-sm mb-6 text-white/90">
              Experience Authentic Farm Living. Wake up to the sounds of nature, breathe in fresh countryside air,
              and enjoy the simple pleasures of farm life.
            </p>
            <div className="space-y-3">
              {farmLifePoints.map(point => (
                <div key={point} className="flex items-start space-x-3">
                  <span>✓</span>
                  <p className="text-sm">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[#f0efe3] p-8 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-xs tracking-[0.35em] uppercase text-[#4b513f] mb-2">Farm Experience</p>
              <h2 className="font-serif text-3xl text-[#2a3021] mb-4">Visual Stories</h2>
              <p className="text-sm text-[#3a4030]">
                Experience Through Motion – Glide through Acre & Nest with a series of ambient clips capturing mornings,
                poolside afternoons, and twilight celebrations.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {gallerySets.mosaic.map((image, index) => (
                <div key={`${image.src}-${index}`} className={`h-32 sm:h-40 lg:h-44 overflow-hidden rounded ${index % 2 === 0 ? 'translate-y-2' : '-translate-y-2'}`}>
                  <img src={image.src} alt={image.alt || 'Farm visual'} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-white p-8 shadow-lg border border-[#e0e4d8]">
            <p className="text-xs tracking-[0.3em] uppercase text-[#4b513f] mb-2">Farm-to-Table Dining</p>
            <h2 className="font-serif text-3xl text-[#2a3021] mb-4">Wholesome Meals Included</h2>
            <p className="text-sm text-[#3a4030] mb-6">
              A wholesome breakfast is included with every stay. The menu is shared after booking and again prior to arrival,
              with flexibility based on availability and preferences.
            </p>
            <h3 className="text-[#4b513f] font-semibold mb-3">What to Expect</h3>
            <ul className="space-y-2 text-sm text-[#1f2015]">
              {diningExpectations.map(item => (
                <li key={item} className="flex items-start space-x-3">
                  <span>•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#e2e5d7] p-8 shadow-lg">
            <img
              src={gallerySets.dining.src}
              alt={gallerySets.dining.alt}
              className="w-full h-52 object-cover rounded mb-6"
            />
            <h3 className="font-serif text-2xl text-[#2a3021] mb-4">Perfect For</h3>
            <ul className="space-y-2 text-sm text-[#1f2015]">
              {perfectFor.map(item => (
                <li key={item} className="flex items-start space-x-3">
                  <span>•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gallerySets.duo.map(image => (
            <div key={image.src} className="h-64 overflow-hidden rounded-md shadow-lg">
              <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        <div className="bg-[#4b513f] text-white p-8 shadow-xl">
          <h3 className="font-serif text-3xl mb-3">Special Note for NRIs</h3>
          <p className="text-sm text-white/90 mb-6">
            Guests visiting from abroad can enjoy exclusive discounts upon sharing valid proof at the time of booking.
            After long journeys, we want Acre & Nest to be a place where you can truly rest and reconnect.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/contact" className="px-6 py-3 bg-white text-[#3c7c45] uppercase text-sm tracking-[0.3em]">
              Book Your Stay
            </Link>
            <Link to="/gallery" className="px-6 py-3 border border-white text-sm tracking-[0.3em] uppercase">
              Explore Gallery
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Farmstay
