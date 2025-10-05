import React, { useState } from 'react';
import './App.css';

function BookingRequestFeedback() {
  const [activeNavItem, setActiveNavItem] = useState('venues');
  const [activeFilter, setActiveFilter] = useState('all');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '🌍' },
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

  const feedbackReasons = [
    'Date requested is already booked',
    'Venue capacity doesn\'t align with projected attendance',
    'Genre mismatch with venue\'s typical programming'
  ];

  const alternativeVenues = [
    {
      id: 1,
      name: 'The Crocodile',
      location: 'Seattle, WA',
      image: '🐊'
    },
    {
      id: 2,
      name: 'Chop Suey',
      location: 'Seattle, WA',
      image: '🥢'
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

  const handleSendRequest = (venueId) => {
    console.log('Send request clicked for venue:', venueId);
    alert(`Sending request to venue ${venueId}`);
  };

  const handleBackToRequests = () => {
    console.log('Back to requests clicked');
    alert('Returning to booking requests');
  };

  const handleArchiveRequest = () => {
    console.log('Archive request clicked');
    alert('Archiving declined request');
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
              <span className="profile-avatar">👩‍🦰</span>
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

        {/* Request Details */}
        <div className="request-details-card">
          <div className="venue-info">
            <div className="venue-image">
              <span className="venue-image-placeholder">🎭</span>
            </div>
            <div className="venue-details">
              <h3 className="venue-name">Neumos</h3>
              <p className="venue-location">Seattle, WA • March 20, 2025</p>
            </div>
            <span className="status-tag declined">Declined</span>
          </div>
        </div>

        {/* Venue Feedback Section */}
        <div className="venue-feedback-section">
          <h3 className="section-title">Venue Feedback</h3>
          <p className="feedback-intro">
            Unfortunately, we are unable to accommodate your request for the following reasons:
          </p>
          <ul className="feedback-reasons">
            {feedbackReasons.map((reason, index) => (
              <li key={index} className="reason-item">
                {reason}
              </li>
            ))}
          </ul>
        </div>

        {/* Alternative Suggestions Section */}
        <div className="alternative-suggestions-section">
          <h3 className="section-title">Alternative Suggestions</h3>
          <div className="alternative-venues">
            {alternativeVenues.map((venue) => (
              <div key={venue.id} className="alternative-venue-card">
                <div className="venue-image">
                  <span className="venue-image-placeholder">{venue.image}</span>
                </div>
                <div className="venue-info">
                  <h4 className="venue-name">{venue.name}</h4>
                  <p className="venue-location">{venue.location}</p>
                </div>
                <button 
                  className="send-request-btn"
                  onClick={() => handleSendRequest(venue.id)}
                >
                  Send Request
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="bottom-actions">
          <button className="back-btn" onClick={handleBackToRequests}>
            <span className="back-icon">←</span>
            Back to Requests
          </button>
          <button className="archive-btn" onClick={handleArchiveRequest}>
            Archive Request
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingRequestFeedback;
