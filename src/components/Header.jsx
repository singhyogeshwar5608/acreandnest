import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    setIsMobileServicesOpen(false)
  }

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-sm shadow-lg"
      style={{ backgroundColor: '#5a624e' }}
    >
      <div className="container mx-auto pl-0 pr-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          <Link to="/" className="flex items-center ml-5 lg:ml-24">
            <div className="w-[64px] h-[64px] lg:w-20 lg:h-20 overflow-hidden">
              <img src={logo} alt="Walden Living logo" className="w-full h-full object-contain filter brightness-0 invert" />
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-10">
            <Link to="/" className="text-cream-50 hover:text-cream-200 transition-colors text-sm tracking-wide uppercase font-medium">
              Home
            </Link>
            <Link to="/about" className="text-cream-50 hover:text-cream-200 transition-colors text-sm tracking-wide uppercase font-medium">
              About
            </Link>
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="flex items-center text-cream-50 hover:text-cream-200 transition-colors text-sm tracking-wide uppercase font-medium">
                Our Services
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className={`absolute left-0 top-full bg-[#f4efe3] text-[#3a4030] shadow-xl rounded-sm py-4 px-6 transition-all duration-200 min-w-[220px] space-y-3 ${
                isServicesOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-2'
              }`}>
                {[
                  { label: 'Farmstay', path: '/farmstay' },
                  { label: 'Events', path: '/events' },
                  { label: 'Photoshoots', path: '/services' },
                  { label: 'Dining', path: '/dining' }
                ].map(item => (
                  <Link key={item.label} to={item.path} className="flex items-center text-sm tracking-wide hover:text-[#5a624e]">
                    <span className="inline-block w-2 h-2 bg-[#5a624e] rounded-full mr-3"></span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/gallery" className="text-cream-50 hover:text-cream-200 transition-colors text-sm tracking-wide uppercase font-medium">
              Gallery
            </Link>
            <Link to="/contact" className="text-cream-50 hover:text-cream-200 transition-colors text-sm tracking-wide uppercase font-medium">
              Contact
            </Link>
            <Link to="/contact" className="px-5 py-2 rounded-full bg-[#3c7c45] text-cream-50 text-sm font-semibold tracking-wide hover:bg-[#2f5f34] transition-colors">
              Book Now
            </Link>
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-cream-50 p-2"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-sage-900/95 backdrop-blur-md">
          <nav className="container mx-auto px-4 py-6 flex flex-col space-y-4">
            <Link to="/" className="text-cream-50 hover:text-cream-200 transition-colors text-sm tracking-wide uppercase font-medium py-2" onClick={closeMobileMenu}>
              Home
            </Link>
            <Link to="/about" className="text-cream-50 hover:text-cream-200 transition-colors text-sm tracking-wide uppercase font-medium py-2" onClick={closeMobileMenu}>
              About
            </Link>
            <button
              className="flex items-center justify-between text-cream-50 hover:text-cream-200 transition-colors text-sm tracking-wide uppercase font-medium py-2"
              onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
            >
              Our Services
              <svg
                className={`w-4 h-4 transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isMobileServicesOpen && (
              <div className="pl-4 space-y-2">
                {[
                  { label: 'Farmstay', path: '/farmstay' },
                  { label: 'Events', path: '/events' },
                  { label: 'Photoshoots', path: '/services' },
                  { label: 'Dining', path: '/dining' }
                ].map(item => (
                  <Link
                    key={item.label}
                    to={item.path}
                    className="block text-cream-100/80 text-xs tracking-wide uppercase"
                    onClick={closeMobileMenu}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
            <Link to="/gallery" className="text-cream-50 hover:text-cream-200 transition-colors text-sm tracking-wide uppercase font-medium py-2" onClick={closeMobileMenu}>
              Gallery
            </Link>
            <Link to="/contact" className="text-cream-50 hover:text-cream-200 transition-colors text-sm tracking-wide uppercase font-medium py-2" onClick={closeMobileMenu}>
              Contact
            </Link>
            <Link to="/contact" className="mt-4 inline-flex justify-center px-5 py-3 rounded-full bg-[#3c7c45] text-cream-50 text-sm font-semibold tracking-wide hover:bg-[#2f5f34] transition-colors" onClick={closeMobileMenu}>
              Book Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
