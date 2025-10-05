import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './App.css';
import Layout from './Layout';
import Header from './Header';

function ConnectedAccounts() {
  const navigate = useNavigate();
  const location = useLocation();

  const settingsItems = [
    { id: 'wallet-billing', label: 'Wallet & Billing', icon: '💳', path: '/settings/wallet' },
    { id: 'connected-accounts', label: 'Connected Accounts', icon: '🔔', path: '/settings/accounts' },
    { id: 'privacy-security', label: 'Privacy & Security', icon: '🛡️', path: '/settings/privacy' },
    { id: 'team-members', label: 'Team Members', icon: '👥', path: '/settings/team' }
  ];

  // Determine active settings item based on current path
  const getActiveSettingsItem = () => {
    const path = location.pathname;
    if (path.startsWith('/settings/wallet')) return 'wallet-billing';
    if (path.startsWith('/settings/accounts')) return 'connected-accounts';
    if (path.startsWith('/settings/team')) return 'team-members';
    if (path.startsWith('/settings/privacy')) return 'privacy-security';
    return 'connected-accounts';
  };

  const activeSettingsItem = getActiveSettingsItem();

  const streamingPlatforms = [
    {
      name: 'Spotify',
      logo: '🎵',
      status: 'connected',
      accountInfo: 'Connected as Artist Name',
      action: 'manage'
    },
    {
      name: 'Apple Music',
      logo: '🍎',
      status: 'disconnected',
      accountInfo: 'Not connected',
      action: 'connect'
    },
    {
      name: 'SoundCloud',
      logo: '☁️',
      status: 'connected',
      accountInfo: 'Connected as Artist Name',
      action: 'manage'
    }
  ];

  const socialMediaPlatforms = [
    {
      name: 'Instagram',
      logo: '📷',
      status: 'connected',
      accountInfo: '@artistname',
      action: 'manage'
    },
    {
      name: 'TikTok',
      logo: '🎵',
      status: 'disconnected',
      accountInfo: 'Not connected',
      action: 'connect'
    },
    {
      name: 'YouTube',
      logo: '📺',
      status: 'connected',
      accountInfo: 'Connected as Artist Channel',
      action: 'manage'
    }
  ];

  const handleSettingsClick = (item) => {
    navigate(item.path);
  };

  const handlePlatformAction = (platform, action) => {
    console.log(`${action} clicked for ${platform}`);
    if (action === 'connect') {
      alert(`Connecting to ${platform}...`);
    } else if (action === 'manage') {
      alert(`Managing ${platform} connection...`);
    }
  };

  return (
    <Layout>
      <Header title="Connected Accounts" />

        {/* Settings Layout */}
        <div className="settings-layout">
          {/* Settings Sub-Navigation */}
          <div className="settings-sidebar">
            <h3 className="settings-sidebar-title">Settings</h3>
            <nav className="settings-nav">
              {settingsItems.map((item) => (
                <button
                  key={item.id}
                  className={`settings-nav-item ${activeSettingsItem === item.id ? 'active' : ''}`}
                  onClick={() => handleSettingsClick(item)}
                >
                  <span className="settings-nav-icon">{item.icon}</span>
                  <span className="settings-nav-label">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Settings Content */}
          <div className="settings-content">
            {/* Streaming Platforms Section */}
            <div className="platforms-section">
              <h3 className="section-title">Streaming Platforms</h3>
              <div className="platforms-list">
                {streamingPlatforms.map((platform, index) => (
                  <div key={index} className="platform-card">
                    <div className="platform-info">
                      <div className="platform-logo">{platform.logo}</div>
                      <div className="platform-details">
                        <h4 className="platform-name">{platform.name}</h4>
                        <p className="platform-account">{platform.accountInfo}</p>
                      </div>
                    </div>
                    <div className="platform-actions">
                      <span className={`platform-status ${platform.status}`}>
                        {platform.status === 'connected' ? 'Active' : 'Not connected'}
                      </span>
                      <button 
                        className={`platform-action-btn ${platform.action}`}
                        onClick={() => handlePlatformAction(platform.name, platform.action)}
                      >
                        {platform.action === 'connect' ? 'Connect' : 'Manage'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media Platforms Section */}
            <div className="platforms-section">
              <h3 className="section-title">Social Media Platforms</h3>
              <div className="platforms-list">
                {socialMediaPlatforms.map((platform, index) => (
                  <div key={index} className="platform-card">
                    <div className="platform-info">
                      <div className="platform-logo">{platform.logo}</div>
                      <div className="platform-details">
                        <h4 className="platform-name">{platform.name}</h4>
                        <p className="platform-account">{platform.accountInfo}</p>
                      </div>
                    </div>
                    <div className="platform-actions">
                      <span className={`platform-status ${platform.status}`}>
                        {platform.status === 'connected' ? 'Active' : 'Not connected'}
                      </span>
                      <button 
                        className={`platform-action-btn ${platform.action}`}
                        onClick={() => handlePlatformAction(platform.name, platform.action)}
                      >
                        {platform.action === 'connect' ? 'Connect' : 'Manage'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Informational Text */}
            <div className="info-text">
              <p>
                Connected accounts are used to sync your music, analytics, and social media data. 
                Manage your connections to ensure accurate reporting and data insights.
              </p>
            </div>
          </div>
        </div>
    </Layout>
  );
}

export default ConnectedAccounts;
