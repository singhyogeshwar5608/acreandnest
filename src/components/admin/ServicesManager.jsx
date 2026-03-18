import React, { useEffect, useState } from 'react'
import imageCompression from 'browser-image-compression'
import { servicesService } from '../../services/firebaseService'
import { cloudinaryService } from '../../services/cloudinaryService'

const initialForm = {
  title: '',
  description: ''
}

const ServicesManager = () => {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState(initialForm)
  const [imageInfo, setImageInfo] = useState({ url: '', publicId: '' })
  const [saving, setSaving] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    loadServices()
  }, [])

  const loadServices = async () => {
    setLoading(true)
    const result = await servicesService.getServices()
    if (result.success) setServices(result.data)
    setLoading(false)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingImage(true)
    try {
      const options = {
        maxSizeMB: 2,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
        fileType: 'image/webp'
      }

      const compressed = await imageCompression(file, options)
      const uploadResult = await cloudinaryService.uploadImage(compressed)
      if (!uploadResult.success) throw new Error(uploadResult.error)

      setImageInfo({ url: uploadResult.url, publicId: uploadResult.publicId })
    } catch (error) {
      console.error('Service image upload failed:', error)
      alert('Image upload failed. Please try again.')
    } finally {
      setUploadingImage(false)
    }
  }

  const resetForm = () => {
    setFormData(initialForm)
    setImageInfo({ url: '', publicId: '' })
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.title.trim()) {
      alert('Title is required')
      return
    }

    if (!imageInfo.url) {
      alert('Please upload an image for this service')
      return
    }

    const payload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      imageUrl: imageInfo.url,
      imagePublicId: imageInfo.publicId
    }

    setSaving(true)
    const result = editingId
      ? await servicesService.updateService(editingId, payload)
      : await servicesService.addService(payload)

    if (result.success) {
      await loadServices()
      resetForm()
    } else {
      alert(result.error || 'Unable to save service. Please try again.')
    }
    setSaving(false)
  }

  const handleEdit = (service) => {
    setEditingId(service.id)
    setFormData({
      title: service.title || '',
      description: service.description || ''
    })
    setImageInfo({ url: service.imageUrl || '', publicId: service.imagePublicId || '' })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (service) => {
    if (!window.confirm(`Delete service "${service.title}"?`)) return
    const result = await servicesService.deleteService(service.id)
    if (result.success) {
      await loadServices()
    } else {
      alert(result.error || 'Failed to delete service')
    }
  }

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-serif text-[#2a3021]">
              {editingId ? 'Edit Service' : 'Add New Service'}
            </h2>
            <p className="text-sm text-gray-500">Create offerings for Farmstay, Dining, Events, and more.</p>
          </div>
          {editingId && (
            <button
              onClick={resetForm}
              className="text-sm px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Ex: Slow Mornings Retreat"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="Share the complete story of this service..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Feature Image *</label>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label
                className={`inline-flex items-center justify-center px-4 py-2 border border-dashed border-gray-400 rounded-md cursor-pointer ${uploadingImage ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploadingImage} />
                {uploadingImage ? 'Uploading...' : 'Upload Image'}
              </label>
              {imageInfo.url && (
                <div className="flex items-center gap-3">
                  <img src={imageInfo.url} alt="preview" className="w-20 h-20 object-cover rounded-md" />
                  <button type="button" onClick={() => setImageInfo({ url: '', publicId: '' })} className="text-xs text-red-500">
                    Remove
                  </button>
                </div>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">Images are auto-optimized to WebP. Max 2MB.</p>
          </div>

          <button
            type="submit"
            disabled={saving || uploadingImage}
            className="px-6 py-3 bg-[#5a624e] text-white rounded-md hover:bg-[#4a5240] transition-colors disabled:opacity-60"
          >
            {saving ? 'Saving...' : editingId ? 'Update Service' : 'Add Service'}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-serif text-[#2a3021]">Existing Services ({services.length})</h3>
          <button onClick={loadServices} className="text-sm text-[#5a624e] underline">
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="text-gray-500">Loading services...</p>
        ) : services.length === 0 ? (
          <p className="text-gray-500">No services published yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((service) => (
              <div key={service.id} className="border border-gray-200 rounded-lg overflow-hidden">
                {service.imageUrl && (
                  <img src={service.imageUrl} alt={service.title} className="w-full h-48 object-cover" />
                )}
                <div className="p-4 space-y-2">
                  <h4 className="text-lg font-serif text-[#2a3021]">{service.title}</h4>
                  {service.description && (
                    <p className="text-sm text-gray-600 line-clamp-3">{service.description}</p>
                  )}
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => handleEdit(service)}
                      className="px-4 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(service)}
                      className="px-4 py-2 text-sm bg-red-500 text-white rounded-md hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ServicesManager
