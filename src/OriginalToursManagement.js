import React, { useState } from 'react';
import './App.css';

function OriginalToursManagement() {
  const [activeNavItem, setActiveNavItem] = useState('tours');
  const [activeTourTab, setActiveTourTab] = useState('all');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '🧳' },
    { id: 'venues', label: 'Venues', icon: '📍' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'reports', label: 'Reports', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const tourStats = [
    {
      title: 'Upcoming Shows',
      value: '12',
      subtitle: 'Next 3 months',
      icon: '📅'
    },
    {
      title: 'Past Shows',
      value: '45',
      subtitle: 'Last 12 months',
      icon: '🔄'
    },
    {
      title: 'Pending Shows',
      value: '8',
      subtitle: 'Awaiting confirmation',
      icon: '🕐'
    },
    {
      title: 'Revenue',
      value: '$1.2M',
      subtitle: 'Total earnings',
      icon: '$'
    }
  ];

  const tourTabs = [
    { id: 'all', label: 'All Tours' },
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'past', label: 'Past' },
    { id: 'pending', label: 'Pending' }
  ];

  const tours = [
    {
      id: 1,
      name: 'Summer Stadium Tour 2025',
      details: '15 venues • Jun 15 - Aug 30, 2025',
      status: 'On Track',
      statusType: 'success',
      icon: '🎵'
    },
    {
      id: 2,
      name: 'West Coast Club Tour',
      details: '8 venues • Mar 10 - Apr 5, 2025',
      status: 'Planning',
      statusType: 'warning',
      icon: '🎵'
    }
  ];

  const optimizationTools = [
    {
      title: 'Route Optimization',
      description: 'Suggested travel routes to minimize costs and travel time',
      icon: '📍',
      link: 'View Suggestions →'
    },
    {
      title: 'Show Information',
      description: 'Load in/out times, setlists, and venue details',
      icon: '🏢',
      link: 'View Details →'
    },
    {
      title: 'Expense Tracking',
      description: 'Tour budget and expense management',
      icon: '$',
      link: 'View Expenses →'
    }
  ];

  const handleNavClick = (itemId) => {
    setActiveNavItem(itemId);
    console.log('Navigation clicked:', itemId);
  };

  const handleCreateNewTour = () => {
    console.log('Create new tour clicked');
    alert('Opening tour creation wizard');
  };

  const handleTourTabClick = (tabId) => {
    setActiveTourTab(tabId);
    console.log('Tour tab clicked:', tabId);
  };

  const handleFilterClick = () => {
    console.log('Filter clicked');
    alert('Opening filter options');
  };

  const handleExportClick = () => {
    console.log('Export clicked');
    alert('Exporting tour data');
  };

  const handleTourMenuClick = (tourId) => {
    console.log('Tour menu clicked:', tourId);
    alert(`Opening menu for tour ${tourId}`);
  };

  const handleOptimizationClick = (toolTitle) => {
    console.log('Optimization tool clicked:', toolTitle);
    alert(`Opening ${toolTitle}`);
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
          <h2 className="dashboard-title">Tours</h2>
          <div className="header-actions">
            <div className="notification-bell">
              <span className="bell-icon">🔔</span>
            </div>
            <div className="profile-picture">
              <span className="profile-avatar">👤</span>
            </div>
          </div>
        </div>

        {/* Tour Management Section */}
        <div className="tour-management-section">
          <div className="section-header">
            <div>
              <h3 className="section-title">Tour Management</h3>
              <p className="section-subtitle">Plan, organize, and optimize your tours</p>
            </div>
            <button className="create-tour-btn" onClick={handleCreateNewTour}>
              + Create New Tour
            </button>
          </div>

          <div className="stats-grid">
            {tourStats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-content">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-title">{stat.title}</div>
                  <div className="stat-subtitle">{stat.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tour Schedule Section */}
        <div className="tour-schedule-section">
          <div className="section-header">
            <h3 className="section-title">Tour Schedule</h3>
            <div className="schedule-controls">
              <button className="filter-btn" onClick={handleFilterClick}>
                Filter <span className="dropdown-arrow">▼</span>
              </button>
              <button className="export-btn" onClick={handleExportClick}>
                Export <span className="download-icon">⬇️</span>
              </button>
            </div>
          </div>

          <div className="tour-tabs">
            {tourTabs.map((tab) => (
              <button
                key={tab.id}
                className={`tour-tab ${activeTourTab === tab.id ? 'active' : ''}`}
                onClick={() => handleTourTabClick(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="tours-list">
            {tours.map((tour) => (
              <div key={tour.id} className="tour-item">
                <div className="tour-icon">{tour.icon}</div>
                <div className="tour-content">
                  <h4 className="tour-name">{tour.name}</h4>
                  <p className="tour-details">{tour.details}</p>
                </div>
                <div className={`tour-status ${tour.statusType}`}>
                  {tour.status}
                </div>
                <button 
                  className="tour-menu-btn"
                  onClick={() => handleTourMenuClick(tour.id)}
                >
                  ⋮
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Tour Optimization Section */}
        <div className="tour-optimization-section">
          <div className="section-header">
            <div>
              <h3 className="section-title">Tour Optimization</h3>
              <p className="section-subtitle">Analytics and recommendations for tour efficiency</p>
            </div>
          </div>

          <div className="optimization-grid">
            {optimizationTools.map((tool, index) => (
              <div key={index} className="optimization-card">
                <div className="tool-icon">{tool.icon}</div>
                <div className="tool-content">
                  <h4 className="tool-title">{tool.title}</h4>
                  <p className="tool-description">{tool.description}</p>
                  <button 
                    className="tool-link"
                    onClick={() => handleOptimizationClick(tool.title)}
                  >
                    {tool.link}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OriginalToursManagement;
