import React, { useEffect, useRef, useState } from 'react'
import { inquiriesService } from '../services/firebaseService'

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    visitType: 'Farmstay',
    message: ''
  })
  const [submitStatus, setSubmitStatus] = useState('')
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const result = await inquiriesService.addInquiry(formData)
    
    if (result.success) {
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        visitType: 'Farmstay',
        message: ''
      })
      setTimeout(() => setSubmitStatus(''), 3000)
    } else {
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus(''), 3000)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section 
      ref={sectionRef}
      className="bg-[#5a624e] pt-[200px] lg:pt-[220px] pb-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className={`max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="bg-[#aeb6a0] border border-[#879375] shadow-xl">
            <div className="flex flex-col divide-y divide-[#c4cbb3]">
              <div className="text-center py-8 px-6 text-[#1f2115]">
                <div className="flex justify-center mb-4">
                  <svg className="w-8 h-8 text-[#5a624e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-[#4b513f] font-serif text-xl lg:text-2xl font-light mb-6 italic">
                  Address
                </h3>
                <div className="text-[#1f2115] text-sm leading-relaxed space-y-1">
                  <p>Chunni Kalan, Fatehgarh Sahib</p>
                  <p>Punjab, India</p>
                  <p className="text-[#3f4636] italic">Near Mohali & Chandigarh</p>
                </div>
              </div>

              <div className="text-center py-10 px-6 border-b md:border-b-0 md:border-r lg:border-r-0 xl:border-r border-[#c4cbb3] text-[#1f2115]">
                <div className="flex justify-center mb-4">
                  <svg className="w-8 h-8 text-[#5a624e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-[#4b513f] font-serif text-xl lg:text-2xl font-light mb-6 italic">
                  Email
                </h3>
                <div className="text-[#1f2115] text-sm leading-relaxed break-words max-w-[220px] mx-auto">
                  <a href="mailto:info@acreandnest.com" className="hover:text-[#2f3527] transition-colors font-medium break-words">
                    info@acreandnest.com
                  </a>
                </div>
              </div>

              <div className="text-center py-8 px-6 text-[#1f2115]">
                <div className="flex justify-center mb-4">
                  <svg className="w-8 h-8 text-[#5a624e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="text-[#4b513f] font-serif text-xl lg:text-2xl font-light mb-6 italic">
                  Phone & WhatsApp
                </h3>
                <div className="text-[#1f2115] text-sm leading-relaxed space-y-2">
                  <a href="tel:+919872555568" className="block hover:text-[#2f3527] transition-colors font-medium">
                    Phone: +91 98725 55568
                  </a>
                  <a href="https://wa.me/919872555568" target="_blank" rel="noopener noreferrer" className="block hover:text-[#2f3527] transition-colors font-medium">
                    WhatsApp: +91 98725 55568
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#aeb6a0] border border-[#879375] shadow-xl p-8">
            <div className="mb-6">
              <p className="text-[#5a624e] text-xs tracking-[0.35em] uppercase mb-2">Inquiry Form</p>
              <h3 className="text-[#3a4030] font-serif text-3xl font-light">Plan Your Stay</h3>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              {submitStatus === 'success' && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                  Thank you! Your inquiry has been submitted successfully.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                  Sorry, there was an error submitting your inquiry. Please try again.
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.25em] text-[#5a624e] mb-2">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-[#d4d0c3] px-4 py-3 text-sm text-[#1f2115] focus:outline-none focus:border-[#5a624e]" 
                    placeholder="Enter your name" 
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.25em] text-[#5a624e] mb-2">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-[#d4d0c3] px-4 py-3 text-sm text-[#1f2115] focus:outline-none focus:border-[#5a624e]" 
                    placeholder="you@email.com" 
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.25em] text-[#5a624e] mb-2">Phone</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white border border-[#d4d0c3] px-4 py-3 text-sm text-[#1f2115] focus:outline-none focus:border-[#5a624e]" 
                    placeholder="+91-" 
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.25em] text-[#5a624e] mb-2">Visit Type</label>
                  <select 
                    name="visitType"
                    value={formData.visitType}
                    onChange={handleChange}
                    className="w-full bg-white border border-[#d4d0c3] px-4 py-3 text-sm text-[#1f2115] focus:outline-none focus:border-[#5a624e]"
                  >
                    <option>Farmstay</option>
                    <option>Events</option>
                    <option>Photoshoots</option>
                    <option>Dining</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.25em] text-[#5a624e] mb-2">Message</label>
                <textarea 
                  rows="4" 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white border border-[#d4d0c3] px-4 py-3 text-sm text-[#1f2115] focus:outline-none focus:border-[#5a624e]" 
                  placeholder="Tell us about your ideal getaway"
                ></textarea>
              </div>
              <button type="submit" className="w-full bg-[#3c7c45] text-white py-3 text-sm tracking-[0.25em] uppercase hover:bg-[#2f6336] transition-colors">Send Inquiry</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
