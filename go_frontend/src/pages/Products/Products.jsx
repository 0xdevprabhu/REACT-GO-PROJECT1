import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Axios implementation for network gateway pipeline requests
import './Products.css';

export default function Products() {
  // Active hooks states for handling live API transactions streams
  const [liveInventory, setLiveInventory] = useState([]);
  const [systemLoading, setSystemLoading] = useState(true);
  const [networkError, setNetworkError] = useState(null);

  useEffect(() => {
    // Dynamic fetching from high performance Go REST endpoint engine
    axios.get('http://localhost:8080/api/products')
      .then((response) => {
        setLiveInventory(response.data);
        setSystemLoading(false);
      })
      .catch((error) => {
        console.error("API link network context validation failure structural logs:", error);
        setNetworkError("Failed to parse inventory records streams from Go core engine architecture.");
        setSystemLoading(false);
      });
  }, []);

  // UI state layout loaders handling bindings without inline styles
  if (systemLoading) {
    return (
      <div className="products-page-container">
        <div className="inventory-loading-status-message">
          Connecting Core Network Pipelines... Loading Database Matrix...
        </div>
      </div>
    );
  }

  if (networkError) {
    return (
      <div className="products-page-container">
        <div className="inventory-failure-status-block">
          {networkError}
        </div>
      </div>
    );
  }

  return (
    <div className="products-page-container">
      {/* Top Inventory Banner Heading */}
      <header className="inventory-header-banner">
        <h1 className="inventory-main-heading">Hardware Engineering Inventory</h1>
        <p className="inventory-supporting-subtext">
          Explore production grade hardware components parsed dynamically via your compiled concurrent Go engine 
          architecture streaming from PostgreSQL database nodes seamlessly.
        </p>
      </header>

      {liveInventory.length === 0 ? (
        <div className="inventory-empty-records-fallback">
          No active hardware components verified inside relational layers.
        </div>
      ) : (
        /* Main Dynamic Grid Showcase Container */
        <section className="inventory-grid-showcase">
          {liveInventory.map((item) => (
            <div key={item.id} className="inventory-item-card">
              
              {/* Top Row Category Badge */}
              <div className="card-top-header-row">
                <span className="inventory-category-tag">{item.tag}</span>
                <span className={`inventory-stock-indicator ${item.stock === 0 ? 'out-of-stock-color' : 'in-stock-color'}`}>
                  {item.stock === 0 ? 'Out of Stock' : `${item.stock} Available`}
                </span>
              </div>

              {/* Title and Descriptions */}
              <h3 className="inventory-item-title">{item.title}</h3>
              <p className="inventory-item-brief-desc">{item.desc}</p>

              {/* Purchase Row Containing Pricing Information */}
              <div className="card-footer-checkout-row">
                <div className="price-tag-wrapper">
                  <span className="price-currency-amount">{item.price}</span>
                </div>
                <button 
                  className="add-to-cart-action-btn"
                  disabled={item.stock === 0}
                >
                  {item.stock === 0 ? 'Unavailable' : 'Purchase Item'}
                </button>
              </div>

            </div>
          ))}
        </section>
      )}
    </div>
  );
}