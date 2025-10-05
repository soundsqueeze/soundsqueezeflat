import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { useNavigate, useLocation } from 'react-router-dom';
import './App.css';
import Layout from './Layout';
import Header from './Header';

function PrivacySecurity() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('privacy');
  // eslint-disable-next-line no-unused-vars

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
    return 'privacy-security';
  };

  const activeSettingsItem = getActiveSettingsItem();

  const handleSettingsClick = (item) => {
    navigate(item.path);
  };

  // eslint-disable-next-line no-unused-vars
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handlePasswordChange = () => {
    console.log('Change password clicked');
    alert('Password change functionality would be implemented here');
  };

  const handleTwoFactorToggle = () => {
    console.log('Two-factor authentication toggled');
    alert('Two-factor authentication toggle would be implemented here');
  };

  const handleDataExport = () => {
    console.log('Data export requested');
    alert('Data export functionality would be implemented here');
  };

  const handleAccountDeletion = () => {
    console.log('Account deletion requested');
    alert('Account deletion functionality would be implemented here');
  };

  return (
    <Layout>
      <Header title="Privacy & Security" />

      {/* Settings Layout */}
      <div className="settings-layout">
        {/* Settings Sub-Navigation */}
        <div className="settings-sidebar">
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
          {/* Privacy & Security Tabs */}
          <div className="privacy-tabs">
            <button 
              className={`privacy-tab ${activeTab === 'privacy' ? 'active' : ''}`}
              onClick={() => handleTabChange('privacy')}
            >
              Privacy
            </button>
            <button 
              className={`privacy-tab ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => handleTabChange('security')}
            >
              Security
            </button>
          </div>

          {/* Privacy Tab Content */}
          {activeTab === 'privacy' && (
            <div className="privacy-content">
              <div className="privacy-section">
                <h3 className="privacy-section-title">Data & Privacy</h3>
                
                <div className="privacy-card">
                  <div className="privacy-card-header">
                    <h4 className="privacy-card-title">Data Export</h4>
                    <p className="privacy-card-description">
                      Download a copy of all your data from Sound Squeeze.
                    </p>
                  </div>
                  <button className="privacy-action-btn" onClick={handleDataExport}>
                    Export Data
                  </button>
                </div>

                <div className="privacy-card">
                  <div className="privacy-card-header">
                    <h4 className="privacy-card-title">Account Deletion</h4>
                    <p className="privacy-card-description">
                      Permanently delete your account and all associated data.
                    </p>
                  </div>
                  <button className="privacy-action-btn danger" onClick={handleAccountDeletion}>
                    Delete Account
                  </button>
                </div>
              </div>

              <div className="privacy-section">
                <h3 className="privacy-section-title">Privacy Settings</h3>
                
                <div className="privacy-card">
                  <div className="privacy-card-header">
                    <h4 className="privacy-card-title">Profile Visibility</h4>
                    <p className="privacy-card-description">
                      Control who can see your profile and tour information.
                    </p>
                  </div>
                  <div className="privacy-options">
                    <label className="privacy-option">
                      <input type="radio" name="visibility" value="public" defaultChecked />
                      <span className="option-label">Public</span>
                      <span className="option-description">Anyone can view your profile</span>
                    </label>
                    <label className="privacy-option">
                      <input type="radio" name="visibility" value="private" />
                      <span className="option-label">Private</span>
                      <span className="option-description">Only you can view your profile</span>
                    </label>
                  </div>
                </div>

                <div className="privacy-card">
                  <div className="privacy-card-header">
                    <h4 className="privacy-card-title">Data Sharing</h4>
                    <p className="privacy-card-description">
                      Control how your data is shared with third-party services.
                    </p>
                  </div>
                  <div className="privacy-options">
                    <label className="privacy-option">
                      <input type="checkbox" defaultChecked />
                      <span className="option-label">Analytics</span>
                      <span className="option-description">Share usage data for app improvement</span>
                    </label>
                    <label className="privacy-option">
                      <input type="checkbox" defaultChecked />
                      <span className="option-label">Marketing</span>
                      <span className="option-description">Receive promotional emails and updates</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab Content */}
          {activeTab === 'security' && (
            <div className="security-content">
              <div className="security-section">
                <h3 className="security-section-title">Account Security</h3>
                
                <div className="security-card">
                  <div className="security-card-header">
                    <h4 className="security-card-title">Password</h4>
                    <p className="security-card-description">
                      Change your account password to keep your account secure.
                    </p>
                  </div>
                  <button className="security-action-btn" onClick={handlePasswordChange}>
                    Change Password
                  </button>
                </div>

                <div className="security-card">
                  <div className="security-card-header">
                    <h4 className="security-card-title">Two-Factor Authentication</h4>
                    <p className="security-card-description">
                      Add an extra layer of security to your account with 2FA.
                    </p>
                  </div>
                  <button className="security-action-btn" onClick={handleTwoFactorToggle}>
                    Enable 2FA
                  </button>
                </div>
              </div>

              <div className="security-section">
                <h3 className="security-section-title">Login Security</h3>
                
                <div className="security-card">
                  <div className="security-card-header">
                    <h4 className="security-card-title">Active Sessions</h4>
                    <p className="security-card-description">
                      Manage your active login sessions across devices.
                    </p>
                  </div>
                  <div className="security-sessions">
                    <div className="session-item">
                      <div className="session-info">
                        <span className="session-device">Chrome on MacBook Pro</span>
                        <span className="session-location">San Francisco, CA</span>
                        <span className="session-time">Last active: 2 hours ago</span>
                      </div>
                      <button className="session-action-btn">End Session</button>
                    </div>
                    <div className="session-item">
                      <div className="session-info">
                        <span className="session-device">Safari on iPhone</span>
                        <span className="session-location">San Francisco, CA</span>
                        <span className="session-time">Last active: 1 day ago</span>
                      </div>
                      <button className="session-action-btn">End Session</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default PrivacySecurity;
