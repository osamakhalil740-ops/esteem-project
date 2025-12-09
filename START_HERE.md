# 🚀 START HERE

## Welcome! Everything is ready. Follow these simple steps:

---

## ⚡ **3 SIMPLE STEPS TO GET RUNNING**

### 📍 **STEP 1: Install Dependencies**

Open terminal in this folder and run:

```bash
npm install
```

Wait for it to complete (may take 1-2 minutes).

---

### 🔥 **STEP 2: Configure Firebase**

#### A. Create Firebase Project
1. Go to: https://console.firebase.google.com/
2. Click "Add project"
3. Name it: `esteem-media` (or anything you want)
4. Disable Google Analytics
5. Click "Create project"

#### B. Get Firebase Configuration
1. Click the **Web icon** `</>`
2. Register app nickname: `Esteem Media Website`
3. **Copy the firebaseConfig object**

You'll see something like:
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

#### C. Update .env.local File
1. Open `.env.local` in this folder
2. Replace these lines with YOUR values:

```bash
VITE_FIREBASE_API_KEY=YOUR_API_KEY_HERE
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

**Important:** Keep the `VITE_` prefix!

#### D. Enable Services in Firebase
1. **Firestore Database:**
   - Click "Build" → "Firestore Database"
   - Click "Create database"
   - Choose any location
   - Select "Start in test mode"
   - Click "Enable"

2. **Authentication:**
   - Click "Build" → "Authentication"
   - Click "Get started"
   - Click "Email/Password"
   - Toggle "Enable" ON
   - Click "Save"

---

### 👤 **STEP 3: Create Your Admin User**

#### A. Create User in Authentication
1. Go to: Authentication → Users tab
2. Click "Add user"
3. Email: `your-email@example.com`
4. Password: `YourPassword123`
5. Click "Add user"

#### B. Add Admin to Firestore
1. Go to: Firestore Database
2. Click "Start collection"
3. Collection ID: `admins`
4. Click "Next"
5. Click "Auto-ID" for Document ID
6. Add these three fields:

| Field | Type | Value |
|-------|------|-------|
| `email` | string | `your-email@example.com` (same as above!) |
| `role` | string | `admin` |
| `createdAt` | timestamp | Click "Set to current time" |

7. Click "Save"

---

## 🎯 **RUN IT!**

```bash
npm run dev
```

Open browser to: **http://localhost:3000**

---

## ✅ **TEST IT**

### Test Public Website:
1. Homepage loads
2. Click language toggle (top right)
3. Go to About, Services, Contact pages
4. Submit a test message from Contact page

### Test Admin:
1. Go to: http://localhost:3000/#/login
2. Login with your email/password from Step 3
3. You should see the admin dashboard
4. Your test message should appear
5. Try changing its status
6. Try search and filters

---

## 🎉 **THAT'S IT!**

If everything works, you're done! 

### What's Next?

- **Customize:** Edit `constants.ts` to update contact info and social links
- **Deploy:** See `DEPLOYMENT.md` when ready to go live
- **Help:** Check `SETUP.md` for detailed instructions

---

## 🆘 **PROBLEMS?**

### "Firebase is not configured" error
- Check `.env.local` has all your Firebase values
- Make sure you kept the `VITE_` prefix
- Restart: Stop server (Ctrl+C) and run `npm run dev` again

### Can't login as admin
- Verify email is in Firestore `admins` collection
- Email must match exactly (case-sensitive)
- Check `role` field is set to `admin`

### More Help
- See `SETUP.md` for detailed troubleshooting
- Check Firebase Console for errors
- Check browser console (F12) for error messages

---

## 📚 **DOCUMENTATION**

- **THIS FILE** - Quick start
- **YOUR_TASKS.md** - Simple task list
- **SETUP.md** - Detailed setup guide
- **DEPLOYMENT.md** - How to deploy
- **README.md** - Project overview

---

**🚀 Ready? Let's go!**

```bash
npm install
npm run dev
```
