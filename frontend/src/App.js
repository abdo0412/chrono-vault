import React, { useState } from 'react';
import Header from './components/Header';
import AddProduct from './components/AddProduct';
import ProductList from './components/ProductList';
import ProductModal from './components/ProductModal';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('view');
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="app">
      {/* Decorative background elements */}
      <div className="bg-orb bg-orb-1"></div>
      <div className="bg-orb bg-orb-2"></div>
      <div className="bg-grain"></div>

      <Header currentPage={currentPage} onNavigate={setCurrentPage} />

      <main className="main-content">
        {currentPage === 'add' ? (
          <AddProduct onProductAdded={() => setCurrentPage('view')} />
        ) : (
          <ProductList onProductClick={setSelectedProduct} />
        )}
      </main>

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}

      <footer className="app-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <span className="footer-logo">⌚</span>
              <div>
                <h3>ChronoVault</h3>
                <p>Curated luxury timepieces</p>
              </div>
            </div>
            <div className="footer-tagline">
              <p>"Time is the most valuable thing a man can spend."</p>
              <span>— Theophrastus</span>
            </div>
          </div>
          <div className="footer-divider"></div>
          <div className="footer-bottom">
            <p>&copy; 2026 ChronoVault — Watch Products Catalog</p>
            <p className="footer-uni">M'hamed Bougara University, Boumerdes · Web Programming</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
