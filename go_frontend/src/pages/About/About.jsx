import React from 'react';
import './About.css'; // Dedicated separate styles file integration for About

export default function About() {
  return (
    <div className="about-page-container">
      {/* SECTION 1: Core Story / Intro */}
      <section className="about-intro-section">
        <div className="about-content-max-width">
          <span className="about-section-tag">OUR MISSION</span>
          <h1 className="about-primary-title">Engineering The Future Of E-Commerce Hardware</h1>
          <p className="about-paragraph-text">
            We started with a simple vision: to bridge the gap between high-performance computing hardware 
            and everyday consumers. Our platform isn't just an interface; it's a finely-tuned engine 
            built to deliver seamless digital transactions at scale.
          </p>
        </div>
      </section>

      {/* SECTION 2: Dynamic Core Metrics Grid */}
      <section className="company-metrics-grid-section">
        <div className="metric-data-card">
          <h2 className="metric-highlight-number">99.9%</h2>
          <p className="metric-label-text">Server Uptime Guaranteed</p>
        </div>
        <div className="metric-data-card">
          <h2 className="metric-highlight-number">15ms</h2>
          <p className="metric-label-text">Average Response Latency</p>
        </div>
        <div className="metric-data-card">
          <h2 className="metric-highlight-number">50K+</h2>
          <p className="metric-label-text">Products Dispatched Globally</p>
        </div>
      </section>

      {/* SECTION 3: Robust Tech Stack Matrix Showcase */}
      <section className="tech-architecture-showcase">
        <div className="architecture-header">
          <h2 className="architecture-title">Our Robust Tech Architecture</h2>
          <p className="architecture-subtitle">We leverage highly optimized compiled languages and databases for extreme reliability.</p>
        </div>

        <div className="tech-stack-cards-row">
          <div className="tech-node-card react-brand-border">
            <div className="tech-badge react-badge-color">Frontend</div>
            <h3 className="tech-node-name">React Ecosystem</h3>
            <p className="tech-node-description">
              Component-driven declarative architectures providing smooth responsive navigation experiences for users.
            </p>
          </div>

          <div className="tech-node-card go-brand-border">
            <div className="tech-badge go-badge-color">Backend</div>
            <h3 className="tech-node-name">Go Language (Golang)</h3>
            <p className="tech-node-description">
              Compiled concurrent microservice routines designed to process extensive heavy customer payloads with minimal resource usage.
            </p>
          </div>

          <div className="tech-node-card postgres-brand-border">
            <div className="tech-badge postgres-badge-color">Database</div>
            <h3 className="tech-node-name">PostgreSQL Engine</h3>
            <p className="tech-node-description">
              Acid-compliant structured database architectures guaranteeing absolute relational transactional data stability.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}