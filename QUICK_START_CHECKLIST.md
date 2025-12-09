# ✅ Quick Start Checklist

Use this checklist to ensure you complete all necessary steps to get your Esteem Media website running.

---

## 📋 Firebase Setup

### Step 1: Create Firebase Project
- [ ] Go to [Firebase Console](https://console.firebase.google.com/)
- [ ] Click "Add project" or "Create a project"
- [ ] Name your project (e.g., `esteem-media`)
- [ ] Disable Google Analytics (optional)
- [ ] Click "Create project"
- [ ] Wait for project creation to complete

### Step 2: Register Web App
- [ ] Click the Web icon `</>` in Firebase Console
- [ ] Enter app nickname: `Esteem Media Website`
- [ ] Do NOT check "Also set up Firebase Hosting"
- [ ] Click "Register app"
- [ ] **IMPORTANT**: Copy your Firebase configuration (keep this page open)

### Step 3: Enable Firestore
- [ ] Go to "Build" → "Firestore Database"
- [ ] Click "Create database"
- [ ] Choose location closest to your users
- [ ] Select "Start in test mode"
- [ ] Click "Enable"
- [ ] Wait for database creation

### Step 4: Enable Authentication
- [ ] Go to "Build" → "Authentication"
- [ ] Click "Get started"
- [ ] Click "Email/Password" in Sign-in method tab
- [ ] Toggle "Enable" on
- [ ] Click "Save"

---

## ⚙️ Local Setup

### Step 5: Install Dependencies
- [ ] Open terminal in project folder
- [ ] Run: `npm install`
- [ ] Wait for installation to complete
- [ ] Verify no errors occurred

### Step 6: Configure Environment Variables
- [ ] Open `.env.local` file in project root
- [ ] Replace each `VITE_FIREBASE_*` value with your Firebase config
- [ ] Ensure NO quotes around values
- [ ] Keep the `VITE_` prefix on all Firebase variables
- [ ] Save the file

**Your `.env.local` should look like:**
```bash
VITE_FIREBASE_API_KEY=AIzaSyD...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

---

## 👤 Admin User Setup

### Step 7: Create Admin in Firebase Authentication
- [ ] Go to Firebase Console → Authentication → Users
- [ ] Click "Add user"
- [ ] Enter your email (e.g., `admin@yourdomain.com`)
- [ ] Enter a strong password (min 6 characters)
- [ ] Click "Add user"
- [ ] **Write down your email and password**

### Step 8: Add Admin to Firestore
- [ ] Go to Firebase Console → Firestore Database
- [ ] Click "Start collection"
- [ ] Collection ID: `admins`
- [ ] Click "Next"
- [ ] Click "Auto-ID" for Document ID
- [ ] Add three fields:
  
  **Field 1:**
  - Field name: `email`
  - Type: `string`
  - Value: Your admin email (must match Step 7)
  
  **Field 2:**
  - Field name: `role`
  - Type: `string`
  - Value: `admin`
  
  **Field 3:**
  - Field name: `createdAt`
  - Type: `timestamp`
  - Click "Set to current time"

- [ ] Click "Save"
- [ ] Verify the document was created

---

## 🚀 Run & Test

### Step 9: Start Development Server
- [ ] In terminal, run: `npm run dev`
- [ ] Wait for "Local: http://localhost:3000" message
- [ ] Verify no errors in terminal

### Step 10: Test Public Website
- [ ] Open browser to http://localhost:3000
- [ ] Check that the homepage loads
- [ ] Click language toggle (top right) - test Arabic/English
- [ ] Navigate to: About, Services, Contact pages
- [ ] Test all links work

### Step 11: Test Contact Form
- [ ] Go to Contact page
- [ ] Fill in: Name, Email, Phone, Message
- [ ] Click "Send Message"
- [ ] Verify success message appears
- [ ] Go to Firebase Console → Firestore → messages collection
- [ ] Verify your test message is stored

### Step 12: Test Admin Login
- [ ] Go to http://localhost:3000/#/login (or click "Admin Login" in footer)
- [ ] Enter your admin email and password from Step 7
- [ ] Click "Sign in"
- [ ] Verify you're redirected to admin dashboard

### Step 13: Test Admin Dashboard
- [ ] Verify you can see the test message from Step 11
- [ ] Try changing message status (New → Read → Replied)
- [ ] Test search functionality (search by name)
- [ ] Test status filter dropdown
- [ ] Click refresh button - verify messages reload
- [ ] Try deleting the test message
- [ ] Verify statistics cards show correct counts

### Step 14: Test Password Reset
- [ ] Log out from admin dashboard
- [ ] Go to login page
- [ ] Click "Forgot Password?"
- [ ] Enter your admin email
- [ ] Click "Send Reset Link"
- [ ] Check your email inbox
- [ ] Click the reset link
- [ ] Set a new password
- [ ] Log in with new password

---

## 🎉 Ready for Production

### Step 15: Pre-Deployment Check
- [ ] All features tested and working
- [ ] No console errors in browser
- [ ] Environment variables are correct
- [ ] Admin can login and manage messages
- [ ] Contact form submits to Firestore
- [ ] Both languages work correctly

### Step 16: Build for Production
- [ ] Run: `npm run build`
- [ ] Verify build completes without errors
- [ ] Check `dist/` folder was created

### Step 17: Choose Deployment Platform
Choose ONE of the following:

**Option A: Firebase Hosting** (Recommended)
- [ ] Run: `npm install -g firebase-tools`
- [ ] Run: `firebase login`
- [ ] Run: `firebase init hosting`
- [ ] Run: `firebase deploy`
- [ ] Visit your live site URL

**Option B: Vercel**
- [ ] Run: `npm install -g vercel`
- [ ] Run: `vercel`
- [ ] Add environment variables in Vercel dashboard
- [ ] Visit your live site URL

**Option C: Netlify**
- [ ] Build project: `npm run build`
- [ ] Drag `dist/` folder to Netlify
- [ ] Add environment variables in Netlify settings
- [ ] Visit your live site URL

### Step 18: Post-Deployment
- [ ] Test live site works correctly
- [ ] Test admin login on production
- [ ] Submit test contact form on production
- [ ] Verify messages appear in Firebase
- [ ] Update social media links in `constants.ts` (if ready)
- [ ] Set up custom domain (optional)

---

## 🔒 Security Checklist

### Step 19: Secure Your Firestore
- [ ] Go to Firebase Console → Firestore → Rules
- [ ] Update rules to secure production:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{message} {
      allow write: if true;
      allow read: if request.auth != null && 
        exists(/databases/$(database)/documents/admins/$(request.auth.uid));
    }
    match /admins/{admin} {
      allow read: if request.auth != null;
      allow write: if false;
    }
  }
}
```

- [ ] Click "Publish"

### Step 20: Configure Auth Settings
- [ ] Go to Firebase Console → Authentication → Settings
- [ ] Add your production domain to Authorized domains
- [ ] Enable "Email enumeration protection"
- [ ] Review password policy settings

---

## 📊 Monitoring

### Step 21: Set Up Monitoring
- [ ] Check Firebase Console regularly for usage
- [ ] Monitor authentication attempts
- [ ] Review Firestore read/write usage
- [ ] Set up billing alerts (if needed)

---

## ✅ Final Checklist

- [ ] ✅ Firebase project created and configured
- [ ] ✅ Environment variables set correctly
- [ ] ✅ Admin user created and can login
- [ ] ✅ All features tested locally
- [ ] ✅ Site deployed to production
- [ ] ✅ Production site tested
- [ ] ✅ Security rules applied
- [ ] ✅ Monitoring set up

---

## 🎊 Congratulations!

Your Esteem Media website is now live and ready to receive customer inquiries!

### What's Next?

1. **Update Contact Info**: Edit `constants.ts` with real contact details
2. **Add Social Media**: Update social links in `constants.ts`
3. **Custom Domain**: Set up your own domain name
4. **Backup Strategy**: Export Firestore data regularly
5. **Add More Admins**: Create additional admin users as needed

### Need Help?

- 📖 See [SETUP.md](SETUP.md) for detailed instructions
- 🚀 See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment help
- 🐛 Check troubleshooting sections in documentation

---

**🎉 You did it! Your website is live!**
