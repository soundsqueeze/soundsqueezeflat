import React, { useState } from 'react';
import './App.css';

function BookingProcessing() {
  const [activeNavItem, setActiveNavItem] = useState('tours');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '🧳' },
    { id: 'venues', label: 'Venues', icon: '📍' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'reports', label: 'Reports', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const bookingDetails = {
    venue: 'The Paramount',
    location: 'Seattle, WA',
    status: 'Pending Review',
    date: 'March 15, 2025',
    time: '7:00 PM',
    capacity: '2,807'
  };

  const handleNavClick = (itemId) => {
    setActiveNavItem(itemId);
    console.log('Navigation clicked:', itemId);
  };

  const handleViewAllRequests = () => {
    console.log('View all requests clicked');
    alert('Opening all booking requests');
  };

  const handleBackToHome = () => {
    console.log('Back to home clicked');
    alert('Navigating back to home');
  };

  return (
    <div className="dashboard-container">
      {/* Left Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h1 className="sidebar-brand">Sound Squeeze</h1>
        </div>
        <nav className="sidebar-nav">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeNavItem === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="dashboard-header">
          <h2 className="dashboard-title">Processing Your Booking Request</h2>
          <div className="header-actions">
            <div className="notification-bell">
              <span className="bell-icon">🔔</span>
            </div>
            <div className="profile-picture">
              <span className="profile-avatar">👤</span>
            </div>
          </div>
        </div>

        {/* Subtitle */}
        <p className="processing-subtitle">
          The venue team is reviewing your music and booking details
        </p>

        {/* Booking Details Card */}
        <div className="booking-card">
          <div className="booking-header">
            <div className="venue-info">
              <span className="venue-icon">📍</span>
              <div className="venue-details">
                <h3 className="venue-name">{bookingDetails.venue}</h3>
                <p className="venue-location">{bookingDetails.location}</p>
              </div>
            </div>
            <div className="status-tag pending">
              {bookingDetails.status}
            </div>
          </div>

          <div className="booking-details">
            <div className="detail-item">
              <span className="detail-label">Date:</span>
              <span className="detail-value">{bookingDetails.date}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Time:</span>
              <span className="detail-value">{bookingDetails.time}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Capacity:</span>
              <span className="detail-value">{bookingDetails.capacity}</span>
            </div>
          </div>
        </div>

        {/* Information Messages */}
        <div className="info-messages">
          <div className="info-message">
            <span className="info-icon">🕐</span>
            <span className="info-text">You'll receive a response within 24 hours</span>
          </div>
          <div className="info-message">
            <span className="info-icon">✉️</span>
            <span className="info-text">We'll notify you via email and in-app notification</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button className="view-requests-btn" onClick={handleViewAllRequests}>
            View All Requests
          </button>
          <button className="back-to-home-btn" onClick={handleBackToHome}>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingProcessing;
