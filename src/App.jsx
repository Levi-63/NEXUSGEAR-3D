import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PresentationHUD } from './components/PresentationHUD';
import { CompareModal } from './components/CompareModal';

import { HomeView } from './views/HomeView';
import { ShopView } from './views/ShopView';
import { ProductDetailView } from './views/ProductDetailView';
import { CartView } from './views/CartView';
import { CheckoutView } from './views/CheckoutView';
import { AuthView } from './views/AuthView';

function AppContent() {
  const [routePath, setRoutePath] = useState(() => {
    const hash = window.location.hash;
    return hash ? hash.replace(/^#/, '') : '/';
  });

  const [showPresentationHUD, setShowPresentationHUD] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const { toasts } = useCart();

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const cleanPath = hash ? hash.replace(/^#/, '') : '/';
      setRoutePath(cleanPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path) => {
    window.location.hash = path;
  };

  // Parse path and params
  const [pathBase, queryString] = routePath.split('?');
  const queryParams = new URLSearchParams(queryString || '');

  // Render view router
  const renderCurrentView = () => {
    if (pathBase === '/' || pathBase === '') {
      return <HomeView navigate={navigate} />;
    }

    if (pathBase === '/shop') {
      const catParam = queryParams.get('cat') || 'all';
      return (
        <ShopView
          initialCat={catParam}
          navigate={navigate}
          openCompareModal={() => setShowCompareModal(true)}
        />
      );
    }

    const prodMatch = pathBase.match(/^\/product\/(.+)$/);
    if (prodMatch) {
      return <ProductDetailView productId={prodMatch[1]} navigate={navigate} />;
    }

    if (pathBase === '/cart') {
      return <CartView navigate={navigate} />;
    }

    if (pathBase === '/checkout') {
      return <CheckoutView navigate={navigate} />;
    }

    if (pathBase === '/login' || pathBase === '/register') {
      return <AuthView navigate={navigate} />;
    }

    // Fallback 404
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '16px' }}>404 · PAGE NOT FOUND</h2>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          Return to Home
        </button>
      </div>
    );
  };

  return (
    <div className="app-container">
      {/* Navigation */}
      <Navbar
        currentPath={pathBase}
        navigate={navigate}
        togglePresentationHUD={() => setShowPresentationHUD((prev) => !prev)}
        openCompareModal={() => setShowCompareModal(true)}
      />

      {/* Main Outlet */}
      <main className="content">{renderCurrentView()}</main>

      {/* Footer */}
      <Footer navigate={navigate} />

      {/* Toast Overlay */}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            {t.message}
          </div>
        ))}
      </div>

      {/* Academic Presentation HUD Overlay */}
      {showPresentationHUD && (
        <PresentationHUD
          onClose={() => setShowPresentationHUD(false)}
          navigate={navigate}
        />
      )}

      {/* Compare Modal Overlay */}
      {showCompareModal && (
        <CompareModal
          onClose={() => setShowCompareModal(false)}
          navigate={navigate}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}
