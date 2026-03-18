import React, { useEffect, useState } from 'react'
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom'

const AdminDashboard = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [inquiriesCount, setInquiriesCount] = useState(0)
  const [galleryCount, setGalleryCount] = useState(0)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    // Check authentication
    if (!localStorage.getItem('adminAuth')) {
      navigate('/')
      return
    }

    // Load counts from Firebase
    loadCounts()
  }, [navigate, location])

  const loadCounts = async () => {
    const { inquiriesService, galleryService } = await import('../../services/firebaseService')
    const inquiriesResult = await inquiriesService.getInquiries()
    const galleryResult = await galleryService.getImages()
    
    if (inquiriesResult.success) setInquiriesCount(inquiriesResult.data.length)
    if (galleryResult.success) setGalleryCount(galleryResult.data.length)
  }

  const handleLogout = () => {
    localStorage.removeItem('adminAuth')
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-[#5a624e] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              {/* Hamburger Menu Button - Mobile Only */}
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="lg:hidden p-2 rounded-md hover:bg-white/10 transition-colors"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isSidebarOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
              <h1 className="text-xl sm:text-2xl font-serif">Acre & Nest Admin</h1>
            </div>
            <button
              onClick={handleLogout}
              className="px-3 sm:px-4 py-2 bg-white/10 hover:bg-white/20 rounded-md transition-colors text-xs sm:text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="flex relative">
        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-white shadow-lg 
          transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          min-h-[calc(100vh-73px)] mt-[73px] lg:mt-0
        `}>
          <nav className="p-4 space-y-2">
            <Link
              to="/admin/dashboard"
              onClick={() => setIsSidebarOpen(false)}
              className={`block px-4 py-3 rounded-md transition-colors ${
                isActive('/admin/dashboard')
                  ? 'bg-[#5a624e] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>Dashboard</span>
              </div>
            </Link>

            <Link
              to="/admin/inquiries"
              onClick={() => setIsSidebarOpen(false)}
              className={`block px-4 py-3 rounded-md transition-colors ${
                isActive('/admin/inquiries')
                  ? 'bg-[#5a624e] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>Inquiries</span>
                </div>
                {inquiriesCount > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {inquiriesCount}
                  </span>
                )}
              </div>
            </Link>

            <Link
              to="/admin/gallery"
              onClick={() => setIsSidebarOpen(false)}
              className={`block px-4 py-3 rounded-md transition-colors ${
                isActive('/admin/gallery')
                  ? 'bg-[#5a624e] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Gallery</span>
                </div>
                {galleryCount > 0 && (
                  <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                    {galleryCount}
                  </span>
                )}
              </div>
            </Link>

            <Link
              to="/admin/services"
              onClick={() => setIsSidebarOpen(false)}
              className={`block px-4 py-3 rounded-md transition-colors ${
                isActive('/admin/services')
                  ? 'bg-[#5a624e] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h2l1-1h4l1 1h2a2 2 0 012 2v14a2 2 0 01-2 2z" />
                </svg>
                <span>Services</span>
              </div>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full lg:w-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard
