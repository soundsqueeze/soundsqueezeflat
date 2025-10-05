import React, { useState } from 'react';
import './App.css';

function ShowInformation() {
  const [activeNavItem, setActiveNavItem] = useState('tours');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'tours', label: 'Tours', icon: '🧳' },
    { id: 'venues', label: 'Venues', icon: '📍' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'reports', label: 'Reports', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const venueSchedule = [
    {
      icon: '⏰',
      label: 'Load In Time',
      time: '10:00 AM'
    },
    {
      icon: '🚪',
      label: 'Doors Open',
      time: '6:30 PM'
    },
    {
      icon: '🎵',
      label: 'Show Time',
      time: '8:00 PM'
    },
    {
      icon: '🚚',
      label: 'Load Out Time',
      time: '11:30 PM'
    }
  ];

  const teamMembers = [
    {
      name: 'John Smith',
      role: 'Tour Manager',
      avatar: '👨‍💼'
    },
    {
      name: 'Sarah Johnson',
      role: 'Production Manager',
      avatar: '👩‍💼'
    }
  ];

  const setlist = [
    {
      number: 1,
      title: 'Opening Song',
      duration: '4:30'
    },
    {
      number: 2,
      title: 'Hit Single',
      duration: '3:45'
    },
    {
      number: 3,
      title: 'Fan Favorite',
      duration: '5:15'
    }
  ];

  const expenses = [
    {
      category: 'Venue Rental',
      amount: '$15,000'
    },
    {
      category: 'Staff',
      amount: '$5,000'
    },
    {
      category: 'Equipment',
      amount: '$3,500'
    }
  ];

  const documents = [
    {
      name: 'Venue Contract',
      icon: '📄'
    },
    {
      name: 'Technical Rider',
      icon: '📄'
    }
  ];

  const handleNavClick = (itemId) => {
    setActiveNavItem(itemId);
    console.log('Navigation clicked:', itemId);
  };

  const handleExportDetails = () => {
    console.log('Export details clicked');
    alert('Exporting show details');
  };

  const handleTeamChat = (memberName) => {
    console.log('Team chat clicked:', memberName);
    alert(`Opening chat with ${memberName}`);
  };

  const handleDocumentDownload = (documentName) => {
    console.log('Document download clicked:', documentName);
    alert(`Downloading ${documentName}`);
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
          <h2 className="dashboard-title">Show Information</h2>
          <div className="header-actions">
            <div className="notification-bell">
              <span className="bell-icon">🔔</span>
            </div>
            <div className="profile-picture">
              <span className="profile-avatar">👨‍🦰</span>
            </div>
          </div>
        </div>

        {/* Show Information Card */}
        <div className="show-info-card">
          <div className="show-header">
            <div className="show-details">
              <h3 className="show-title">Summer Stadium Tour 2025</h3>
              <p className="show-location">Madison Square Garden • New York, NY</p>
              <div className="show-tags">
                <span className="show-tag date-tag">Show Date: July 15, 2025</span>
                <span className="show-tag capacity-tag">Capacity: 20,000</span>
              </div>
            </div>
            <button className="export-details-btn" onClick={handleExportDetails}>
              Export Details <span className="download-icon">⬇️</span>
            </button>
          </div>
        </div>

        {/* Information Cards Grid */}
        <div className="info-cards-grid">
          {/* Venue Information */}
          <div className="info-card">
            <h4 className="card-title">Venue Information</h4>
            <div className="venue-schedule">
              {venueSchedule.map((item, index) => (
                <div key={index} className="schedule-item">
                  <span className="schedule-icon">{item.icon}</span>
                  <div className="schedule-content">
                    <span className="schedule-label">{item.label}</span>
                    <span className="schedule-time">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team Information */}
          <div className="info-card">
            <h4 className="card-title">Team Information</h4>
            <div className="team-list">
              {teamMembers.map((member, index) => (
                <div key={index} className="team-member">
                  <div className="member-avatar">{member.avatar}</div>
                  <div className="member-info">
                    <span className="member-name">{member.name}</span>
                    <span className="member-role">{member.role}</span>
                  </div>
                  <button 
                    className="chat-btn"
                    onClick={() => handleTeamChat(member.name)}
                  >
                    💬
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Setlist */}
          <div className="info-card">
            <h4 className="card-title">Setlist</h4>
            <div className="setlist">
              {setlist.map((song, index) => (
                <div key={index} className="setlist-item">
                  <span className="song-number">{song.number}.</span>
                  <span className="song-title">{song.title}</span>
                  <span className="song-duration">{song.duration}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Show Expenses */}
          <div className="info-card">
            <h4 className="card-title">Show Expenses</h4>
            <div className="expenses-list">
              {expenses.map((expense, index) => (
                <div key={index} className="expense-item">
                  <span className="expense-category">{expense.category}</span>
                  <span className="expense-amount">{expense.amount}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Documents */}
          <div className="info-card">
            <h4 className="card-title">Documents</h4>
            <div className="documents-list">
              {documents.map((doc, index) => (
                <div key={index} className="document-item">
                  <span className="doc-icon">{doc.icon}</span>
                  <span className="doc-name">{doc.name}</span>
                  <button 
                    className="download-btn"
                    onClick={() => handleDocumentDownload(doc.name)}
                  >
                    ⬇️
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShowInformation;
