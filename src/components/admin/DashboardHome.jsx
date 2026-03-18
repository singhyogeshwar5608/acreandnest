import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { inquiriesService, galleryService } from '../../services/firebaseService'

const DashboardHome = () => {
  const [stats, setStats] = useState({
    inquiries: 0,
    gallery: 0,
    recentInquiries: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    setLoading(true)
    const inquiriesResult = await inquiriesService.getInquiries()
    const galleryResult = await galleryService.getImages()
    
    if (inquiriesResult.success && galleryResult.success) {
      setStats({
        inquiries: inquiriesResult.data.length,
        gallery: galleryResult.data.length,
        recentInquiries: inquiriesResult.data.slice(0, 5)
      })
    }
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-serif text-[#2a3021]">Dashboard Overview</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 uppercase tracking-wide">Total Inquiries</p>
              <p className="text-3xl font-bold text-[#5a624e] mt-2">{stats.inquiries}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <Link to="/admin/inquiries" className="text-sm text-blue-600 hover:underline mt-4 inline-block">
            View all →
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 uppercase tracking-wide">Gallery Images</p>
              <p className="text-3xl font-bold text-[#5a624e] mt-2">{stats.gallery}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <Link to="/admin/gallery" className="text-sm text-green-600 hover:underline mt-4 inline-block">
            Manage gallery →
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 uppercase tracking-wide">Quick Actions</p>
              <p className="text-sm text-gray-500 mt-2">Manage your site</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Inquiries */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-serif text-[#2a3021] mb-4">Recent Inquiries</h3>
        {loading ? (
          <p className="text-gray-500 text-center py-8">Loading...</p>
        ) : stats.recentInquiries.length > 0 ? (
          <div className="space-y-3">
            {stats.recentInquiries.map((inquiry) => (
              <div key={inquiry.id} className="border-l-4 border-[#5a624e] pl-4 py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-900">{inquiry.name}</p>
                    <p className="text-sm text-gray-600">{inquiry.email}</p>
                    <p className="text-sm text-gray-500 mt-1">{inquiry.visitType}</p>
                  </div>
                  <span className="text-xs text-gray-400">
                    {inquiry.createdAt ? new Date(inquiry.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No inquiries yet</p>
        )}
      </div>
    </div>
  )
}

export default DashboardHome
