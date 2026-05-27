import React from 'react';
import './Home.css'; // Dedicated separate styles file integration for Home

export default function Home() {
  return (
    <div className="home-page-container">
      {/* SECTION 1: Premium Hero Banner */}
      <header className="hero-banner-section">
        <div className="hero-content-wrapper">
          <h1 className="hero-primary-heading">
            Next-Gen Tech Gadgets <br />
            <span className="hero-gradient-text">Delivered To Your Door</span>
          </h1>
          <p className="hero-supporting-text">
            Experience performance Redefined. Explore our unique range of hardware, 
            optimized for speed, durability, and modern engineering standards.
          </p>
          <div className="hero-action-buttons">
            <button className="primary-cta-btn">Explore Products</button>
            <button className="secondary-cta-btn">Learn More</button>
          </div>
        </div>
      </header>

      {/* SECTION 2: Why Choose Us / Features Grid */}
      <section className="store-features-section">
        <div className="section-header-center">
          <h2 className="section-main-title">Why Shop With Us?</h2>
          <p className="section-subtitle">We build values through solid services and high industry product quality.</p>
        </div>

        <div className="features-card-grid-wrapper">
          <div className="feature-item-card">
            <div className="feature-icon-wrapper">🚀</div>
            <h3 className="feature-card-title">Lightning Fast Delivery</h3>
            <p className="feature-card-description">
              Get your premium electronics shipped and delivered within 24-48 hours locally.
            </p>
          </div>

          <div className="feature-item-card">
            <div className="feature-icon-wrapper">🛡️</div>
            <h3 className="feature-card-title">Secured Checkout</h3>
            <p className="feature-card-description">
              100% encrypted safe financial transactions integrated with robust banking networks.
            </p>
          </div>

          <div className="feature-item-card">
            <div className="feature-icon-wrapper">⚡</div>
            <h3 className="feature-card-title">Go-Backend Powered</h3>
            <p className="feature-card-description">
              Blazing fast server response latency speeds powered by highly efficient compiled Go architectures.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}