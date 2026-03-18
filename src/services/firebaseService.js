import { db } from '../firebase/config'
import { 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  updateDoc,
  query,
  orderBy,
  serverTimestamp 
} from 'firebase/firestore'
import { cloudinaryService } from './cloudinaryService'

// Inquiries Service
export const inquiriesService = {
  // Add new inquiry
  async addInquiry(inquiryData) {
    try {
      const docRef = await addDoc(collection(db, 'inquiries'), {
        ...inquiryData,
        read: false,
        createdAt: serverTimestamp()
      })
      return { success: true, id: docRef.id }
    } catch (error) {
      console.error('Error adding inquiry:', error)
      return { success: false, error: error.message }
    }
  },

  // Get all inquiries
  async getInquiries() {
    try {
      const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'))
      const querySnapshot = await getDocs(q)
      const inquiries = []
      querySnapshot.forEach((doc) => {
        inquiries.push({ id: doc.id, ...doc.data() })
      })
      return { success: true, data: inquiries }
    } catch (error) {
      console.error('Error getting inquiries:', error)
      return { success: false, error: error.message }
    }
  },

  // Mark inquiry as read
  async markAsRead(inquiryId) {
    try {
      const inquiryRef = doc(db, 'inquiries', inquiryId)
      await updateDoc(inquiryRef, { read: true })
      return { success: true }
    } catch (error) {
      console.error('Error marking inquiry as read:', error)
      return { success: false, error: error.message }
    }
  },

  // Delete inquiry
  async deleteInquiry(inquiryId) {
    try {
      await deleteDoc(doc(db, 'inquiries', inquiryId))
      return { success: true }
    } catch (error) {
      console.error('Error deleting inquiry:', error)
      return { success: false, error: error.message }
    }
  }
}

// Services Management
export const servicesService = {
  async addService(serviceData) {
    try {
      const docRef = await addDoc(collection(db, 'services'), {
        ...serviceData,
        createdAt: serverTimestamp()
      })
      return { success: true, id: docRef.id }
    } catch (error) {
      console.error('Error adding service:', error)
      return { success: false, error: error.message }
    }
  },

  async getServices() {
    try {
      const q = query(collection(db, 'services'), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)
      const services = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      return { success: true, data: services }
    } catch (error) {
      console.error('Error fetching services:', error)
      return { success: false, error: error.message }
    }
  },

  async updateService(serviceId, data) {
    try {
      await updateDoc(doc(db, 'services', serviceId), data)
      return { success: true }
    } catch (error) {
      console.error('Error updating service:', error)
      return { success: false, error: error.message }
    }
  },

  async deleteService(serviceId) {
    try {
      await deleteDoc(doc(db, 'services', serviceId))
      return { success: true }
    } catch (error) {
      console.error('Error deleting service:', error)
      return { success: false, error: error.message }
    }
  }
}

// Gallery Service
export const galleryService = {
  // Upload image to Cloudinary and save metadata to Firestore
  async uploadImage(file, compressedBlob) {
    try {
      // Upload compressed image to Cloudinary
      const uploadResult = await cloudinaryService.uploadImage(compressedBlob)
      
      if (!uploadResult.success) {
        throw new Error(uploadResult.error)
      }
      
      // Save metadata to Firestore
      const docRef = await addDoc(collection(db, 'gallery'), {
        name: file.name.replace(/\.[^/.]+$/, '.webp'),
        url: uploadResult.url,
        publicId: uploadResult.publicId,
        size: uploadResult.size,
        format: uploadResult.format,
        uploadedAt: serverTimestamp()
      })
      
      return { success: true, id: docRef.id, url: uploadResult.url }
    } catch (error) {
      console.error('Error uploading image:', error)
      return { success: false, error: error.message }
    }
  },

  // Get all gallery images
  async getImages() {
    try {
      const q = query(collection(db, 'gallery'), orderBy('uploadedAt', 'desc'))
      const querySnapshot = await getDocs(q)
      const images = []
      querySnapshot.forEach((doc) => {
        images.push({ id: doc.id, ...doc.data() })
      })
      return { success: true, data: images }
    } catch (error) {
      console.error('Error getting images:', error)
      return { success: false, error: error.message }
    }
  },

  // Delete image from Cloudinary and Firestore
  async deleteImage(imageId, publicId) {
    try {
      // Delete from Cloudinary (note: requires backend for security)
      await cloudinaryService.deleteImage(publicId)
      
      // Delete from Firestore
      await deleteDoc(doc(db, 'gallery', imageId))
      
      return { success: true }
    } catch (error) {
      console.error('Error deleting image:', error)
      return { success: false, error: error.message }
    }
  },

  // Delete all images
  async deleteAllImages() {
    try {
      const result = await this.getImages()
      if (!result.success) return result
      
      const deletePromises = result.data.map(image => 
        this.deleteImage(image.id, image.publicId)
      )
      
      await Promise.all(deletePromises)
      return { success: true }
    } catch (error) {
      console.error('Error deleting all images:', error)
      return { success: false, error: error.message }
    }
  }
}
