import React, { useState } from 'react';
import './App.css';

function BookingConfirmed() {
  const [activeNavItem, setActiveNavItem] = useState('venues');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '🌍' },
    { id: 'venues', label: 'Venues', icon: '📍' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'reports', label: 'Reports', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const nextSteps = [
    {
      title: 'Schedule Load-in',
      description: 'Coordinate with venue staff for equipment load-in and soundcheck times.',
      icon: '📅'
    },
    {
      title: 'Review Tech Specs',
      description: 'Check venue\'s technical specifications and equipment list.',
      icon: '🚚'
    },
    {
      title: 'Set Up Ticketing',
      description: 'Configure ticket tiers and start pre-sale arrangements.',
      icon: '🎫'
    }
  ];

  const handleNavClick = (itemId) => {
    setActiveNavItem(itemId);
    console.log('Navigation clicked:', itemId);
  };

  const handleDownloadContract = () => {
    console.log('Download contract clicked');
    alert('Downloading contract document');
  };

  const handleMessageVenue = () => {
    console.log('Message venue clicked');
    alert('Opening venue messaging');
  };

  const handleAddToTourSchedule = () => {
    console.log('Add to tour schedule clicked');
    alert('Adding booking to tour schedule');
  };

  const handleNextStepClick = (stepTitle) => {
    console.log('Next step clicked:', stepTitle);
    alert(`Opening ${stepTitle}`);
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
          <h2 className="dashboard-title">Booking Confirmed</h2>
          <div className="header-actions">
            <div className="notification-bell">
              <span className="bell-icon">🔔</span>
            </div>
            <div className="profile-picture">
              <span className="profile-avatar">👤</span>
            </div>
          </div>
        </div>

        {/* Booking Details Card */}
        <div className="booking-confirmed-card">
          <div className="booking-header">
            <div className="status-badge confirmed">Confirmed</div>
            <div className="contract-id">Contract ID #SB25031801</div>
          </div>

          <div className="venue-details">
            <div className="venue-image">
              <span className="venue-image-placeholder">🎭</span>
            </div>
            <div className="venue-info">
              <h3 className="venue-name">The Showbox</h3>
              <p className="venue-location">Seattle, WA • March 18, 2025</p>
            </div>
          </div>

          <div className="booking-metrics">
            <div className="metric-row">
              <div className="metric-item">
                <span className="metric-label">Venue Capacity</span>
                <span className="metric-value">1,100</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Revenue Split</span>
                <span className="metric-value">75/25</span>
              </div>
            </div>
            <div className="metric-row">
              <div className="metric-item">
                <span className="metric-label">Guarantee</span>
                <span className="metric-value">$3,500</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Load-in Time</span>
                <span className="metric-value">4:00 PM</span>
              </div>
            </div>
          </div>

          <div className="booking-actions">
            <button className="download-contract-btn" onClick={handleDownloadContract}>
              <span className="btn-icon">⬇️</span>
              Download Contract
            </button>
            <button className="message-venue-btn" onClick={handleMessageVenue}>
              <span className="btn-icon">💬</span>
              Message Venue
            </button>
            <button className="add-to-schedule-btn" onClick={handleAddToTourSchedule}>
              Add to Tour Schedule
            </button>
          </div>
        </div>

        {/* Next Steps Section */}
        <div className="next-steps-section">
          <h3 className="section-title">Next Steps</h3>
          <div className="next-steps-grid">
            {nextSteps.map((step, index) => (
              <div 
                key={index} 
                className="next-step-card"
                onClick={() => handleNextStepClick(step.title)}
              >
                <div className="step-icon">{step.icon}</div>
                <div className="step-content">
                  <h4 className="step-title">{step.title}</h4>
                  <p className="step-description">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmed;
