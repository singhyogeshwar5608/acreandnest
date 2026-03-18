import React, { useMemo } from 'react'
import { useGalleryImages } from '../hooks/useGalleryImages'

const About = ({ showFullStory = true }) => {
  const { images } = useGalleryImages()

  const aboutImages = useMemo(() => {
    if (images && images.length > 0) {
      const primary = images[0]
      const secondary = images[1] || images[0]

      return [
        {
          src: primary.url,
          alt: primary.name || 'Guest enjoying Acre & Nest'
        },
        {
          src: secondary.url,
          alt: secondary.name || 'Nature at Acre & Nest'
        }
      ]
    }

    return [
      {
        src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop',
        alt: 'Walden Living guest'
      },
      {
        src: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?q=80&w=1200&auto=format&fit=crop',
        alt: 'Forest trail'
      }
    ]
  }, [images])

  const spaceImages = useMemo(() => {
    if (images && images.length > 0) {
      const latestTwo = images.length >= 2 ? images.slice(-2) : images
      const normalized = latestTwo.map((img, idx) => ({
        src: img.url,
        alt: img.name || (idx === 0 ? 'Sunlit lounge' : 'Garden pathway')
      }))

      if (normalized.length === 2) {
        return normalized
      }

      return normalized.concat(
        Array.from({ length: 2 - normalized.length }).map((_, extraIdx) => ({
          src: images[extraIdx]?.url,
          alt: images[extraIdx]?.name || 'Acre & Nest space'
        }))
      )
    }

    return [
      {
        src: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200&auto=format&fit=crop',
        alt: 'Sunlit lounge'
      },
      {
        src: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1600&auto=format&fit=crop',
        alt: 'Garden pathway'
      }
    ]
  }, [images])

  return (
    <section className="bg-[#7a8b63] pt-10 lg:pt-44 pb-16 lg:pb-20">
      <div className="container mx-auto px-6 sm:px-10 lg:px-16 max-w-6xl">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-cream-50 font-serif text-4xl sm:text-5xl font-light tracking-wide">About Acre & Nest</h1>
          <div>
            <p className="text-cream-200 text-sm tracking-[0.35em] uppercase mb-2">Rooted in Love, Built with Heart</p>
            <p className="text-cream-50 text-base leading-relaxed max-w-3xl mx-auto">
              Discover the story of a farm retreat shaped by family, patience, and warm hospitality—crafted to welcome every guest like kin.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start mb-12">
          <div className="text-cream-100 space-y-6">
            <div className="space-y-2">
              <p className="text-cream-200 text-xs tracking-[0.35em] uppercase">Our Story</p>
              <h2 className="text-cream-50 font-serif text-3xl lg:text-4xl font-light leading-snug">
                Acre & Nest
              </h2>
              <p className="text-cream-200 italic text-base">More than a farmhouse. A dream shaped by family, resilience, and love.</p>
            </div>
            <div className="space-y-4 text-sm lg:text-base leading-relaxed">
              <p>Acre & Nest is not just a farmhouse. It is the quiet outcome of a dream carried for years, without certainty of when — or if — it would ever take form.</p>
              <p>My name is Shehzad, and this journey begins with my mother, Neena Bhinder. A single parent, she built our life through unwavering hard work, patience, and strength. Watching her create stability and possibility from the ground up shaped the values that guide me today. Her belief became the foundation on which Acre & Nest now stands.</p>
              {showFullStory && (
                <>
                  <p>What was once open land slowly transformed into a space with intention, warmth, and purpose. The journey came with its share of uncertainty, long days, and challenges — but it was never walked alone. Acre & Nest would not exist without the constant guidance and support of my Nanu, Col. Avatar Singh Cheema, and my Mamu, Col. JPS Cheema. Their discipline, perspective, and encouragement anchored this vision at every stage.</p>
                  <p>Alongside this personal journey, I spent over a decade working in the hospitality industry, learning from some of the finest hotels around the world. Those years taught me that true hospitality is not defined by extravagance, but by comfort, thoughtfulness, and genuine care. These principles quietly shape how we welcome guests at Acre & Nest.</p>
                </>
              )}
              <p>We never imagined that this space would one day host families, celebrations, conversations, and moments of stillness. Yet today, Acre & Nest stands as proof that when something is built with patience, intention, and family support, it becomes more than just a place.</p>
              <p>Our purpose is simple: we want every guest to leave with something meaningful. Whether it is a sense of calm, a renewed appreciation for nature and simplicity, or inspiration drawn from shared moments, we hope Acre & Nest leaves a gentle imprint — just as our guests continue to shape this space.</p>
              <p>Acre & Nest is our way of sharing what we believe in: family, grounded living, nature, and hospitality that comes from the heart.</p>
            </div>
          </div>

          <div className="w-full max-w-[370px] sm:max-w-[410px] lg:max-w-[450px] mx-auto space-y-6">
            <div className="h-[360px] sm:h-[420px] lg:h-[460px] overflow-hidden">
              <img
                src={aboutImages[0].src}
                alt={aboutImages[0].alt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="h-[260px] sm:h-[300px] lg:h-[320px] overflow-hidden">
              <img
                src={aboutImages[1].src}
                alt={aboutImages[1].alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6 text-cream-50 text-sm lg:text-base leading-relaxed">
          <div className="space-y-4">
            <h3 className="text-cream-50 font-serif text-2xl lg:text-3xl font-light">What We Stand For</h3>
            <p>
              Acre & Nest is built on values that come from deep cultural roots and lived experience. Inspired by Guru Nanak Dev Ji's teachings, we believe in equality, humility, and the dignity of honest work. These principles guide how we host, collaborate, and grow — not just with our guests, but with everyone connected to this space.
            </p>
            <p>
              Hospitality, for us, means creating an environment of mutual respect and care. From our field workers to our event partners, from visiting families to creative professionals, every individual is valued. We believe that when people feel seen, respected, and comfortable, meaningful experiences naturally follow. This belief is at the heart of how we operate, every single day.
            </p>
          </div>

          <div className="space-y-6 pt-10">
            <div>
              <p className="text-cream-200 text-xs tracking-[0.35em] uppercase mb-2">Inside Acre & Nest</p>
              <h3 className="text-cream-50 font-serif text-3xl lg:text-4xl font-light">Spaces with Soul</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {spaceImages.map((image, idx) => (
                <div key={idx} className="h-[320px] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
