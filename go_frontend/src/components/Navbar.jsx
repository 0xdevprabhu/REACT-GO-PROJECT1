import React, { useState } from 'react';
import './Navbar.css'; // Dedicated separate styles file integration

export default function Navbar({ setPage }) {
  // Mobile responsive view-la menu active state handle panna tracking hook
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (pageName) => {
    setPage(pageName);
    setIsMenuOpen(false); // Mobile toggle-la link-ah click panna odane menu-va close panrom
  };

  return (
    <nav className="site-header-navigation">
      <div className="navigation-brand-container">
        <span className="brand-logo-text">MyBrand <span className="brand-accent-dot">Store</span></span>
      </div>

      {/* Mobile devices-ku mattum theriyura Hamburger Toggle Button */}
      <button 
        className={`mobile-menu-toggle-btn ${isMenuOpen ? 'toggle-btn-active' : ''}`}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle navigation menu"
      >
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
        <span className="hamburger-line"></span>
      </button>

      {/* Dynamic visibility control using conditional string class bindings */}
      <div className={`navigation-links-wrapper ${isMenuOpen ? 'mobile-menu-expanded' : ''}`}>
        <button 
          className="navigation-action-link" 
          onClick={() => handleNavClick('home')}
        >
          Home
        </button>
        <button 
          className="navigation-action-link" 
          onClick={() => handleNavClick('about')}
        >
          About
        </button>
        <button 
          className="navigation-action-link link-highlight-badge" 
          onClick={() => handleNavClick('products')}
        >
          Products
        </button>
        <button 
          className="navigation-action-link" 
          onClick={() => handleNavClick('contact')}
        >
          Contact
        </button>
      </div>
    </nav>
  );
}