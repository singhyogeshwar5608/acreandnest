import React, { useEffect, useRef, useState } from 'react'

const WayToWalden = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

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
      className="bg-[#AEB6A0] py-10"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div
            className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
          >
            <h2 className="text-[#3a4030] font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-12 leading-tight">
              ...the way to Walden
            </h2>
            <div className="w-16 h-0.5 bg-[#3a4030] mb-12"></div>
          </div>

          <div
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
          >
            <div className="space-y-6 text-[#3a4030] text-sm sm:text-base leading-relaxed">
              <p>
                At Acre & Nest, we believe rest should feel intentional. Every path, corner, and curated detail is designed to slow you down and reconnect you with the land. From airy suites filled with sunlight to lawns framed by centuries-old trees, we have created a retreat where modern comfort meets Punjabi warmth.
              </p>
              <p>
                Slow luxury stays for families, <br />creatives, and small celebrations
                <br />
                Thoughtful dining with produce harvested from our own acreage
                <br />
                Dedicated hosts who tailor each visit with genuine care
              </p>

              <div className="my-8 space-y-3">
                <iframe
                  src="https://www.google.com/maps?q=Chunni+Kalan,+Fatehgarh+Sahib,+Punjab,+India&output=embed"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-sm"
                  title="Chunni Kalan location map"
                ></iframe>
                <p className="text-xs uppercase tracking-[0.3em] text-[#3a4030]/80">
                  Chunni Kalan · Fatehgarh Sahib · Punjab, India
                </p>
              </div>

              <p>
                Comfortable Accommodation <br />
                ✓ Modern English bungalow-style cottage with 2 bedrooms <br />
                ✓ Expansive views of open fields and green lawns <br />
                ✓ Fully equipped kitchen <br />
                ✓ Comfortable living and dining spaces <br />
                ✓ Veranda overlooking the farm <br />
                ✓ Clean, modern bathrooms <br />
                ✓ Pool access
                ✓ Bonfire and barbecue setup
              </p>
            </div>

            <div className="space-y-6 text-[#3a4030] text-sm sm:text-base leading-relaxed">
              <p>
                Experience Authentic Farm Living <br />
                Wake up to the sounds of nature, breathe in fresh countryside air, and enjoy the simple pleasures of farm life. Our property offers a genuine escape from city chaos. <br />

                ✓ Organic farm produce <br />
                ✓ Open green spaces <br />
                ✓ Peaceful environment <br />
                ✓ Farm activities</p>
              <p>
                Wholesome Meals Included <br />
                A wholesome breakfast is included with every stay. The menu is shared after booking and again prior to arrival, with flexibility based on availability and preferences. <br />

                What to Expect <br />
                • Fresh organic ingredients <br />
                • Traditional Punjabi flavors <br />
                • Customizable menu options <br />
                • Dietary preferences accommodated
              </p>
              <p>
                Perfect For <br />
                •Weekend getaways from Chandigarh and Mohali <br />

                • Families, couples, and close friends <br />

                • NRIs visiting Punjab <br />

                • Travelers exploring Chandigarh or any part of Punjab <br />

                • Guests seeking privacy, calm, and a meaningful break from routine <br />

                • Short daytime stays for a few hours of relaxation and reset</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WayToWalden
