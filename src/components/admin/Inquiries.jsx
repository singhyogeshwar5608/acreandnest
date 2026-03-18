import React, { useEffect, useState } from 'react'
import { inquiriesService } from '../../services/firebaseService'

const Inquiries = () => {
  const [inquiries, setInquiries] = useState([])
  const [selectedInquiry, setSelectedInquiry] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadInquiries()
  }, [])

  const loadInquiries = async () => {
    setLoading(true)
    const result = await inquiriesService.getInquiries()
    if (result.success) {
      setInquiries(result.data)
    }
    setLoading(false)
  }

  const deleteInquiry = async (inquiryId) => {
    if (window.confirm('Are you sure you want to delete this inquiry?')) {
      const result = await inquiriesService.deleteInquiry(inquiryId)
      if (result.success) {
        loadInquiries()
      }
    }
  }

  const markAsRead = async (inquiryId) => {
    const result = await inquiriesService.markAsRead(inquiryId)
    if (result.success) {
      loadInquiries()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif text-[#2a3021]">Inquiries</h2>
        <span className="text-sm text-gray-600">Total: {inquiries.length}</span>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Loading inquiries...</p>
        </div>
      ) : inquiries.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {inquiries.map((inquiry) => (
            <div
              key={inquiry.id}
              className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${
                inquiry.read ? 'border-gray-300' : 'border-[#5a624e]'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{inquiry.name}</h3>
                    {!inquiry.read && (
                      <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                        New
                      </span>
                    )}
                  </div>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p className="flex items-center">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {inquiry.email}
                    </p>
                    {inquiry.phone && (
                      <p className="flex items-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        {inquiry.phone}
                      </p>
                    )}
                    <p className="flex items-center">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {inquiry.visitType}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      Received: {inquiry.createdAt ? new Date(inquiry.createdAt.seconds * 1000).toLocaleString() : 'N/A'}
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  {!inquiry.read && (
                    <button
                      onClick={() => markAsRead(inquiry.id)}
                      className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
                    >
                      Mark Read
                    </button>
                  )}
                  <button
                    onClick={() => setSelectedInquiry(selectedInquiry === inquiry.id ? null : inquiry.id)}
                    className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300 transition-colors"
                  >
                    {selectedInquiry === inquiry.id ? 'Hide' : 'View'}
                  </button>
                  <button
                    onClick={() => deleteInquiry(inquiry.id)}
                    className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {selectedInquiry === inquiry.id && inquiry.message && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm font-medium text-gray-700 mb-2">Message:</p>
                  <p className="text-sm text-gray-600 bg-gray-50 p-4 rounded">{inquiry.message}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <p className="text-gray-500">No inquiries yet</p>
        </div>
      )}
    </div>
  )
}

export default Inquiries
