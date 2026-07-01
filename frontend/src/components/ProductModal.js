import React, { useState, useEffect } from 'react';

function ProductModal({ product, onClose }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const formatPrice = (p) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(p);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="modal-grid">
          {/* Image */}
          <div className="modal-img-side">
            <div className={`modal-img-wrap ${imgLoaded ? 'loaded' : ''}`}>
              <img src={product.image_url} alt={product.name} className="modal-img"
                onLoad={() => setImgLoaded(true)}
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml,' + encodeURIComponent(
                    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#12121e"/><text x="200" y="200" text-anchor="middle" font-size="64" fill="#333">⌚</text></svg>'
                  );
                  setImgLoaded(true);
                }} />
            </div>
          </div>

          {/* Details */}
          <div className="modal-info">
            <span className="modal-tag">Luxury Timepiece</span>
            <h2 className="modal-name">{product.name}</h2>
            <div className="modal-price-row">
              <span className="modal-price">{formatPrice(product.price)}</span>
            </div>
            <div className="modal-sep"></div>
            <p className="modal-desc">{product.description}</p>
            <div className="modal-sep"></div>
            <div className="modal-specs">
              <div className="spec">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
                  <circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" />
                </svg>
                <div><strong>Precision</strong><span>Swiss / Japanese Movement</span></div>
              </div>
              <div className="spec">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <div><strong>Authenticity</strong><span>Certificate Included</span></div>
              </div>
              <div className="spec">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" />
                </svg>
                <div><strong>Craftsmanship</strong><span>Premium Materials</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
