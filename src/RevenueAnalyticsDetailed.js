import React, { useState } from 'react';
import './App.css';

function RevenueAnalyticsDetailed() {
  const [activeNavItem, setActiveNavItem] = useState('reports');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '🌍' },
    { id: 'venues', label: 'Venues', icon: '📍' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'reports', label: 'Reports', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const revenueCards = [
    {
      title: 'Ticket Sales',
      icon: '🎫',
      metrics: [
        { label: 'Total Revenue', value: '$245,800' },
        { label: 'Tickets Sold', value: '8,920' },
        { label: 'Avg. Ticket Price', value: '$27.55' }
      ]
    },
    {
      title: 'Merchandise',
      icon: '👕',
      metrics: [
        { label: 'Total Revenue', value: '$52,450' },
        { label: 'Units Sold', value: '2,145' },
        { label: 'Avg. Per Show', value: '$4,370' }
      ]
    },
    {
      title: 'Venue Sales',
      icon: '🍽️',
      metrics: [
        { label: 'Bar Revenue', value: '$38,600' },
        { label: 'Food Revenue', value: '$15,780' },
        { label: 'Commission', value: '$5,438' }
      ]
    }
  ];

  const expensesBreakdown = [
    { category: 'Venue Rental', amount: '$15,000', percentage: 50 },
    { category: 'Staff', amount: '$8,500', percentage: 28 },
    { category: 'Equipment', amount: '$6,200', percentage: 21 }
  ];

  const netProfitStreams = [
    { stream: 'Ticket Sales', profit: '+$182,100' },
    { stream: 'Merchandise', profit: '+$31,470' },
    { stream: 'Venue Commission', profit: '+$5,438' }
  ];

  const recentShows = [
    {
      venue: 'Madison Square Garden',
      date: 'March 15, 2025',
      profit: '+$58,450 profit',
      roi: 'ROI: 185%',
      status: 'success',
      statusIcon: '✓'
    },
    {
      venue: 'Staples Center',
      date: 'March 8, 2025',
      profit: '+$42,300 profit',
      roi: 'ROI: 165%',
      status: 'success',
      statusIcon: '✓'
    },
    {
      venue: 'United Center',
      date: 'March 1, 2025',
      profit: '+$28,150 profit',
      roi: 'ROI: 125%',
      status: 'warning',
      statusIcon: '−'
    }
  ];

  const handleNavClick = (itemId) => {
    setActiveNavItem(itemId);
    console.log('Navigation clicked:', itemId);
  };

  const handleShowClick = (venue) => {
    console.log('Show clicked:', venue);
    alert(`Viewing details for ${venue}`);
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
          <h2 className="dashboard-title">Revenue Analytics</h2>
          <div className="header-actions">
            <div className="notification-bell">
              <span className="bell-icon">🔔</span>
            </div>
            <div className="profile-picture">
              <span className="profile-avatar">👤</span>
            </div>
          </div>
        </div>

        {/* Revenue Analytics Cards */}
        <div className="revenue-analytics-grid">
          {revenueCards.map((card, index) => (
            <div key={index} className="revenue-analytics-card">
              <div className="card-header">
                <span className="card-icon">{card.icon}</span>
                <h3 className="card-title">{card.title}</h3>
              </div>
              <div className="card-metrics">
                {card.metrics.map((metric, metricIndex) => (
                  <div key={metricIndex} className="metric-row">
                    <span className="metric-label">{metric.label}:</span>
                    <span className="metric-value">{metric.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Show Profitability Section */}
        <div className="show-profitability-section">
          <h3 className="section-title">Show Profitability</h3>
          <div className="profitability-content">
            {/* Expenses Breakdown */}
            <div className="expenses-breakdown">
              <h4 className="subsection-title">Expenses Breakdown</h4>
              <div className="expenses-list">
                {expensesBreakdown.map((expense, index) => (
                  <div key={index} className="expense-item">
                    <div className="expense-info">
                      <span className="expense-category">{expense.category}</span>
                      <div className="expense-bar">
                        <div 
                          className="expense-bar-fill" 
                          style={{ width: `${expense.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="expense-amount">{expense.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Net Profit by Revenue Stream */}
            <div className="net-profit-streams">
              <h4 className="subsection-title">Net Profit by Revenue Stream</h4>
              <div className="profit-streams-list">
                {netProfitStreams.map((stream, index) => (
                  <div key={index} className="profit-stream-item">
                    <span className="stream-name">{stream.stream}</span>
                    <span className="stream-profit green">{stream.profit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Shows Performance */}
        <div className="recent-shows-section">
          <h3 className="section-title">Recent Shows Performance</h3>
          <div className="shows-list">
            {recentShows.map((show, index) => (
              <div key={index} className="show-performance-card" onClick={() => handleShowClick(show.venue)}>
                <div className="show-status">
                  <div className={`status-indicator ${show.status}`}>
                    <span className="status-icon">{show.statusIcon}</span>
                  </div>
                </div>
                <div className="show-details">
                  <h4 className="show-venue">{show.venue}</h4>
                  <p className="show-date">{show.date}</p>
                </div>
                <div className="show-metrics">
                  <span className={`show-profit ${show.status === 'warning' ? 'yellow' : 'green'}`}>
                    {show.profit}
                  </span>
                  <span className="show-roi">{show.roi}</span>
                </div>
                <div className="show-chevron">
                  <span className="chevron-icon">⌄</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RevenueAnalyticsDetailed;
