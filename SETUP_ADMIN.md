# Admin Setup Instructions

## Creating Your First Admin User

Since we've switched to email-based authentication with Firestore, you need to create an admin user in the database.

### Option 1: Using Browser Console (Recommended)

1. Start your dev server: `npm run dev`
2. Open the website in your browser
3. Open browser console (F12)
4. Copy and paste this code:

```javascript
// Import the setup function
import('http://localhost:5173/src/utils/setupAdmin.js').then(module => {
  module.setupInitialAdmin()
})
```

5. Press Enter - you should see "✅ Admin user created successfully!"

### Option 2: Manual Firestore Entry

Go to your Firebase Console → Firestore Database → Create a new collection called `users` with this document:

```
Collection: users
Document ID: (auto-generated)

Fields:
- email: "admin@acreandnest.com"
- password: "admin123"
- role: "admin"
- name: "Admin User"
- createdAt: (current timestamp)
```

### Login Credentials

After setup, you can login with:
- **Email**: admin@acreandnest.com
- **Password**: admin123

**IMPORTANT**: Change these credentials after first login in production!

### Security Note

⚠️ In production, passwords should be hashed using bcrypt or similar. This is a basic implementation for development purposes.
