# Firebase Firestore Security Rules

Copy and paste these rules into your Firebase Console → Firestore Database → Rules

## For Development (Open Access)

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    
    // Inquiries Collection - Anyone can create, only authenticated users can read/update/delete
    match /inquiries/{inquiryId} {
      allow create: if true;  // Allow anyone to submit inquiries
      allow read, update, delete: if true;  // For development - open access
    }
    
    // Gallery Collection - Anyone can read, only authenticated users can write
    match /gallery/{imageId} {
      allow read: if true;  // Anyone can view gallery
      allow create, update, delete: if true;  // For development - open access
    }
    
    // Users Collection - Only authenticated admins can access
    match /users/{userId} {
      allow read: if true;  // Allow reading for authentication
      allow write: if false;  // Prevent unauthorized user creation
    }
  }
}
```

## For Production (Secure Access)

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper function to check if user is authenticated
    function isAuthenticated() {
      return request.auth != null;
    }
    
    // Helper function to check if user is admin
    function isAdmin() {
      return isAuthenticated() && 
             get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Inquiries Collection
    match /inquiries/{inquiryId} {
      allow create: if true;  // Anyone can submit inquiries
      allow read, update, delete: if isAdmin();  // Only admins can manage
    }
    
    // Gallery Collection
    match /gallery/{imageId} {
      allow read: if true;  // Anyone can view gallery
      allow create, update, delete: if isAdmin();  // Only admins can manage
    }
    
    // Users Collection
    match /users/{userId} {
      allow read: if isAuthenticated();  // Authenticated users can read
      allow write: if isAdmin();  // Only admins can create/update users
    }
  }
}
```

## How to Apply These Rules

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **acre-and-nest**
3. Click on **Firestore Database** in the left sidebar
4. Click on the **Rules** tab at the top
5. Replace the existing rules with the rules above
6. Click **Publish**

## Which Rules to Use?

- **Development**: Use the first set of rules (open access) for easier testing
- **Production**: Use the second set of rules (secure access) before going live

## Important Notes

⚠️ **Current Setup**: Since we're using email/password authentication stored in Firestore (not Firebase Auth), the production rules won't work perfectly. You have two options:

### Option 1: Keep Development Rules (Easier)
Use the development rules and rely on your admin login check in the frontend.

### Option 2: Migrate to Firebase Authentication (Recommended for Production)
For better security, migrate to Firebase Authentication instead of storing passwords in Firestore.

## Quick Fix for Current Error

Use these minimal rules to get started immediately:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

⚠️ **Warning**: This allows anyone to read/write to your database. Only use for development!
