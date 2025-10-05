import React, { useState } from 'react';
import './App.css';

function CreateTour() {
  const [activeNavItem, setActiveNavItem] = useState('tours');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVenues, setSelectedVenues] = useState([]);
  const [filters, setFilters] = useState({
    capacity: '',
    venueType: '',
    cityType: ''
  });

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '🔗' },
    { id: 'venues', label: 'Venues', icon: '🏢' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'reports', label: 'Reports', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const recommendedVenues = [
    {
      id: 1,
      name: 'The Paramount',
      location: 'Seattle, WA',
      capacity: '2,807',
      status: 'Available',
      image: '🎭',
      selected: false
    },
    {
      id: 2,
      name: 'House of Blues',
      location: 'Chicago, IL',
      capacity: '1,800',
      status: 'Available',
      image: '🎵',
      selected: false
    },
    {
      id: 3,
      name: 'The Fillmore',
      location: 'San Francisco, CA',
      capacity: '1,150',
      status: 'Available',
      image: '🎪',
      selected: false
    }
  ];

  const trendingLocations = [
    { city: 'London', x: 45, y: 35 },
    { city: 'Paris', x: 48, y: 40 },
    { city: 'Berlin', x: 52, y: 38 },
    { city: 'Rome', x: 50, y: 50 },
    { city: 'Madrid', x: 42, y: 45 },
    { city: 'Amsterdam', x: 48, y: 32 },
    { city: 'Vienna', x: 52, y: 42 },
    { city: 'Prague', x: 50, y: 40 }
  ];

  const handleNavClick = (itemId) => {
    setActiveNavItem(itemId);
    console.log('Navigation clicked:', itemId);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    console.log('Search query:', e.target.value);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
    console.log('Filter changed:', filterType, value);
  };

  const handleVenueSelect = (venueId) => {
    setSelectedVenues(prev => {
      if (prev.includes(venueId)) {
        return prev.filter(id => id !== venueId);
      } else {
        return [...prev, venueId];
      }
    });
    console.log('Venue selected:', venueId);
  };

  const handleAddSelectedToTour = () => {
    console.log('Add selected venues to tour:', selectedVenues);
    alert(`Adding ${selectedVenues.length} venues to tour`);
  };

  const handleMapPinClick = (city) => {
    console.log('Map pin clicked:', city);
    alert(`Selected location: ${city}`);
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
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
          <h2 className="dashboard-title">Create Tour</h2>
          <div className="header-actions">
            <div className="notification-bell">
              <span className="bell-icon">🔔</span>
            </div>
            <div className="profile-picture">
              <span className="profile-avatar">👤</span>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="search-filters-section">
          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search locations..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
          <div className="filters-container">
            <select
              className="filter-select"
              value={filters.capacity}
              onChange={(e) => handleFilterChange('capacity', e.target.value)}
            >
              <option value="">Venue Capacity</option>
              <option value="small">Small (500-1,000)</option>
              <option value="medium">Medium (1,000-3,000)</option>
              <option value="large">Large (3,000+)</option>
            </select>
            <select
              className="filter-select"
              value={filters.venueType}
              onChange={(e) => handleFilterChange('venueType', e.target.value)}
            >
              <option value="">Venue Type</option>
              <option value="theater">Theater</option>
              <option value="arena">Arena</option>
              <option value="club">Club</option>
              <option value="outdoor">Outdoor</option>
            </select>
            <select
              className="filter-select"
              value={filters.cityType}
              onChange={(e) => handleFilterChange('cityType', e.target.value)}
            >
              <option value="">City Type</option>
              <option value="major">Major City</option>
              <option value="secondary">Secondary Market</option>
              <option value="college">College Town</option>
            </select>
          </div>
        </div>

        {/* Trending Locations */}
        <div className="trending-section">
          <div className="section-header">
            <div>
              <h3 className="section-title">Trending Locations</h3>
              <p className="section-subtitle">Cities where your music is gaining traction</p>
            </div>
            <div className="map-controls">
              <button className="map-control-btn">+</button>
              <button className="map-control-btn">–</button>
            </div>
          </div>
          <div className="map-container">
            <div className="map-background">
              <div className="map-pins">
                {trendingLocations.map((location, index) => (
                  <button
                    key={index}
                    className="map-pin"
                    style={{
                      left: `${location.x}%`,
                      top: `${location.y}%`
                    }}
                    onClick={() => handleMapPinClick(location.city)}
                  >
                    📍
                  </button>
                ))}
              </div>
              <div className="map-labels">
                {trendingLocations.map((location, index) => (
                  <span
                    key={index}
                    className="map-label"
                    style={{
                      left: `${location.x}%`,
                      top: `${location.y + 3}%`
                    }}
                  >
                    {location.city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Venues */}
        <div className="venues-section">
          <div className="section-header">
            <div>
              <h3 className="section-title">Recommended Venues</h3>
              <p className="section-subtitle">Based on your audience and performance history</p>
            </div>
            <button 
              className="add-to-tour-btn"
              onClick={handleAddSelectedToTour}
              disabled={selectedVenues.length === 0}
            >
              Add Selected to Tour
            </button>
          </div>
          <div className="venues-grid">
            {recommendedVenues.map((venue) => (
              <div
                key={venue.id}
                className={`venue-card ${selectedVenues.includes(venue.id) ? 'selected' : ''}`}
                onClick={() => handleVenueSelect(venue.id)}
              >
                <div className="venue-image">{venue.image}</div>
                <div className="venue-content">
                  <h4 className="venue-name">{venue.name}</h4>
                  <p className="venue-location">{venue.location}</p>
                  <p className="venue-capacity">Capacity: {venue.capacity}</p>
                  <div className="venue-status">{venue.status}</div>
                </div>
                <div className="venue-checkbox">
                  {selectedVenues.includes(venue.id) && <span className="checkmark">✓</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTour;
