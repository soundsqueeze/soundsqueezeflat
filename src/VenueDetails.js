import React, { useState } from 'react';
import './App.css';

function VenueDetails() {
  const [activeNavItem, setActiveNavItem] = useState('tours');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '🔗' },
    { id: 'venues', label: 'Venues', icon: '🏢' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'reports', label: 'Reports', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const technicalSpecs = [
    { icon: '🎵', label: 'Full PA System' },
    { icon: '💡', label: 'Professional Lighting' },
    { icon: '↕️', label: 'Stage: 40\' x 30\'' }
  ];

  const amenities = [
    { icon: '👤', label: 'Green Room' },
    { icon: '🚚', label: 'Loading Dock' },
    { icon: '📦', label: 'Storage Space' }
  ];

  const recentActs = [
    { name: 'A', avatar: 'A' },
    { name: 'B', avatar: 'B' },
    { name: 'C', avatar: 'C' }
  ];

  const contractTerms = [
    { label: 'Revenue Split', value: '80/20 Artist/Venue' },
    { label: 'Minimum Guarantee', value: '$5,000' },
    { label: 'Merch Split', value: '90/10 Artist/Venue' }
  ];

  const performanceMetrics = [
    { label: 'Local Monthly Listeners', value: '245K' },
    { label: 'Previous Venue Sellouts', value: '8/10' }
  ];

  const handleNavClick = (itemId) => {
    setActiveNavItem(itemId);
    console.log('Navigation clicked:', itemId);
  };

  const handleBack = () => {
    console.log('Back clicked');
    alert('Navigate back to venue list');
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    console.log('Date selected:', e.target.value);
  };

  const handleTimeSlotChange = (e) => {
    setSelectedTimeSlot(e.target.value);
    console.log('Time slot selected:', e.target.value);
  };

  const handleAcceptAndBook = () => {
    console.log('Accept and book venue');
    alert('Venue booking confirmed!');
  };

  const handleNegotiateTerms = () => {
    console.log('Negotiate terms');
    alert('Opening negotiation interface');
  };

  const handleContactVenueManager = (method) => {
    console.log('Contact venue manager:', method);
    alert(`Contacting Sarah Anderson via ${method}`);
  };

  const handleViewContract = () => {
    console.log('View full contract terms');
    alert('Opening full contract terms');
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
        <div className="venue-header">
          <button className="back-btn" onClick={handleBack}>
            ←
          </button>
          <h2 className="venue-title">The Paramount</h2>
          <div className="header-actions">
            <div className="notification-bell">
              <span className="bell-icon">🔔</span>
            </div>
            <div className="profile-picture">
              <span className="profile-avatar">👤</span>
            </div>
          </div>
        </div>

        {/* Venue Image */}
        <div className="venue-image-container">
          <div className="venue-image">
            <div className="stage-image">🎭</div>
          </div>
          <div className="venue-info-bar">
            <div className="availability-tag">Available</div>
            <div className="capacity-info">
              <span className="capacity-icon">👥</span>
              <span className="capacity-text">2,807 Capacity</span>
            </div>
          </div>
        </div>

        {/* Venue Information */}
        <div className="venue-info-grid">
          <div className="venue-details">
            {/* About Section */}
            <div className="info-section">
              <h3 className="section-title">About The Venue</h3>
              <p className="venue-description">
                The Paramount Theatre is a historic performing arts venue in Seattle, Washington. 
                Known for its stunning architecture and exceptional acoustics, it hosts a variety 
                of performances from concerts to theatrical productions.
              </p>
            </div>

            {/* Technical Specs */}
            <div className="info-section">
              <h3 className="section-title">Technical Specs</h3>
              <div className="specs-list">
                {technicalSpecs.map((spec, index) => (
                  <div key={index} className="spec-item">
                    <span className="spec-icon">{spec.icon}</span>
                    <span className="spec-label">{spec.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="info-section">
              <h3 className="section-title">Amenities</h3>
              <div className="amenities-list">
                {amenities.map((amenity, index) => (
                  <div key={index} className="amenity-item">
                    <span className="amenity-icon">{amenity.icon}</span>
                    <span className="amenity-label">{amenity.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Acts */}
            <div className="info-section">
              <h3 className="section-title">Recent Acts</h3>
              <div className="recent-acts">
                {recentActs.map((act, index) => (
                  <div key={index} className="act-avatar">
                    {act.avatar}
                  </div>
                ))}
                <div className="more-acts">+12</div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Booking Details */}
          <div className="booking-sidebar">
            {/* Artist Preview */}
            <div className="booking-section">
              <h3 className="section-title">Artist Preview</h3>
              <div className="artist-stats">
                <div className="top-track">
                  <div className="track-info">
                    <span className="track-icon">🎵</span>
                    <span className="track-name">Summer Nights</span>
                    <span className="play-icon">▶️</span>
                  </div>
                  <div className="stream-count">3.5M streams</div>
                </div>
                <div className="stat-item">
                  <div className="stat-label">Monthly Listeners</div>
                  <div className="stat-value">1.2M</div>
                </div>
                <div className="stat-item">
                  <div className="stat-label">Engagement Rate</div>
                  <div className="stat-value">8.4%</div>
                </div>
              </div>
            </div>

            {/* Date and Time Selection */}
            <div className="booking-section">
              <div className="date-time-selection">
                <div className="date-input-group">
                  <label className="input-label">Date</label>
                  <input
                    type="text"
                    className="date-input"
                    placeholder="mm/dd/yyyy"
                    value={selectedDate}
                    onChange={handleDateChange}
                  />
                  <span className="calendar-icon">📅</span>
                </div>
                <div className="time-slot-group">
                  <label className="input-label">Time Slot</label>
                  <select
                    className="time-slot-select"
                    value={selectedTimeSlot}
                    onChange={handleTimeSlotChange}
                  >
                    <option value="">Select Time Slot</option>
                    <option value="evening">Evening (7:00 PM - 11:00 PM)</option>
                    <option value="late">Late Night (9:00 PM - 1:00 AM)</option>
                    <option value="matinee">Matinee (2:00 PM - 6:00 PM)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Smart Contract Terms */}
            <div className="booking-section">
              <div className="contract-header">
                <h3 className="section-title">Smart Contract Terms</h3>
                <div className="match-probability">High Probability Match</div>
              </div>
              <div className="contract-terms">
                {contractTerms.map((term, index) => (
                  <div key={index} className="contract-term">
                    <span className="term-label">{term.label}</span>
                    <span className="term-value">{term.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="booking-section">
              <div className="metrics-header">
                <h3 className="section-title">Performance Metrics</h3>
                <span className="checkmark-icon">✓</span>
              </div>
              <div className="performance-metrics">
                {performanceMetrics.map((metric, index) => (
                  <div key={index} className="metric-item">
                    <span className="metric-label">{metric.label}</span>
                    <span className="metric-value">{metric.value}</span>
                  </div>
                ))}
                <button className="view-contract-btn" onClick={handleViewContract}>
                  <span className="eye-icon">👁️</span>
                  View Full Contract Terms
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button className="accept-book-btn" onClick={handleAcceptAndBook}>
                Accept & Book Venue
              </button>
              <button className="negotiate-btn" onClick={handleNegotiateTerms}>
                Negotiate Terms
              </button>
            </div>

            {/* Venue Manager */}
            <div className="booking-section">
              <h3 className="section-title">Venue Manager</h3>
              <div className="venue-manager">
                <div className="manager-avatar">SA</div>
                <div className="manager-info">
                  <div className="manager-name">Sarah Anderson</div>
                  <div className="response-time">Typically responds in 24h</div>
                </div>
                <div className="contact-buttons">
                  <button 
                    className="contact-btn"
                    onClick={() => handleContactVenueManager('message')}
                  >
                    💬
                  </button>
                  <button 
                    className="contact-btn"
                    onClick={() => handleContactVenueManager('call')}
                  >
                    📞
                  </button>
                  <button 
                    className="contact-btn"
                    onClick={() => handleContactVenueManager('email')}
                  >
                    ✉️
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VenueDetails;
