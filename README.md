# 🎨 Esteem Media - Digital Marketing Agency Website

<div align="center">

![React](https://img.shields.io/badge/React-19.2.1-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)
![Firebase](https://img.shields.io/badge/Firebase-12.6-orange?logo=firebase)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

A modern, bilingual (Arabic/English) digital marketing agency website with Firebase backend and admin dashboard.

[Features](#-features) • [Quick Start](#-quick-start) • [Setup Guide](SETUP.md) • [Tech Stack](#-tech-stack)

</div>

---

## ✨ Features

### 🌐 Public Website
- **Bilingual Support**: Seamless Arabic/English language switching with RTL support
- **Responsive Design**: Mobile-first design that works on all devices
- **Modern UI**: Clean, professional interface with smooth animations
- **Contact Form**: Real-time message submission to Firebase Firestore
- **Service Showcase**: Comprehensive display of digital marketing services
- **SEO Friendly**: Optimized meta tags and semantic HTML

### 🔐 Admin Dashboard
- **Secure Authentication**: Firebase email/password authentication
- **Role-Based Access**: Firestore-based admin management
- **Message Management**: View, search, filter, and manage customer messages
- **Status Tracking**: Mark messages as New, Read, Replied, or Archived
- **Advanced Search**: Search by name, email, phone, or message content
- **Status Filters**: Filter messages by status
- **Pagination**: 10 messages per page with easy navigation
- **Statistics**: Real-time overview of message counts by status
- **Password Reset**: Built-in password recovery functionality

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Google/Gmail account for Firebase
- Basic terminal knowledge

### Installation

1. **Clone or download this repository**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase** (See [SETUP.md](SETUP.md) for detailed instructions)
   - Create a Firebase project
   - Enable Firestore Database
   - Enable Email/Password Authentication
   - Get your Firebase config

4. **Configure environment variables**
   ```bash
   # Copy the example file
   cp .env.local.example .env.local
   
   # Edit .env.local and add your Firebase credentials
   ```

5. **Create your first admin** (See [SETUP.md](SETUP.md) - Admin Setup section)
   - Add user in Firebase Authentication
   - Add email to Firestore `admins` collection

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   - Website: http://localhost:3000
   - Admin: http://localhost:3000/#/login

---

## 📚 Documentation

- **[SETUP.md](SETUP.md)** - Complete setup and configuration guide
- **[.env.local.example](.env.local.example)** - Environment variables template

---

## 🛠️ Tech Stack

### Frontend
- **React 19.2** - UI framework
- **TypeScript 5.8** - Type safety
- **React Router v7** - Client-side routing
- **TailwindCSS** - Styling (via CDN)
- **Lucide React** - Modern icons
- **Vite 6.2** - Build tool & dev server

### Backend & Services
- **Firebase Authentication** - User management
- **Firestore Database** - NoSQL database for messages and admins
- **Firebase Hosting** - Deployment (recommended)

### Features & Utilities
- **i18n** - Custom translation system for Arabic/English
- **Context API** - State management (Auth, Language)
- **Hash Router** - Client-side routing with URL hashes

---

## 📂 Project Structure

```
esteem-media/
├── components/          # Reusable UI components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Logo.tsx
│   └── FirebaseSetupGuide.tsx
├── context/            # React Context providers
│   ├── AuthContext.tsx
│   └── LanguageContext.tsx
├── pages/              # Page components
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Services.tsx
│   ├── Contact.tsx
│   ├── Login.tsx
│   └── AdminDashboard.tsx
├── utils/              # Helper functions
│   └── adminCheck.ts
├── App.tsx             # Main app component
├── constants.ts        # App constants & translations
├── firebase.ts         # Firebase configuration
├── types.ts            # TypeScript type definitions
├── index.tsx           # App entry point
├── .env.local          # Environment variables (create from .env.local.example)
├── SETUP.md            # Detailed setup guide
└── README.md           # This file
```

---

## 🔒 Security Features

- ✅ Firebase credentials in environment variables (not in code)
- ✅ Firestore-based role management (no hardcoded admins)
- ✅ Protected routes with authentication checks
- ✅ Password reset functionality
- ✅ Rate limiting on authentication
- ✅ Environment variables excluded from Git

---

## 🌍 Deployment

### Firebase Hosting (Recommended)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

**⚠️ Important**: Remember to add environment variables to your hosting platform!

See [SETUP.md](SETUP.md) for detailed deployment instructions.

---

## 🎯 Roadmap

- [ ] Email notifications for new messages
- [ ] Email templates for replies
- [ ] Message notes/comments
- [ ] Export messages to CSV
- [ ] Dashboard analytics
- [ ] Multi-language admin panel
- [ ] Dark mode

---

## 📝 License

This project is available for personal and commercial use.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

## 💬 Support

For setup help, see [SETUP.md](SETUP.md) or check the troubleshooting section.

---

<div align="center">

**Built with ❤️ for Esteem Media**

[Website](http://localhost:3000) • [Admin Dashboard](http://localhost:3000/#/admin)

</div>
