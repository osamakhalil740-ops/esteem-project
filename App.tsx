import React from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { isFirebaseConfigured, auth } from './firebase';
import { signOut } from 'firebase/auth';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileOptimizations from './components/MobileOptimizations';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Categories from './pages/Categories';
import Paints from './pages/categories/Paints';
import Cars from './pages/categories/Cars';
import Bedding from './pages/categories/Bedding';
import Restaurants from './pages/categories/Restaurants';
import Clothes from './pages/categories/Clothes';
import Shoes from './pages/categories/Shoes';
import FirebaseSetupGuide from './components/FirebaseSetupGuide';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Layout for public pages (with Navbar and Footer)
const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </>
  );
};

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, loading, isAdmin, checkingAdmin } = useAuth();

  // Show loading spinner while checking authentication or admin status
  if (loading || checkingAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
      </div>
    );
  }
  
  // Redirect to login if not authenticated
  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  // Show access denied if user is not an admin
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 text-center font-sans">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full border border-gray-100">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-6">
            You are logged in as <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">{currentUser.email}</span>, 
            but this account is not authorized to access the dashboard.
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Please contact your administrator to request access.
          </p>
          <button 
            onClick={() => signOut(auth)}
            className="w-full bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition font-bold"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const { language } = useLanguage();
  
  return (
    <div className={`min-h-screen flex flex-col ${language === 'ar' ? 'font-arabic' : 'font-english'}`}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
        
        {/* Category Routes */}
        <Route path="/categories" element={<PublicLayout><Categories /></PublicLayout>} />
        <Route path="/categories/paints" element={<PublicLayout><Paints /></PublicLayout>} />
        <Route path="/categories/cars" element={<PublicLayout><Cars /></PublicLayout>} />
        <Route path="/categories/bedding" element={<PublicLayout><Bedding /></PublicLayout>} />
        <Route path="/categories/restaurants" element={<PublicLayout><Restaurants /></PublicLayout>} />
        <Route path="/categories/clothes" element={<PublicLayout><Clothes /></PublicLayout>} />
        <Route path="/categories/shoes" element={<PublicLayout><Shoes /></PublicLayout>} />
        
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected Admin Route */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </div>
  );
};

const App: React.FC = () => {
  // Check if Firebase is configured properly
  if (!isFirebaseConfigured()) {
    return <FirebaseSetupGuide />;
  }

  return (
    <AuthProvider>
      <LanguageProvider>
        <HashRouter>
          <MobileOptimizations />
          <ScrollToTop />
          <AppContent />
        </HashRouter>
      </LanguageProvider>
    </AuthProvider>
  );
};

export default App;