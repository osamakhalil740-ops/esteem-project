# 🚀 Esteem Media - Complete Setup Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Firebase Setup](#firebase-setup)
3. [Environment Configuration](#environment-configuration)
4. [Admin Setup](#admin-setup)
5. [Running Locally](#running-locally)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)

---

## ✅ Prerequisites

Before you begin, make sure you have:
- **Node.js** (v16 or higher) installed
- A **Google/Gmail account** for Firebase
- Basic terminal/command line knowledge

---

## 🔥 Firebase Setup

### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: `esteem-media` (or any name you prefer)
4. **Disable Google Analytics** (optional, not needed for this project)
5. Click **"Create project"**
6. Wait for the project to be created, then click **"Continue"**

### Step 2: Register Your Web App

1. In the Firebase Console, click the **Web icon** `</>` to add a web app
2. Enter app nickname: `Esteem Media Website`
3. **Do NOT check** "Also set up Firebase Hosting"
4. Click **"Register app"**
5. You'll see your Firebase configuration - **KEEP THIS PAGE OPEN** (you'll need these values next)

### Step 3: Set Up Firestore Database

1. In the left sidebar, click **"Build"** → **"Firestore Database"**
2. Click **"Create database"**
3. Select location (choose closest to your users, e.g., `europe-west1` or `us-central1`)
4. Start in **"Test mode"** (we'll secure it later)
5. Click **"Enable"**

### Step 4: Set Up Authentication

1. In the left sidebar, click **"Build"** → **"Authentication"**
2. Click **"Get started"**
3. Click on **"Email/Password"** in the Sign-in method tab
4. Toggle **"Enable"** on the first option (Email/Password)
5. Click **"Save"**

---

## ⚙️ Environment Configuration

### Step 1: Copy Firebase Configuration

From the Firebase Console (Step 2 above), you should see code like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123",
  measurementId: "G-XXXXXXXXXX"
};
```

### Step 2: Update .env.local File

1. Open the `.env.local` file in your project root
2. Replace the placeholder values with your Firebase config:

```bash
# Firebase Configuration
VITE_FIREBASE_API_KEY=YOUR_API_KEY_HERE
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

**⚠️ Important:** 
- Keep the `VITE_` prefix for all Firebase variables
- Do NOT commit `.env.local` to Git (it's already in `.gitignore`)
- Remove all quotes around the values

---

## 👤 Admin Setup

### Step 1: Create Your First Admin User

1. Go to Firebase Console → **Authentication** → **Users** tab
2. Click **"Add user"**
3. Enter your email address (e.g., `admin@yourdomain.com`)
4. Enter a strong password (minimum 6 characters)
5. Click **"Add user"**

### Step 2: Add Admin to Firestore

1. Go to Firebase Console → **Firestore Database**
2. Click **"Start collection"**
3. Collection ID: `admins`
4. Click **"Next"**
5. Add the first document:
   - **Document ID**: Click "Auto-ID"
   - **Field 1**: 
     - Field: `email`
     - Type: `string`
     - Value: `your-admin-email@example.com` (must match the email from Step 1)
   - **Field 2**:
     - Field: `role`
     - Type: `string`
     - Value: `admin`
   - **Field 3**:
     - Field: `createdAt`
     - Type: `timestamp`
     - Click "Set to current time"
6. Click **"Save"**

### Step 3: Test Admin Access

1. Run the project (see "Running Locally" below)
2. Navigate to `/login` (or click "Admin Login" in the footer)
3. Sign in with the email and password you created in Step 1
4. You should now have access to the admin dashboard at `/admin`

---

## 💻 Running Locally

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

The app will be available at: **http://localhost:3000**

### Step 3: Test the Application

1. **Public Pages**: Navigate to Home, About, Services, Contact
2. **Language Toggle**: Click the language switcher to test Arabic/English
3. **Contact Form**: Submit a test message from the Contact page
4. **Admin Login**: Go to `/login` and sign in with your admin credentials
5. **Admin Dashboard**: View messages, update status, test search and filters

---

## 🚀 Deployment

### Option 1: Firebase Hosting (Recommended)

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase Hosting:
   ```bash
   firebase init hosting
   ```
   - Select your Firebase project
   - Public directory: `dist`
   - Single-page app: `Yes`
   - Set up automatic builds: `No`

4. Build the project:
   ```bash
   npm run build
   ```

5. Deploy:
   ```bash
   firebase deploy
   ```

6. **Set environment variables** in Firebase Hosting:
   - Go to Firebase Console → Hosting
   - Add your environment variables (same as `.env.local`)

### Option 2: Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. **Add environment variables** in Vercel Dashboard:
   - Go to your project → Settings → Environment Variables
   - Add all variables from `.env.local`

### Option 3: Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag and drop the `dist` folder to Netlify

3. **Add environment variables** in Netlify:
   - Go to Site settings → Build & deploy → Environment
   - Add all variables from `.env.local`

---

## 🔧 Troubleshooting

### Issue: "Firebase is not configured" error

**Solution**: 
- Check that all environment variables in `.env.local` are correct
- Make sure you're using the `VITE_` prefix
- Restart the dev server after changing `.env.local`

### Issue: "Access Denied" after logging in

**Solution**:
- Verify your email is added to the `admins` collection in Firestore
- Make sure the email matches exactly (case-sensitive)
- Check that the `role` field is set to `admin`

### Issue: Contact form not working

**Solution**:
- Check Firebase Console → Firestore → Rules
- Make sure write permission is enabled:
  ```
  match /messages/{document=**} {
    allow read, write: if true; // Temporary - secure this later
  }
  ```

### Issue: "Too many requests" error

**Solution**:
- Firebase Authentication has rate limits
- Wait a few minutes before trying again
- Consider enabling email verification for production

---

## 🔒 Security Best Practices

### 1. Secure Firestore Rules

After testing, update Firestore rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Messages: Anyone can write, only admins can read
    match /messages/{message} {
      allow write: if true;
      allow read: if get(/databases/$(database)/documents/admins/$(request.auth.uid)).data.email == request.auth.token.email;
    }
    
    // Admins: Only readable by authenticated users
    match /admins/{admin} {
      allow read: if request.auth != null;
      allow write: if false; // Only modify via Firebase Console
    }
  }
}
```

### 2. Environment Variables

- **Never** commit `.env.local` to Git
- Use different Firebase projects for development and production
- Rotate API keys regularly

### 3. Admin Management

- Use strong passwords (12+ characters)
- Enable 2FA on Firebase account
- Only add trusted users to the `admins` collection
- Regularly audit admin access

---

## 📞 Support

If you encounter any issues:

1. Check the browser console for error messages
2. Review Firebase Console for configuration issues
3. Verify all environment variables are set correctly
4. Ensure your Firebase project has Firestore and Authentication enabled

---

## ✨ Features Overview

### Public Features
- ✅ Bilingual (Arabic/English) interface
- ✅ Responsive design for all devices
- ✅ Contact form with Firestore integration
- ✅ Professional service showcase
- ✅ Password reset functionality

### Admin Features
- ✅ Secure role-based access control
- ✅ Message management dashboard
- ✅ Status tracking (New, Read, Replied, Archived)
- ✅ Search and filter messages
- ✅ Pagination (10 messages per page)
- ✅ Statistics overview
- ✅ Delete messages
- ✅ Real-time updates

---

**🎉 You're all set! Enjoy your new website!**
