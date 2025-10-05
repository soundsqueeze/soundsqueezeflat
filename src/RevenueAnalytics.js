import React, { useState } from 'react';
import './App.css';
import Layout from './Layout';
import Header from './Header';

function RevenueAnalytics() {
  const [activeTimeFilter, setActiveTimeFilter] = useState('week');

  const revenueMetrics = [
    {
      title: 'Total Revenue',
      value: '$2,847,392',
      trend: '↑ 23.5% vs last quarter',
      trendColor: '#4ade80',
      icon: '$'
    },
    {
      title: 'Ticket Revenue',
      value: '$1,956,248',
      trend: '↑ 18.3% vs last quarter',
      trendColor: '#4ade80',
      icon: '✉️'
    },
    {
      title: 'Merchandise Sales',
      value: '$891,144',
      trend: '↑ 31.2% vs last quarter',
      trendColor: '#4ade80',
      icon: '👕'
    }
  ];

  const cityRevenue = [
    {
      city: 'New York',
      venue: 'Madison Square Garden',
      revenue: '$458,392',
      percentage: 100
    },
    {
      city: 'Los Angeles',
      venue: 'Crypto.com Arena',
      revenue: '$389,000',
      percentage: 85
    },
    {
      city: 'Chicago',
      venue: 'United Center',
      revenue: '$312,000',
      percentage: 68
    }
  ];

  const timeFilters = [
    { id: 'week', label: 'Week' },
    { id: 'month', label: 'Month' },
    { id: 'year', label: 'Year' }
  ];


  const handleTimeFilterClick = (filterId) => {
    setActiveTimeFilter(filterId);
    console.log('Time filter clicked:', filterId);
  };

  // eslint-disable-next-line no-unused-vars
  const handleExportReport = () => {
    console.log('Export report clicked');
    alert('Exporting revenue report...');
  };

  return (
    <Layout>
      <Header title="Revenue & Analytics" />

        {/* Revenue Metrics Cards */}
        <div className="revenue-metrics-grid">
          {revenueMetrics.map((metric, index) => (
            <div key={index} className="revenue-metric-card">
              <div className="metric-header">
                <h3 className="metric-title">{metric.title}</h3>
                <span className="metric-icon">{metric.icon}</span>
              </div>
              <div className="metric-value">{metric.value}</div>
              <div className="metric-trend" style={{ color: metric.trendColor }}>
                {metric.trend}
              </div>
            </div>
          ))}
        </div>

        {/* Analytics Sections */}
        <div className="analytics-sections">
          {/* Revenue by City */}
          <div className="revenue-by-city-section">
            <div className="section-header">
              <h3 className="section-title">Revenue by City</h3>
              <div className="time-filters">
                {timeFilters.map((filter) => (
                  <button
                    key={filter.id}
                    className={`time-filter-btn ${activeTimeFilter === filter.id ? 'active' : ''}`}
                    onClick={() => handleTimeFilterClick(filter.id)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="city-revenue-list">
              {cityRevenue.map((city, index) => (
                <div key={index} className="city-revenue-item">
                  <div className="city-info">
                    <h4 className="city-name">{city.city}</h4>
                    <p className="venue-name">{city.venue}</p>
                  </div>
                  <div className="revenue-info">
                    <span className="revenue-amount">{city.revenue}</span>
                    <div className="revenue-bar">
                      <div 
                        className="revenue-bar-fill" 
                        style={{ width: `${city.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Refund Requests */}
          <div className="refund-requests-section">
            <h3 className="section-title">Refund Requests</h3>
            <div className="refund-metrics">
              <div className="refund-metric">
                <div className="refund-label">Last 30 days</div>
                <div className="refund-value yellow">142</div>
              </div>
              <div className="refund-metric">
                <div className="refund-label">Within 24hrs</div>
                <div className="refund-value green">98%</div>
              </div>
              <div className="refund-metric">
                <div className="refund-label">Total refunded</div>
                <div className="refund-value white">$14,280</div>
              </div>
            </div>
          </div>
        </div>
    </Layout>
  );
}

export default RevenueAnalytics;
