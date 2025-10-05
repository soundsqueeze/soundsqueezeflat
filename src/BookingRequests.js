import React, { useState } from 'react';
import './App.css';

function BookingRequests() {
  const [activeNavItem, setActiveNavItem] = useState('venues');
  const [activeFilter, setActiveFilter] = useState('all');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '🔗' },
    { id: 'venues', label: 'Venues', icon: '📍' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'reports', label: 'Reports', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const filterTabs = [
    { id: 'all', label: 'All' },
    { id: 'pending', label: 'Pending' },
    { id: 'accepted', label: 'Accepted' },
    { id: 'declined', label: 'Declined' }
  ];

  const bookingRequests = [
    {
      id: 1,
      venueName: 'The Paramount',
      location: 'Seattle, WA • March 15, 2025',
      capacity: '2,807',
      offer: '80/20 Split',
      guarantee: '$5,000',
      status: 'Pending Review',
      statusType: 'warning',
      actionButton: 'Track Request →'
    },
    {
      id: 2,
      venueName: 'The Showbox',
      location: 'Seattle, WA • March 18, 2025',
      capacity: '1,100',
      offer: '75/25 Split',
      guarantee: '$3,500',
      status: 'Accepted',
      statusType: 'success',
      actionButton: 'View Details →'
    },
    {
      id: 3,
      venueName: 'Neumos',
      location: 'Seattle, WA • March 20, 2025',
      capacity: '650',
      offer: '70/30 Split',
      guarantee: '$2,000',
      status: 'Declined',
      statusType: 'error',
      actionButton: 'View Feedback →'
    }
  ];

  const handleNavClick = (itemId) => {
    setActiveNavItem(itemId);
    console.log('Navigation clicked:', itemId);
  };

  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId);
    console.log('Filter clicked:', filterId);
  };

  const handleActionClick = (requestId, action) => {
    console.log('Action clicked for request:', requestId, action);
    alert(`${action} for request ${requestId}`);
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
          <h2 className="dashboard-title">Booking Requests</h2>
          <div className="header-actions">
            <div className="notification-bell">
              <span className="bell-icon">🔔</span>
            </div>
            <div className="profile-picture">
              <span className="profile-avatar">👤</span>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              className={`filter-tab ${activeFilter === tab.id ? 'active' : ''}`}
              onClick={() => handleFilterClick(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Booking Request Cards */}
        <div className="booking-requests-list">
          {bookingRequests.map((request) => (
            <div key={request.id} className="booking-request-card">
              <div className="request-content">
                <div className="venue-info">
                  <div className="venue-header">
                    <span className="venue-icon">🏢</span>
                    <h3 className="venue-name">{request.venueName}</h3>
                  </div>
                  <p className="venue-location">{request.location}</p>
                </div>

                <div className="booking-details">
                  <div className="detail-item">
                    <span className="detail-label">Capacity</span>
                    <span className="detail-value">{request.capacity}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Offer</span>
                    <span className="detail-value highlight">{request.offer}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Guarantee</span>
                    <span className="detail-value highlight">{request.guarantee}</span>
                  </div>
                </div>
              </div>

              <div className="request-actions">
                <span className={`status-tag ${request.statusType}`}>
                  {request.status}
                </span>
                <button 
                  className="action-button"
                  onClick={() => handleActionClick(request.id, request.actionButton)}
                >
                  {request.actionButton}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BookingRequests;
