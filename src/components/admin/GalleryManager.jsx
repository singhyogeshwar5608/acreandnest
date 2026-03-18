import React, { useEffect, useState } from 'react'
import imageCompression from 'browser-image-compression'
import { galleryService } from '../../services/firebaseService'

const GalleryManager = () => {
  const [images, setImages] = useState([])
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadImages()
  }, [])

  const loadImages = async () => {
    setLoading(true)
    const result = await galleryService.getImages()
    if (result.success) {
      setImages(result.data)
    }
    setLoading(false)
  }

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files)
    if (files.length === 0) return

    setUploading(true)
    setUploadProgress(0)

    const totalFiles = files.length
    let uploadedCount = 0

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      
      try {
        // Compression options
        const options = {
          maxSizeMB: 2, // Max size 2MB
          maxWidthOrHeight: 1920,
          useWebWorker: true,
          fileType: 'image/webp' // Convert to WebP
        }

        // Compress image
        const compressedFile = await imageCompression(file, options)
        
        // Upload to Firebase
        await galleryService.uploadImage(file, compressedFile)
        
        uploadedCount++
        setUploadProgress(Math.round((uploadedCount / totalFiles) * 100))
      } catch (error) {
        console.error('Error uploading image:', error)
        alert('Error uploading image: ' + file.name)
      }
    }

    // Reload images after all uploads complete
    await loadImages()
    setUploading(false)
    setUploadProgress(0)
    e.target.value = ''
  }

  const deleteImage = async (imageId, publicId) => {
    if (window.confirm('Are you sure you want to delete this image?')) {
      const result = await galleryService.deleteImage(imageId, publicId)
      if (result.success) {
        loadImages()
      } else {
        alert('Error deleting image: ' + result.error)
      }
    }
  }

  const deleteAll = async () => {
    if (window.confirm('Are you sure you want to delete ALL images? This cannot be undone!')) {
      const result = await galleryService.deleteAllImages()
      if (result.success) {
        loadImages()
      } else {
        alert('Error deleting images: ' + result.error)
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif text-[#2a3021]">Gallery Manager</h2>
        <div className="flex space-x-3">
          {images.length > 0 && (
            <button
              onClick={deleteAll}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors text-sm"
            >
              Delete All
            </button>
          )}
        </div>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-serif text-[#2a3021] mb-4">Upload Images</h3>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            disabled={uploading}
            className="hidden"
            id="imageUpload"
          />
          <label
            htmlFor="imageUpload"
            className={`cursor-pointer ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <svg className="w-12 h-12 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="text-gray-600 mb-2">
              {uploading ? 'Uploading and compressing...' : 'Click to upload images'}
            </p>
            <p className="text-sm text-gray-500">
              Supports multiple images • Auto-converts to WebP • Max 2MB per image
            </p>
          </label>
        </div>

        {uploading && (
          <div className="mt-4">
            <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-[#5a624e] h-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 text-center mt-2">{uploadProgress}% complete</p>
          </div>
        )}
      </div>

      {/* Gallery Grid */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-serif text-[#2a3021] mb-4">
          Gallery Images ({images.length})
        </h3>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading gallery...</p>
          </div>
        ) : images.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image) => (
              <div key={image.id} className="relative group">
                <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={image.url}
                    alt={image.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                  <button
                    onClick={() => deleteImage(image.id, image.publicId)}
                    className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors text-sm"
                  >
                    Delete
                  </button>
                </div>
                <div className="mt-2">
                  <p className="text-xs text-gray-600 truncate">{image.name}</p>
                  <p className="text-xs text-gray-400">{image.size}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-500">No images uploaded yet</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default GalleryManager
