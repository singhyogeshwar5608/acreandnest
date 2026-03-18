// Cloudinary service for image uploads
const cloudinaryConfig = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
  apiKey: import.meta.env.VITE_CLOUDINARY_API_KEY
}

export const cloudinaryService = {
  // Upload image to Cloudinary
  async uploadImage(file) {
    try {
      // Convert blob to file if needed
      let uploadFile = file
      if (file instanceof Blob && !(file instanceof File)) {
        uploadFile = new File([file], 'image.webp', { type: 'image/webp' })
      }

      const formData = new FormData()
      formData.append('file', uploadFile)
      formData.append('upload_preset', cloudinaryConfig.uploadPreset)

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/upload`,
        {
          method: 'POST',
          body: formData
        }
      )

      const data = await response.json()

      if (!response.ok) {
        console.error('Cloudinary error response:', data)
        throw new Error(data.error?.message || 'Upload failed')
      }
      
      return {
        success: true,
        url: data.secure_url,
        publicId: data.public_id,
        format: data.format,
        width: data.width,
        height: data.height,
        size: (data.bytes / 1024 / 1024).toFixed(2) + ' MB'
      }
    } catch (error) {
      console.error('Error uploading to Cloudinary:', error)
      return { success: false, error: error.message }
    }
  },

  // Delete image from Cloudinary (requires backend API for security)
  async deleteImage(publicId) {
    // Note: Deletion requires API secret, should be done via backend
    // For now, we'll just remove from Firestore
    console.warn('Cloudinary deletion requires backend API with signature')
    return { success: true }
  }
}

export default cloudinaryService
