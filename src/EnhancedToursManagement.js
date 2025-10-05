import React, { useState } from 'react';
import './App.css';

function EnhancedToursManagement() {
  const [activeNavItem, setActiveNavItem] = useState('tours');
  const [activeTourTab, setActiveTourTab] = useState('all');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '🎤' },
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
      icon: '🕐'
    },
    {
      title: 'Pending Shows',
      value: '8',
      subtitle: 'Awaiting confirmation',
      icon: '⏳'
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

  const routeOptions = [
    {
      id: 1,
      title: 'Option 1 (Recommended)',
      cost: '$3,200',
      route: 'LA → SF → Portland → Seattle',
      time: '32h total travel time',
      recommended: true
    },
    {
      id: 2,
      title: 'Option 2',
      cost: '$4,100',
      route: 'LA → Portland → SF → Seattle',
      time: '36h total travel time',
      recommended: false
    }
  ];

  const travelRecommendations = [
    {
      icon: '✈️',
      title: 'Fly LA to Portland',
      description: 'Save 12h travel time'
    },
    {
      icon: '🚌',
      title: 'Bus SF to Seattle',
      description: 'Most cost-effective'
    },
    {
      icon: '🚂',
      title: 'Train Portland to Seattle',
      description: 'Scenic route option'
    }
  ];

  const travelExpenses = [
    { category: 'Transportation', amount: '$2,400' },
    { category: 'Accommodation', amount: '$1,800' },
    { category: 'Equipment Transit', amount: '$800' }
  ];

  const costSavingOpportunities = [
    {
      icon: '📅',
      title: 'Flexible Dates',
      description: 'Save up to 25% on transportation by adjusting dates'
    },
    {
      icon: '👥',
      title: 'Group Bookings',
      description: '10% discount on group transportation bookings'
    },
    {
      icon: '🛏️',
      title: 'Extended Stays',
      description: '15% off on weekly hotel bookings'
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

  const handleRouteOptionClick = (optionId) => {
    console.log('Route option clicked:', optionId);
    alert(`Selected route option ${optionId}`);
  };

  const handleCostSavingClick = (opportunity) => {
    console.log('Cost saving clicked:', opportunity);
    alert(`Applying ${opportunity} cost saving`);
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
                ▼ Filter
              </button>
              <button className="export-btn" onClick={handleExportClick}>
                Export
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

        {/* Route Optimization Section */}
        <div className="route-optimization-section">
          <div className="section-header">
            <div>
              <h3 className="section-title">Route Optimization</h3>
              <p className="section-subtitle">Optimize your tour routes for maximum efficiency</p>
            </div>
            <span className="dropdown-icon">▼</span>
          </div>

          <div className="route-content">
            {/* Best Route Options */}
            <div className="route-options">
              <h4 className="subsection-title">Best Route Options</h4>
              <div className="route-options-list">
                {routeOptions.map((option) => (
                  <div 
                    key={option.id} 
                    className={`route-option ${option.recommended ? 'recommended' : ''}`}
                    onClick={() => handleRouteOptionClick(option.id)}
                  >
                    <div className="option-header">
                      <h5 className="option-title">{option.title}</h5>
                      <div className="option-cost">{option.cost}</div>
                    </div>
                    <div className="option-route">{option.route}</div>
                    <div className="option-time">
                      <span className="time-icon">🕐</span>
                      <span className="time-text">{option.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Recommendations */}
            <div className="travel-recommendations">
              <h4 className="subsection-title">Travel Recommendations</h4>
              <div className="recommendations-list">
                {travelRecommendations.map((rec, index) => (
                  <div key={index} className="recommendation-item">
                    <span className="rec-icon">{rec.icon}</span>
                    <div className="rec-content">
                      <div className="rec-title">{rec.title}</div>
                      <div className="rec-description">{rec.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Expenses */}
            <div className="travel-expenses">
              <h4 className="subsection-title">Travel Expenses</h4>
              <div className="expenses-list">
                {travelExpenses.map((expense, index) => (
                  <div key={index} className="expense-item">
                    <span className="expense-category">{expense.category}</span>
                    <span className="expense-amount">{expense.amount}</span>
                  </div>
                ))}
                <div className="total-expense">
                  <span className="total-label">Total Estimate</span>
                  <span className="total-amount">$5,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cost-Saving Opportunities Section */}
        <div className="cost-saving-section">
          <div className="section-header">
            <h3 className="section-title">Cost-Saving Opportunities</h3>
          </div>

          <div className="cost-saving-grid">
            {costSavingOpportunities.map((opportunity, index) => (
              <div 
                key={index} 
                className="cost-saving-card"
                onClick={() => handleCostSavingClick(opportunity.title)}
              >
                <div className="opportunity-icon">{opportunity.icon}</div>
                <div className="opportunity-content">
                  <h4 className="opportunity-title">{opportunity.title}</h4>
                  <p className="opportunity-description">{opportunity.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnhancedToursManagement;
