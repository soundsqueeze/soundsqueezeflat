import React, { useState } from 'react';
import './App.css';

function TrackRequest() {
  const [activeNavItem, setActiveNavItem] = useState('venues');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '📍' },
    { id: 'venues', label: 'Venues', icon: '📍' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'reports', label: 'Reports', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const statusTimeline = [
    {
      stage: 'Request Submitted',
      date: 'March 1, 2025 • 10:30 AM',
      icon: '✈️',
      completed: true
    },
    {
      stage: 'Under Review',
      date: 'Awaiting venue response',
      icon: '👁️',
      completed: false,
      current: true
    },
    {
      stage: 'Contract',
      date: 'Pending',
      icon: '📄',
      completed: false
    }
  ];

  const venueRequirements = [
    {
      requirement: 'Technical specifications submitted',
      status: 'completed',
      icon: '✅'
    },
    {
      requirement: 'Insurance documentation provided',
      status: 'completed',
      icon: '✅'
    },
    {
      requirement: 'Pending: Stage plot approval',
      status: 'pending',
      icon: '🕐'
    }
  ];

  const handleNavClick = (itemId) => {
    setActiveNavItem(itemId);
    console.log('Navigation clicked:', itemId);
  };

  const handleMessageVenue = () => {
    console.log('Message venue clicked');
    alert('Opening venue messaging');
  };

  const handleCancelRequest = () => {
    console.log('Cancel request clicked');
    alert('Cancelling booking request');
  };

  const handleCheckStatus = () => {
    console.log('Check status clicked');
    alert('Checking request status');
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
          <h2 className="dashboard-title">Track Request</h2>
          <div className="header-actions">
            <div className="notification-bell">
              <span className="bell-icon">🔔</span>
            </div>
            <div className="profile-picture">
              <span className="profile-avatar">👤</span>
            </div>
          </div>
        </div>

        {/* Track Request Card */}
        <div className="track-request-card">
          <div className="request-header">
            <div className="venue-info">
              <h3 className="venue-name">The Paramount</h3>
              <p className="venue-location">Seattle, WA • March 15, 2025</p>
            </div>
            <div className="request-meta">
              <span className="status-tag pending">Pending Review</span>
              <span className="request-id">Request ID #PAR-2025-0315</span>
            </div>
          </div>

          {/* Status Timeline */}
          <div className="status-timeline">
            {statusTimeline.map((item, index) => (
              <div key={index} className={`timeline-item ${item.completed ? 'completed' : ''} ${item.current ? 'current' : ''}`}>
                <div className="timeline-icon">
                  <span className="stage-icon">{item.icon}</span>
                </div>
                <div className="timeline-content">
                  <h4 className="stage-title">{item.stage}</h4>
                  <p className="stage-date">{item.date}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Key Metrics */}
          <div className="key-metrics">
            <div className="metric-item">
              <span className="metric-label">Venue Capacity</span>
              <span className="metric-value">2,807</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Revenue Split</span>
              <span className="metric-value">80/20</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Guarantee</span>
              <span className="metric-value">$5,000</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button className="message-btn" onClick={handleMessageVenue}>
              <span className="btn-icon">💬</span>
              Message Venue
            </button>
            <button className="cancel-btn" onClick={handleCancelRequest}>
              Cancel Request
            </button>
            <button className="check-status-btn" onClick={handleCheckStatus}>
              <span className="btn-icon">🔄</span>
              Check Status
            </button>
          </div>
        </div>

        {/* Bottom Sections */}
        <div className="bottom-sections">
          {/* Venue Requirements */}
          <div className="venue-requirements-card">
            <h4 className="card-title">Venue Requirements</h4>
            <div className="requirements-list">
              {venueRequirements.map((req, index) => (
                <div key={index} className={`requirement-item ${req.status}`}>
                  <span className="requirement-icon">{req.icon}</span>
                  <span className="requirement-text">{req.requirement}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Request Notes */}
          <div className="request-notes-card">
            <h4 className="card-title">Request Notes</h4>
            <p className="notes-content">
              Requested early load-in at 2PM. Additional backline requirements submitted. 
              Pending response from venue technical director.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrackRequest;
