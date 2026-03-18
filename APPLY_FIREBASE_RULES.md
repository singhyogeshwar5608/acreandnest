# URGENT: Apply Firebase Rules to Fix Permission Error

## Step-by-Step Instructions

### 1. Open Firebase Console
Go to: https://console.firebase.google.com/

### 2. Select Your Project
Click on: **acre-and-nest**

### 3. Go to Firestore Database
- Click **Firestore Database** in the left sidebar
- Click the **Rules** tab at the top

### 4. Copy and Paste These Rules

**DELETE** everything in the rules editor and **REPLACE** with:

```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### 5. Click Publish
Click the **Publish** button at the top right

### 6. Wait for Deployment
Wait 10-30 seconds for the rules to deploy

### 7. Refresh Your Website
Refresh your Acre & Nest website and try logging in again

---

## What These Rules Do

These rules allow **anyone** to read and write to your Firestore database. This is:
- ✅ Perfect for development and testing
- ⚠️ NOT secure for production (you'll need to update before going live)

## After Applying Rules

Once you've applied these rules, you should be able to:
1. Login to admin panel
2. Submit contact form inquiries
3. Upload images to gallery
4. View all admin data

## Still Getting Errors?

If you still get permission errors after applying rules:
1. Make sure you clicked **Publish** in Firebase Console
2. Wait 30 seconds for deployment
3. Clear your browser cache (Ctrl + Shift + Delete)
4. Refresh the page
5. Try logging in again

## Screenshot Guide

Your Firebase Console should look like this:
- Left sidebar: Firestore Database (selected)
- Top tabs: Rules (selected)
- Editor: Shows the rules code
- Top right: Publish button (click this!)
