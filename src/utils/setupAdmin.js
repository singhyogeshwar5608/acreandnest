// Run this once to create initial admin user in Firestore
// You can run this from browser console or create a temporary setup page

import { authService } from '../services/authService'

export const setupInitialAdmin = async () => {
  const adminEmail = 'admin@acreandnest.com'
  const adminPassword = 'admin123'
  const adminName = 'Admin User'

  try {
    const result = await authService.createAdminUser(adminEmail, adminPassword, adminName)
    
    if (result.success) {
      console.log('✅ Admin user created successfully!')
      console.log('Email:', adminEmail)
      console.log('Password:', adminPassword)
      console.log('You can now login with these credentials')
      return result
    } else {
      console.error('❌ Error creating admin user:', result.error)
      return result
    }
  } catch (error) {
    console.error('❌ Error:', error)
    return { success: false, error: error.message }
  }
}

// Uncomment below to run automatically (then comment it back after first run)
// setupInitialAdmin()

export default setupInitialAdmin
