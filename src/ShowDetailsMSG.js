import React, { useState } from 'react';
import './App.css';

function ShowDetailsMSG() {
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

  const keyMetrics = [
    {
      title: 'Attendance',
      icon: '👥',
      value: '18,500',
      subtitle: '98% capacity',
      subtitleColor: 'green'
    },
    {
      title: 'Gross Revenue',
      icon: '$',
      value: '$925,000',
      subtitle: '+15% vs avg',
      subtitleColor: 'green'
    },
    {
      title: 'Total Costs',
      icon: '📁',
      value: '$866,550',
      subtitle: '-8% vs budget',
      subtitleColor: 'red'
    },
    {
      title: 'Net Profit',
      icon: '📈',
      value: '$58,450',
      subtitle: '185% ROI',
      subtitleColor: 'green'
    }
  ];

  const revenueBreakdown = [
    { source: 'Ticket Sales', icon: '🎫', amount: '$740,000' },
    { source: 'Merchandise', icon: '👕', amount: '$125,000' },
    { source: 'Bar Sales', icon: '🍺', amount: '$42,000' },
    { source: 'Food Sales', icon: '🍔', amount: '$18,000' }
  ];

  const costBreakdown = [
    { category: 'Venue Rental', icon: '🏠', amount: '$400,000' },
    { category: 'Staff & Labor', icon: '👥', amount: '$250,000' },
    { category: 'Production & Equipment', icon: '⚙️', amount: '$156,550' },
    { category: 'Marketing', icon: '📢', amount: '$60,000' }
  ];

  const additionalMetrics = [
    { label: 'Avg. Ticket Price', value: '$40' },
    { label: 'Merch Per Head', value: '$6.75' },
    { label: 'F&B Per Head', value: '$3.24' }
  ];

  const handleNavClick = (itemId) => {
    setActiveNavItem(itemId);
    console.log('Navigation clicked:', itemId);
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
            <div className="show-performance-card">
              <div className="show-status">
                <div className="status-indicator success">
                  <span className="status-icon">✓</span>
                </div>
              </div>
              <div className="show-details">
                <h4 className="show-venue">Madison Square Garden</h4>
                <p className="show-date">March 15, 2025</p>
              </div>
              <div className="show-metrics">
                <span className="show-profit green">+$58,450 profit</span>
                <span className="show-roi">ROI: 185%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Madison Square Garden Show Details */}
        <div className="show-details-section">
          <div className="show-details-header">
            <h3 className="section-title">Madison Square Garden - Show Details</h3>
            <span className="show-date">March 15, 2025</span>
          </div>

          {/* Key Metrics Cards */}
          <div className="key-metrics-grid">
            {keyMetrics.map((metric, index) => (
              <div key={index} className="key-metric-card">
                <div className="metric-icon">{metric.icon}</div>
                <div className="metric-content">
                  <h4 className="metric-title">{metric.title}</h4>
                  <div className="metric-value">{metric.value}</div>
                  <div className={`metric-subtitle ${metric.subtitleColor}`}>
                    {metric.subtitle}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Breakdown Cards */}
          <div className="breakdown-cards">
            {/* Revenue Breakdown */}
            <div className="breakdown-card">
              <h4 className="breakdown-title">Revenue Breakdown</h4>
              <div className="breakdown-list">
                {revenueBreakdown.map((item, index) => (
                  <div key={index} className="breakdown-item">
                    <div className="breakdown-icon">{item.icon}</div>
                    <span className="breakdown-label">{item.source}</span>
                    <span className="breakdown-value">{item.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cost Breakdown */}
            <div className="breakdown-card">
              <h4 className="breakdown-title">Cost Breakdown</h4>
              <div className="breakdown-list">
                {costBreakdown.map((item, index) => (
                  <div key={index} className="breakdown-item">
                    <div className="breakdown-icon">{item.icon}</div>
                    <span className="breakdown-label">{item.category}</span>
                    <span className="breakdown-value">{item.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Metrics */}
          <div className="additional-metrics-section">
            <h4 className="section-title">Additional Metrics</h4>
            <div className="additional-metrics-grid">
              {additionalMetrics.map((metric, index) => (
                <div key={index} className="additional-metric">
                  <span className="additional-label">{metric.label}</span>
                  <span className="additional-value">{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShowDetailsMSG;
