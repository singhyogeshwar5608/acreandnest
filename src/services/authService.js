import { db } from '../firebase/config'
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore'

export const authService = {
  async authenticateAdmin(email, password) {
    try {
      const usersRef = collection(db, 'users')
      const q = query(
        usersRef,
        where('email', '==', email),
        where('password', '==', password),
        where('role', '==', 'admin')
      )

      const snapshot = await getDocs(q)

      if (snapshot.empty) {
        return { success: false, error: 'Invalid email or password' }
      }

      const userDoc = snapshot.docs[0]
      const userData = userDoc.data()

      return {
        success: true,
        user: {
          id: userDoc.id,
          email: userData.email,
          role: userData.role,
          name: userData.name
        }
      }
    } catch (error) {
      console.error('Error authenticating admin:', error)
      return { success: false, error: error.message }
    }
  },

  async createAdminUser({ email, password, name }) {
    try {
      const docRef = await addDoc(collection(db, 'users'), {
        email,
        password,
        name,
        role: 'admin',
        createdAt: new Date().toISOString()
      })

      return { success: true, id: docRef.id }
    } catch (error) {
      console.error('Error creating admin user:', error)
      return { success: false, error: error.message }
    }
  }
}

export default authService
