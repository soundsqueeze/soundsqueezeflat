import React, { useState } from 'react';
import './App.css';

function DashboardOverview() {
  const [activeNavItem, setActiveNavItem] = useState('home');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '🔗' },
    { id: 'venues', label: 'Venues', icon: '🏢' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'reports', label: 'Reports', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const keyMetrics = [
    {
      title: 'Total Shows',
      value: '248',
      change: '+12% from last month',
      icon: '📄',
      trend: 'positive'
    },
    {
      title: 'Revenue',
      value: '$1.2M',
      change: '+18% from last month',
      icon: '$',
      trend: 'positive'
    },
    {
      title: 'Streams',
      value: '2.4M',
      change: '+25% from last month',
      icon: '▶️',
      trend: 'positive'
    },
    {
      title: 'Followers',
      value: '850K',
      change: '+15% from last month',
      icon: '👤',
      trend: 'positive'
    },
    {
      title: 'Upcoming Shows',
      value: '12',
      detail: 'Next show in 5 days',
      icon: '📅',
      trend: 'neutral'
    }
  ];

  const quickActions = [
    {
      title: 'Create Tour',
      description: 'Plan and schedule your next tour dates and locations.',
      icon: '+',
      action: 'createTour',
      primary: true
    },
    {
      title: 'Book Venue',
      description: 'Find and secure venues for your performances.',
      icon: '🏢',
      action: 'bookVenue',
      primary: false
    },
    {
      title: 'Message Team',
      description: 'Collaborate with your team members instantly.',
      icon: '👥',
      action: 'messageTeam',
      primary: false
    }
  ];

  const upcomingTours = [
    {
      title: 'Summer Festival Tour',
      details: '15 shows • Starts Jun 15, 2025',
      expected: '$420K expected',
      icon: '🎵'
    },
    {
      title: 'European Tour',
      details: '22 shows • Starts Aug 1, 2025',
      expected: '$680K expected',
      icon: '🎵'
    }
  ];

  const recentActivity = [
    {
      title: 'Venue Booking Confirmed',
      detail: 'The Forum - Los Angeles, CA',
      time: '2h ago',
      icon: '📅'
    },
    {
      title: 'New Team Message',
      detail: 'Sound check schedule updated',
      time: '4h ago',
      icon: '💬'
    }
  ];

  const teamMembers = [
    { name: 'John D.', initials: 'JD' },
    { name: 'Sarah M.', initials: 'SM' },
    { name: 'Mike R.', initials: 'MR' }
  ];

  const handleNavClick = (itemId) => {
    setActiveNavItem(itemId);
    console.log('Navigation clicked:', itemId);
  };

  const handleQuickAction = (action) => {
    console.log('Quick action clicked:', action);
    alert(`Quick action: ${action}`);
  };

  const handleViewAll = (section) => {
    console.log('View all clicked:', section);
    alert(`View all ${section}`);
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
          <h2 className="dashboard-title">Dashboard Overview</h2>
          <div className="header-actions">
            <div className="notification-bell">
              <span className="bell-icon">🔔</span>
            </div>
            <div className="profile-picture">
              <span className="profile-avatar">👤</span>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="metrics-grid">
          {keyMetrics.map((metric, index) => (
            <div key={index} className="metric-card">
              <div className="metric-header">
                <h3 className="metric-title">{metric.title}</h3>
                <span className="metric-icon">{metric.icon}</span>
              </div>
              <div className="metric-value">{metric.value}</div>
              {metric.change && (
                <div className={`metric-change ${metric.trend}`}>{metric.change}</div>
              )}
              {metric.detail && (
                <div className="metric-detail">{metric.detail}</div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-section">
          <h3 className="section-title">Quick Actions</h3>
          <div className="quick-actions-grid">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className={`quick-action-card ${action.primary ? 'primary' : ''}`}
                onClick={() => handleQuickAction(action.action)}
              >
                <div className="action-icon">{action.icon}</div>
                <div className="action-content">
                  <h4 className="action-title">{action.title}</h4>
                  <p className="action-description">{action.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Content Grid */}
        <div className="bottom-content-grid">
          {/* Upcoming Tours */}
          <div className="tours-section">
            <div className="section-header">
              <h3 className="section-title">Upcoming Tours</h3>
              <button className="view-all-btn" onClick={() => handleViewAll('tours')}>
                View All
              </button>
            </div>
            <div className="tours-list">
              {upcomingTours.map((tour, index) => (
                <div key={index} className="tour-card">
                  <div className="tour-icon">{tour.icon}</div>
                  <div className="tour-content">
                    <h4 className="tour-title">{tour.title}</h4>
                    <p className="tour-details">{tour.details}</p>
                  </div>
                  <div className="tour-expected">{tour.expected}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side Content */}
          <div className="right-side-content">
            {/* Recent Activity */}
            <div className="activity-section">
              <h3 className="section-title">Recent Activity</h3>
              <div className="activity-list">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="activity-card">
                    <div className="activity-icon">{activity.icon}</div>
                    <div className="activity-content">
                      <h4 className="activity-title">{activity.title}</h4>
                      <p className="activity-detail">{activity.detail}</p>
                      <p className="activity-time">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Team Members Online */}
            <div className="team-section">
              <div className="section-header">
                <h3 className="section-title">Team Members Online</h3>
                <button className="view-all-btn" onClick={() => handleViewAll('team')}>
                  View All
                </button>
              </div>
              <div className="team-members">
                {teamMembers.map((member, index) => (
                  <div key={index} className="team-member">
                    <div className="member-avatar">{member.initials}</div>
                    <span className="member-name">{member.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardOverview;
