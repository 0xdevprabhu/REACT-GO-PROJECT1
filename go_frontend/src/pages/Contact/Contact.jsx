import React, { useState } from 'react';
import axios from 'axios'; // ✅ FIX 1: Imported Axios configuration module for network requests
import './Contact.css';

export default function Contact() {
  // Input parameters fields-ah track panna React State config
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    clientMessage: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Network transaction loading state checks validation tracking states hooks
  const [submissionStatus, setSubmissionStatus] = useState({
    loading: false,
    successMessage: '',
    errorMessage: ''
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Server payload transaction state initialize panrom
    setSubmissionStatus({ loading: true, successMessage: '', errorMessage: '' });

    // Axios client configuration executing dynamic POST transmission streams to Go engine
    axios.post('http://localhost:8080/api/contact', formData)
      .then((response) => {
        setSubmissionStatus({
          loading: false,
          successMessage: '✅ Success master! Message transmitted and sent successfully!',
          errorMessage: ''
        });
        
        // Success-ana pinadi form inputs metrics container structure parameters empty panrom
        setFormData({ clientName: '', clientEmail: '', clientMessage: '' });
      })
      .catch((error) => {
        console.error("Contact API data network stream error connection breakdown:", error);
        setSubmissionStatus({
          loading: false,
          successMessage: '',
          errorMessage: '❌ Network Failure! Mail database server transmission limits crashed.'
        });
      });
  };

  return (
    <div className="contact-page-container">
      <div className="contact-layout-split-wrapper">
        
        {/* COLUMN 1: Visual Metadata / Info Panel */}
        <div className="contact-details-info-panel">
          <span className="contact-badge-indicator">GET IN TOUCH</span>
          <h1 className="contact-panel-main-heading">Let's Connect and Optimize</h1>
          <p className="contact-panel-brief-desc">
            Have queries regarding hardware delivery pipelines, custom enterprise specifications, 
            or server performance tracking parameters? Drop us a node transmission payload.
          </p>

          <div className="contact-meta-communication-rows">
            <div className="meta-communication-item">
              <span className="meta-communication-icon">🏢</span>
              <div>
                <h4 className="meta-communication-title">Tech Node HQ</h4>
                <p className="meta-communication-text">Sivakasi, Tamil Nadu, India</p>
              </div>
            </div>

            <div className="meta-communication-item">
              <span className="meta-communication-icon">✉️</span>
              <div>
                <h4 className="meta-communication-title">Secure Endpoint</h4>
                <p className="meta-communication-text">support@mybrandstore.internal</p>
              </div>
            </div>
          </div>
        </div>

        {/* COLUMN 2: Operational Input Form Panel */}
        <div className="contact-input-form-panel">
          <form className="contact-interactive-form" onSubmit={handleFormSubmit}>
            
            {/* ✅ FIX 2: Added dynamic runtime notifications feedback banners mappings */}
            {submissionStatus.successMessage && (
              <div className="contact-success-notification-alert">
                {submissionStatus.successMessage}
              </div>
            )}

            {submissionStatus.errorMessage && (
              <div className="contact-error-notification-alert">
                {submissionStatus.errorMessage}
              </div>
            )}

            <div className="form-input-field-group">
              <label className="form-element-label" htmlFor="clientName">Full Name</label>
              <input 
                type="text"
                id="clientName"
                name="clientName"
                className="form-text-input-control"
                placeholder="Prabhu Palanivel"
                required
                disabled={submissionStatus.loading}
                value={formData.clientName}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-input-field-group">
              <label className="form-element-label" htmlFor="clientEmail">Email Endpoint</label>
              <input 
                type="email"
                id="clientEmail"
                name="clientEmail"
                className="form-text-input-control"
                placeholder="prabhu@example.com"
                required
                disabled={submissionStatus.loading}
                value={formData.clientEmail}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-input-field-group">
              <label className="form-element-label" htmlFor="clientMessage">Payload Transmission Message</label>
              <textarea 
                id="clientMessage"
                name="clientMessage"
                className="form-textarea-input-control"
                placeholder="Write your custom enterprise technical specifications or system feedback message here..."
                rows="5"
                required
                disabled={submissionStatus.loading}
                value={formData.clientMessage}
                onChange={handleInputChange}
              ></textarea>
            </div>

            {/* ✅ FIX 3: Dynamic button text loader configuration added */}
            <button 
              type="submit" 
              className="form-submit-action-btn"
              disabled={submissionStatus.loading}
            >
              {submissionStatus.loading ? 'Transmitting Node Content...' : 'Dispatch Message Node'}
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}