# 🚀 Deployment Guide

Complete guide for deploying Esteem Media website to various hosting platforms.

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure:

- ✅ Firebase project is set up correctly
- ✅ Firestore security rules are configured
- ✅ At least one admin user is created
- ✅ All environment variables are ready
- ✅ Project builds successfully locally (`npm run build`)
- ✅ Admin dashboard is accessible and working

---

## 🔥 Firebase Hosting (Recommended)

### Why Firebase Hosting?
- Same ecosystem as your backend
- Global CDN
- Free SSL certificate
- Easy deployment

### Step-by-Step Instructions

#### 1. Install Firebase CLI
```bash
npm install -g firebase-tools
```

#### 2. Login to Firebase
```bash
firebase login
```

#### 3. Initialize Firebase Hosting
```bash
firebase init hosting
```

**Configuration:**
- **Select your Firebase project** from the list
- **Public directory**: Enter `dist`
- **Single-page app**: Enter `y` (yes)
- **Set up automatic builds**: Enter `n` (no)
- **Overwrite index.html**: Enter `n` (no)

#### 4. Build Your Project
```bash
npm run build
```

#### 5. Deploy
```bash
firebase deploy --only hosting
```

#### 6. Access Your Site
Your site will be live at: `https://your-project-id.web.app`

### Setting Environment Variables

Firebase Hosting doesn't support server-side environment variables for static sites. Your environment variables are already bundled during build time from `.env.local`.

**For CI/CD pipelines**, set environment variables in your build environment (GitHub Actions, etc.).

---

## ▲ Vercel Deployment

### Why Vercel?
- Zero-config deployment
- Automatic HTTPS
- Built-in CI/CD with GitHub
- Fast global CDN

### Step-by-Step Instructions

#### Method 1: CLI Deployment

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts:**
   - Link to existing project or create new
   - Choose project settings
   - Deploy!

4. **Add Environment Variables**
   ```bash
   vercel env add VITE_FIREBASE_API_KEY
   vercel env add VITE_FIREBASE_AUTH_DOMAIN
   vercel env add VITE_FIREBASE_PROJECT_ID
   vercel env add VITE_FIREBASE_STORAGE_BUCKET
   vercel env add VITE_FIREBASE_MESSAGING_SENDER_ID
   vercel env add VITE_FIREBASE_APP_ID
   vercel env add VITE_FIREBASE_MEASUREMENT_ID
   ```

#### Method 2: GitHub Integration (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/esteem-media.git
   git push -u origin main
   ```

2. **Go to [Vercel Dashboard](https://vercel.com/dashboard)**

3. **Click "Add New Project"**

4. **Import your GitHub repository**

5. **Configure Project:**
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

6. **Add Environment Variables:**
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.local`:
     ```
     VITE_FIREBASE_API_KEY=your_value_here
     VITE_FIREBASE_AUTH_DOMAIN=your_value_here
     VITE_FIREBASE_PROJECT_ID=your_value_here
     VITE_FIREBASE_STORAGE_BUCKET=your_value_here
     VITE_FIREBASE_MESSAGING_SENDER_ID=your_value_here
     VITE_FIREBASE_APP_ID=your_value_here
     VITE_FIREBASE_MEASUREMENT_ID=your_value_here
     ```

7. **Deploy!**

### Auto-Deploy on Git Push
Vercel automatically redeploys when you push to your main branch!

---

## 🟢 Netlify Deployment

### Why Netlify?
- Drag & drop deployment
- Form handling
- Split testing
- Free SSL

### Step-by-Step Instructions

#### Method 1: Drag & Drop

1. **Build your project**
   ```bash
   npm run build
   ```

2. **Go to [Netlify](https://app.netlify.com/)**

3. **Drag the `dist` folder** to the Netlify dashboard

4. **Add Environment Variables:**
   - Go to Site settings → Build & deploy → Environment
   - Add all variables from `.env.local`

5. **Rebuild the site** with environment variables:
   - Deploys → Trigger deploy → Deploy site

#### Method 2: GitHub Integration

1. **Push code to GitHub** (same as Vercel method above)

2. **Go to [Netlify Dashboard](https://app.netlify.com/)**

3. **Click "Add new site" → "Import an existing project"**

4. **Connect to GitHub** and select your repository

5. **Configure Build Settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`

6. **Add Environment Variables:**
   - Go to Site settings → Build & deploy → Environment
   - Add all `VITE_*` variables

7. **Deploy!**

### Netlify CLI (Alternative)

```bash
npm install -g netlify-cli
netlify login
npm run build
netlify deploy --prod
```

---

## 🌐 Custom Domain Setup

### Firebase Hosting

1. Go to Firebase Console → Hosting
2. Click "Add custom domain"
3. Follow the DNS configuration steps
4. Wait for SSL provisioning (can take up to 24 hours)

### Vercel

1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS records as shown
4. SSL is automatic

### Netlify

1. Go to Domain settings → Add custom domain
2. Follow DNS configuration
3. SSL is automatic with Let's Encrypt

---

## 🔐 Post-Deployment Security

### 1. Update Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Messages: Anyone can write, only authenticated admins can read
    match /messages/{message} {
      allow write: if true;
      allow read: if request.auth != null && 
        exists(/databases/$(database)/documents/admins/$(request.auth.uid));
    }
    
    // Admins: Only authenticated users can read their own admin status
    match /admins/{admin} {
      allow read: if request.auth != null;
      allow write: if false; // Manual management only
    }
  }
}
```

### 2. Configure Firebase Authentication Settings

1. Go to Firebase Console → Authentication → Settings
2. **Authorized domains**: Add your production domain
3. **Email enumeration protection**: Enable
4. **Password policy**: Set minimum requirements

### 3. Monitor Your Application

1. **Firebase Console**: Check Authentication and Firestore usage
2. **Hosting Platform**: Monitor bandwidth and build times
3. **Google Analytics**: Add tracking if needed

---

## 🔄 CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase Hosting

on:
  push:
    branches:
      - main

jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        env:
          VITE_FIREBASE_API_KEY: ${{ secrets.VITE_FIREBASE_API_KEY }}
          VITE_FIREBASE_AUTH_DOMAIN: ${{ secrets.VITE_FIREBASE_AUTH_DOMAIN }}
          VITE_FIREBASE_PROJECT_ID: ${{ secrets.VITE_FIREBASE_PROJECT_ID }}
          VITE_FIREBASE_STORAGE_BUCKET: ${{ secrets.VITE_FIREBASE_STORAGE_BUCKET }}
          VITE_FIREBASE_MESSAGING_SENDER_ID: ${{ secrets.VITE_FIREBASE_MESSAGING_SENDER_ID }}
          VITE_FIREBASE_APP_ID: ${{ secrets.VITE_FIREBASE_APP_ID }}
          VITE_FIREBASE_MEASUREMENT_ID: ${{ secrets.VITE_FIREBASE_MEASUREMENT_ID }}
        run: npm run build
        
      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: ${{ secrets.GITHUB_TOKEN }}
          firebaseServiceAccount: ${{ secrets.FIREBASE_SERVICE_ACCOUNT }}
          channelId: live
          projectId: your-firebase-project-id
```

**Add secrets to GitHub:**
1. Go to repository Settings → Secrets and variables → Actions
2. Add all `VITE_*` environment variables
3. Add `FIREBASE_SERVICE_ACCOUNT` (get from Firebase Console)

---

## 📊 Performance Optimization

### Before Deployment

1. **Optimize images**: Use WebP format
2. **Minify code**: Already done by Vite
3. **Enable compression**: Most hosting platforms do this automatically
4. **Lazy load images**: Consider implementing for better performance

### After Deployment

1. **Test with Lighthouse** (in Chrome DevTools)
2. **Check mobile performance**
3. **Verify all environment variables are working**
4. **Test admin login and dashboard**

---

## 🐛 Troubleshooting Deployment

### Build Fails

**Issue**: Build fails with "out of memory"
```bash
# Solution: Increase Node memory
NODE_OPTIONS=--max_old_space_size=4096 npm run build
```

**Issue**: Missing environment variables
```bash
# Solution: Verify all VITE_* variables are set in your hosting platform
```

### Site Loads But Features Don't Work

**Issue**: Firebase not initialized
- Check browser console for errors
- Verify environment variables are set correctly
- Ensure variables have the `VITE_` prefix

**Issue**: Admin can't login
- Verify admin email is in Firestore `admins` collection
- Check Firebase Authentication is enabled
- Ensure authorized domains include your deployment URL

### 404 Errors on Refresh

**Issue**: Client-side routing breaks on page refresh
- Firebase Hosting: Already configured by `firebase init`
- Vercel: Auto-detected for Vite
- Netlify: Add `_redirects` file:
  ```
  /*    /index.html   200
  ```

---

## 📞 Support

If you encounter deployment issues:
1. Check platform-specific documentation
2. Review error logs in your hosting dashboard
3. Verify Firebase Console for any issues
4. Test locally with `npm run build && npm run preview`

---

**🎉 Your site is now live! Share it with the world!**
