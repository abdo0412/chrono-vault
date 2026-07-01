import React from 'react';

function Header({ currentPage, onNavigate }) {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="brand" onClick={() => onNavigate('view')}>
          <span className="brand-icon">⌚</span>
          <h1 className="brand-name">ChronoVault</h1>
        </div>
        <nav className="nav-menu">
          <button className={`nav-btn ${currentPage === 'view' ? 'active' : ''}`} onClick={() => onNavigate('view')}>
            <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            View All Products
          </button>
          <button className={`nav-btn ${currentPage === 'add' ? 'active' : ''}`} onClick={() => onNavigate('add')}>
            <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            Add a Product
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
