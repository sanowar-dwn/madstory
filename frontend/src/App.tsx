import React, { useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import { TopBar } from './components/layout/TopBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileDrawer } from './components/layout/MobileDrawer';
import { SearchModal } from './components/ui/SearchModal';
import { AuthModal } from './components/ui/AuthModal';
import { HomePage } from './pages/HomePage';
import { PostDetailPage } from './pages/PostDetailPage';
import { CategoryPage } from './pages/CategoryPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { AccountDeletionPage } from './pages/AccountDeletionPage';
import { EditorialPolicyPage } from './pages/EditorialPolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { DashboardPage } from './pages/DashboardPage';
import { AuthorDetailPage } from './pages/AuthorDetailPage';
import { api } from './services/api';
import { Category, SiteSetting, Article } from './types';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { ToastProvider } from './context/ToastContext';
import { NetworkStatusBanner } from './components/ui/NetworkStatusBanner';
import { ErrorBoundary } from './components/ui/ErrorBoundary';

// Scroll restoration component
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent: React.FC = () => {
  const [settings, setSettings] = useState<SiteSetting | undefined>(undefined);
  const [categories, setCategories] = useState<Category[]>([]);
  const [recentArticles, setRecentArticles] = useState<Article[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const backStateRef = useRef({ searchOpen, mobileMenuOpen, pathname: location.pathname });
  backStateRef.current = { searchOpen, mobileMenuOpen, pathname: location.pathname };

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const listenerPromise = CapacitorApp.addListener('backButton', ({ canGoBack }) => {
      const { searchOpen: isSearchOpen, mobileMenuOpen: isDrawerOpen, pathname } = backStateRef.current;
      if (isSearchOpen) {
        setSearchOpen(false);
        return;
      }
      if (isDrawerOpen) {
        setMobileMenuOpen(false);
        return;
      }
      if (canGoBack && pathname !== '/') {
        navigate(-1);
        return;
      }
      CapacitorApp.exitApp();
    });

    return () => {
      listenerPromise.then((handle) => handle.remove()).catch(() => {});
    };
  }, [navigate]);

  useEffect(() => {
    const initApp = async () => {
      try {
        const [settingsData, categoriesData, articlesData] = await Promise.all([
          api.getSettings(),
          api.getCategories(),
          api.getArticles({ page_size: 3 })
        ]);
        setSettings(settingsData);
        setCategories(categoriesData);
        setRecentArticles(articlesData.results || []);
      } catch (err) {
        console.error('App init error:', err);
      }
    };
    initApp();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbfa]">
      <NetworkStatusBanner />
      <ScrollToTop />

      {/* 1. Top Bar with Language Switcher & User Account */}
      <TopBar
        settings={settings}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* 2. Primary Navigation Bar with Brand Logo in the same line */}
      <Navbar
        categories={categories}
        settings={settings}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* 4. Main Page View with Error Boundary Isolation */}
      <main className="flex-1">
        <ErrorBoundary
          fallbackTitle="পৃষ্ঠাটি প্রদর্শন করা সম্ভব হচ্ছে না"
          fallbackMessage="এই পৃষ্ঠাটিতে কিছু সমস্যা দেখা দিয়েছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন অথবা প্রচ্ছদে ফিরে যান।"
        >
          <Routes>
            <Route path="/" element={<HomePage categories={categories} />} />
            <Route path="/post/:slug" element={<PostDetailPage categories={categories} />} />
            <Route path="/category/:slug" element={<CategoryPage categories={categories} />} />
            <Route path="/categories" element={<CategoriesPage categories={categories} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/terms-of-service" element={<TermsPage />} />
            <Route path="/account-deletion" element={<AccountDeletionPage />} />
            <Route path="/editorial-policy" element={<EditorialPolicyPage />} />
            <Route path="/author/:username" element={<AuthorDetailPage />} />
            <Route path="/dashboard/*" element={<DashboardPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </ErrorBoundary>
      </main>

      {/* 5. Footer */}
      <Footer
        settings={settings}
        categories={categories}
        recentArticles={recentArticles}
      />

      {/* 6. Modals & Overlays */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        categories={categories}
        settings={settings}
      />

      <AuthModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary
      fallbackTitle="ম্যাড স্টোরি লোড করতে সমস্যা হয়েছে"
      fallbackMessage="অ্যাপ্লিকেশনে ত্রুটি ঘটেছে। অনুগ্রহ করে পৃষ্ঠাটি রিফ্রেশ করুন।"
    >
      <LanguageProvider>
        <AuthProvider>
          <ToastProvider>
            <AppContent />
          </ToastProvider>
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
};

export default App;
