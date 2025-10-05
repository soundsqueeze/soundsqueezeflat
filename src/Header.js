import React from 'react';
import { useNavigate } from 'react-router-dom';

function Header({ title, showNotification = true }) {
  const navigate = useNavigate();

  const handleNotificationClick = () => {
    navigate('/messages');
  };

  const handleProfileClick = () => {
    navigate('/settings/wallet');
  };

  return (
    <div className="dashboard-header">
      <h2 className="dashboard-title">{title}</h2>
      <div className="header-actions">
        {showNotification && (
          <div className="notification-bell" onClick={handleNotificationClick}>
            <span className="bell-icon">🔔</span>
            <span className="notification-badge">3</span>
          </div>
        )}
        <div className="profile-picture" onClick={handleProfileClick}>
          <span className="profile-avatar">👤</span>
        </div>
      </div>
    </div>
  );
}

export default Header;
