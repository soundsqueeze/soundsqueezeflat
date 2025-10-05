import React from 'react';
import './App.css';
import Layout from './Layout';
import Header from './Header';

function ArtistDashboard() {
  const metrics = [
    {
      title: 'Total Revenue',
      value: '$847,392',
      change: '+12.5% from last month',
      icon: '$',
      trend: 'positive'
    },
    {
      title: 'Upcoming Shows',
      value: '24',
      detail: 'Next show in 3 days',
      icon: '📅',
      trend: 'neutral'
    },
    {
      title: 'Tickets Sold',
      value: '156,248',
      change: '+8.3% this week',
      icon: '🎫',
      trend: 'positive'
    },
    {
      title: 'Fan Engagement',
      value: '89.4%',
      change: '+5.2% increase',
      icon: '👥',
      trend: 'positive'
    }
  ];

  const tourDates = [
    { date: 'MAR 15', venue: 'Madison Square Garden', location: 'New York, NY', status: 'SOLD OUT', statusType: 'sold-out' },
    { date: 'MAR 18', venue: 'TD Garden', location: 'Boston, MA', status: '85% SOLD', statusType: 'partial' },
    { date: 'MAR 21', venue: 'United Center', location: 'Chicago, IL', status: '78% SOLD', statusType: 'partial' }
  ];

  const tourStats = [
    { label: 'Total Shows', value: '32' },
    { label: 'Cities', value: '28' },
    { label: 'Countries', value: '12' }
  ];

  const recentUpdates = [
    { type: 'New Booking Request', detail: 'O2 Arena - London', time: '2 hours ago', icon: '📄' },
    { type: 'Contract Approved', detail: 'Paris Concert Hall', time: '5 hours ago', icon: '📄' },
    { type: 'Ticket Sales Milestone', detail: '100k tickets sold!', time: '1 day ago', icon: '🎫' }
  ];


  return (
    <Layout>
      <Header title="Artist Dashboard" />

        {/* Metrics Cards */}
        <div className="metrics-grid">
          {metrics.map((metric, index) => (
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

        {/* Content Grid */}
        <div className="content-grid">
          {/* Current Tour */}
          <div className="tour-section">
            <h3 className="section-title">Current Tour: World Tour 2025</h3>
            <div className="tour-content">
              <div className="tour-dates">
                {tourDates.map((date, index) => (
                  <div key={index} className="tour-date-card">
                    <div className="date-info">
                      <div className="date">{date.date}</div>
                      <div className="venue">{date.venue}</div>
                      <div className="location">{date.location}</div>
                    </div>
                    <div className={`status ${date.statusType}`}>{date.status}</div>
                  </div>
                ))}
              </div>
              <div className="tour-stats">
                {tourStats.map((stat, index) => (
                  <div key={index} className="tour-stat-card">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Updates */}
          <div className="updates-section">
            <h3 className="section-title">Recent Updates</h3>
            <div className="updates-list">
              {recentUpdates.map((update, index) => (
                <div key={index} className="update-card">
                  <div className="update-icon">{update.icon}</div>
                  <div className="update-content">
                    <div className="update-type">{update.type}</div>
                    <div className="update-detail">{update.detail}</div>
                    <div className="update-time">{update.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
    </Layout>
  );
}

export default ArtistDashboard;
