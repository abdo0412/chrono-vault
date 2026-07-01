import React, { useState, useEffect, useRef, useCallback } from 'react';

/* global $ */

function ProductList({ onProductClick }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const abortRef = useRef(null);

  const fetchProducts = useCallback((search = '') => {
    if (abortRef.current) abortRef.current.abort();
    const url = search ? `/api/products?search=${encodeURIComponent(search)}` : '/api/products';
    const jqXHR = $.ajax({
      url, method: 'GET', dataType: 'json',
      success: (result) => {
        if (result.success) { setProducts(result.products); setError(''); }
        else setError(result.error || 'Failed to load products.');
        setLoading(false);
      },
      error: (xhr, status) => {
        if (status !== 'abort') { setError('Could not connect to server. Make sure backend is running.'); setLoading(false); }
      }
    });
    abortRef.current = jqXHR;
  }, []);

  useEffect(() => {
    fetchProducts();
    return () => { if (abortRef.current) abortRef.current.abort(); };
  }, [fetchProducts]);

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchTerm(val);
    setLoading(true);
    fetchProducts(val);
  };

  const formatPrice = (p) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(p);

  const featured = products.length > 0 ? products.reduce((max, p) => p.price > max.price ? p : max, products[0]) : null;

  return (
    <div className="product-list-page">
      {/* Hero */}
      {!searchTerm && featured && !loading && (
        <div className="hero" onClick={() => onProductClick(featured)}>
          <div className="hero-img-wrap">
            <img src={featured.image_url} alt="" className="hero-img" />
          </div>
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <div className="hero-badge">★ Featured Collection</div>
            <h1 className="hero-title">{featured.name}</h1>
            <p className="hero-desc">{featured.description}</p>
            <div className="hero-bottom">
              <span className="hero-price">{formatPrice(featured.price)}</span>
              <button className="btn-hero" onClick={(e) => { e.stopPropagation(); onProductClick(featured); }}>
                Discover
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12,5 19,12 12,19" />
                </svg>
              </button>
            </div>
          </div>
          <div className="hero-accent"></div>
        </div>
      )}

      {/* Header + Search */}
      <div className="section-header">
        <div className="section-label">
          <div className="label-line"></div>
          <span>The Collection</span>
          <div className="label-line"></div>
        </div>
        <h2 className="section-title">Our Timepieces</h2>
        <p className="section-sub">{products.length} watch{products.length !== 1 ? 'es' : ''} in the catalog</p>

        <div className="search-wrap">
          <svg className="search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input type="text" className="search-field" placeholder="Search by name..." value={searchTerm} onChange={handleSearch} />
          {searchTerm && (
            <button className="search-x" onClick={() => { setSearchTerm(''); setLoading(true); fetchProducts(''); }}>✕</button>
          )}
        </div>
      </div>

      {/* States */}
      {loading && (
        <div className="state-msg"><div className="loader"></div><p>Loading collection...</p></div>
      )}
      {error && !loading && (
        <div className="state-msg error">
          <p>{error}</p>
          <button className="btn-retry" onClick={() => { setLoading(true); fetchProducts(searchTerm); }}>Retry</button>
        </div>
      )}
      {!loading && !error && products.length === 0 && (
        <div className="state-msg">
          <div className="empty-icon">⌚</div>
          <h3>{searchTerm ? 'No results' : 'No watches yet'}</h3>
          <p>{searchTerm ? `Nothing matches "${searchTerm}"` : 'Add your first timepiece to begin.'}</p>
        </div>
      )}

      {/* Grid */}
      {!loading && !error && products.length > 0 && (
        <div className="grid">
          {products.map((product, i) => (
            <div className="card" key={product.id} style={{ animationDelay: `${i * 0.07}s` }}
              onClick={() => onProductClick(product)}>
              <div className="card-img-wrap">
                <img src={product.image_url} alt={product.name} className="card-img"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,' + encodeURIComponent(
                      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#12121e"/><text x="200" y="150" text-anchor="middle" font-size="48" fill="#333">⌚</text></svg>'
                    );
                  }} loading="lazy" />
                <div className="card-hover">
                  <span className="card-hover-text">View Details</span>
                </div>
                <div className="card-price">{formatPrice(product.price)}</div>
              </div>
              <div className="card-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
              <div className="card-shine"></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
