import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠', path: '/dashboard' },
    { id: 'tours', label: 'Tours', icon: '🌍', path: '/tours/management' },
    { id: 'venues', label: 'Venues', icon: '📍', path: '/venues/booking' },
    { id: 'messages', label: 'Messages', icon: '💬', path: '/messages' },
    { id: 'reports', label: 'Reports', icon: '📊', path: '/reports/analytics' },
    { id: 'settings', label: 'Settings', icon: '⚙️', path: '/settings/wallet' }
  ];

  const handleNavClick = (item) => {
    navigate(item.path);
  };

  // Determine active nav item based on current path
  const getActiveNavItem = () => {
    const path = location.pathname;
    if (path.startsWith('/dashboard')) return 'home';
    if (path.startsWith('/tours')) return 'tours';
    if (path.startsWith('/venues') || path.startsWith('/bookings')) return 'venues';
    if (path.startsWith('/messages')) return 'messages';
    if (path.startsWith('/reports')) return 'reports';
    if (path.startsWith('/settings')) return 'settings';
    return 'home';
  };

  const currentActiveNav = getActiveNavItem();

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
              className={`nav-item ${currentActiveNav === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {children}
      </div>
    </div>
  );
}

export default Layout;
