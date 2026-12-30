import React, { useState, useEffect, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import ContactModal from './components/ContactModal';
import WhatsAppWidget from './components/WhatsAppWidget';
import AiChatWidget from './components/AiChatWidget';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import { AuthProvider, useAuth } from './context/AuthContext';
import { analyticsStore } from './data/analyticsStore';

// Code-split dedicated pages & portals for fast initial load
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const CalculatorPage = lazy(() => import('./pages/CalculatorPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const ArticlePage = lazy(() => import('./pages/ArticlePage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const LocationSeoPage = lazy(() => import('./pages/LocationSeoPage'));
const AdminPortal = lazy(() => import('./components/AdminPortal'));
const OwnerPortal = lazy(() => import('./components/portal/OwnerPortal'));
const OwnerLogin = lazy(() => import('./components/portal/OwnerLogin'));

function VaultLoader({ message = 'Loading Royal Haven...' }) {
  return (
    <div className="min-h-[60vh] bg-slate-50 flex flex-col items-center justify-center text-slate-900 space-y-3">
      <div className="w-7 h-7 border-2 border-[#8A6218] border-t-transparent rounded-full animate-spin" />
      <p className="text-xs font-medium text-slate-600">{message}</p>
    </div>
  );
}

function OwnerPortalShell({ onReturnHome }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <VaultLoader message="Verifying Landlord Credentials..." />;
  }

  if (!isAuthenticated) {
    return (
      <Suspense fallback={<VaultLoader message="Loading Landlord Access..." />}>
        <OwnerLogin onReturnHome={onReturnHome} />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<VaultLoader message="Loading Secure Landlord Vault..." />}>
      <OwnerPortal onReturnHome={onReturnHome} />
    </Suspense>
  );
}

function resolveRoute() {
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  const searchParams = new URLSearchParams(window.location.search);

  // Portals
  if (path === '/admin' || hash === 'admin' || searchParams.get('route') === 'admin') {
    return { page: 'admin', slug: null };
  }
  if (
    path === '/portal' ||
    path.startsWith('/portal/') ||
    hash === 'portal' ||
    hash.startsWith('portal') ||
    searchParams.get('route') === 'portal'
  ) {
    return { page: 'portal', slug: null };
  }

  // Direct article links (?article=slug, /article/slug, /articles/slug, #article/slug)
  const queryArticle = searchParams.get('article');
  if (queryArticle) {
    return { page: 'article', slug: decodeURIComponent(queryArticle) };
  }
  if (path.startsWith('/article/') || path.startsWith('/articles/')) {
    const parts = window.location.pathname.split('/').filter(Boolean);
    if (parts.length >= 2) {
      return { page: 'article', slug: decodeURIComponent(parts[1]) };
    }
  }
  if (hash.startsWith('article/')) {
    return { page: 'article', slug: decodeURIComponent(hash.replace('article/', '')) };
  }

  // Dedicated SEO pages
  if (path === '/services') return { page: 'services', slug: null };
  if (path === '/calculator') return { page: 'calculator', slug: null };
  if (path === '/about') return { page: 'about', slug: null };
  if (path === '/blog' || path === '/articles' || path === '/insights') return { page: 'blog', slug: null };
  if (path === '/privacy' || path === '/privacy-policy') return { page: 'privacy', slug: null };
  if (path === '/terms' || path === '/terms-of-service') return { page: 'terms', slug: null };
  if (path === '/property-management-lagos') return { page: 'location', slug: 'lagos' };
  if (path === '/property-management-ogun') return { page: 'location', slug: 'ogun' };
  if (path === '/diaspora-landlords') return { page: 'location', slug: 'diaspora' };

  return { page: 'home', slug: null };
}

function MainApp() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactInitialData, setContactInitialData] = useState(null);
  const [routeState, setRouteState] = useState(() => resolveRoute());

  useEffect(() => {
    analyticsStore.recordView();

    const handleRouteChange = () => {
      setRouteState(resolveRoute());
    };

    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const handleOpenContact = (initialData = null) => {
    setContactInitialData(initialData);
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
    setContactInitialData(null);
  };

  const handleReturnHome = () => {
    window.history.pushState(null, '', '/');
    window.location.hash = '';
    setRouteState({ page: 'home', slug: null });
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (routeState.page === 'admin') {
    return (
      <Suspense fallback={<VaultLoader message="Loading Admin Workspace..." />}>
        <AdminPortal onReturnHome={handleReturnHome} />
      </Suspense>
    );
  }

  if (routeState.page === 'portal') {
    return <OwnerPortalShell onReturnHome={handleReturnHome} />;
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#8A6218] selection:text-white flex flex-col">
      <Navbar onOpenContact={handleOpenContact} currentPage={routeState.page} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${routeState.page}-${routeState.slug || ''}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {routeState.page === 'home' && <HomePage onOpenContact={handleOpenContact} />}
            {routeState.page === 'services' && (
              <Suspense fallback={<VaultLoader />}>
                <ServicesPage onOpenContact={handleOpenContact} />
              </Suspense>
            )}
            {routeState.page === 'calculator' && (
              <Suspense fallback={<VaultLoader />}>
                <CalculatorPage onOpenContact={handleOpenContact} />
              </Suspense>
            )}
            {routeState.page === 'about' && (
              <Suspense fallback={<VaultLoader />}>
                <AboutPage onOpenContact={handleOpenContact} />
              </Suspense>
            )}
            {routeState.page === 'blog' && (
              <Suspense fallback={<VaultLoader />}>
                <BlogPage onOpenContact={handleOpenContact} />
              </Suspense>
            )}
            {routeState.page === 'article' && (
              <Suspense fallback={<VaultLoader />}>
                <ArticlePage slug={routeState.slug} onOpenContact={handleOpenContact} />
              </Suspense>
            )}
            {routeState.page === 'privacy' && (
              <Suspense fallback={<VaultLoader />}>
                <PrivacyPage />
              </Suspense>
            )}
            {routeState.page === 'terms' && (
              <Suspense fallback={<VaultLoader />}>
                <TermsPage />
              </Suspense>
            )}
            {routeState.page === 'location' && (
              <Suspense fallback={<VaultLoader />}>
                <LocationSeoPage locationKey={routeState.slug} onOpenContact={handleOpenContact} />
              </Suspense>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onOpenContact={handleOpenContact} />
      <AiChatWidget onOpenContact={handleOpenContact} />
      <WhatsAppWidget />
      <ContactModal
        isOpen={isContactOpen}
        onClose={handleCloseContact}
        initialData={contactInitialData}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
