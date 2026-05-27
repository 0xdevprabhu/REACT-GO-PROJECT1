import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Products from './pages/Products/Products';
import Contact from './pages/Contact/Contact';
import './App.css'; // Global App routing alignment stylesheet integration

export default function App() {
  // Navigation active screen flow tracker hook configuration
  const [activeRoutePage, setActiveRoutePage] = useState('home');

  // Multi-page routing conditional switcher machine logic
  const renderSelectedActiveView = () => {
    switch (activeRoutePage) {
      case 'home':
        return <Home />;
      case 'about':
        return <About />;
      case 'products':
        return <Products />;
      case 'contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="app-root-structural-wrapper">
      {/* Persistent top common application navigation components header bar */}
      <Navbar setPage={setActiveRoutePage} />
      
      {/* Unified dynamic content container page viewport wrapper */}
      <main className="main-content-viewport-body">
        {renderSelectedActiveView()}
      </main>
    </div>
  );
}