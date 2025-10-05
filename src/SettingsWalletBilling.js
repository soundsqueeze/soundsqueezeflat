import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './App.css';
import Layout from './Layout';
import Header from './Header';

function SettingsWalletBilling() {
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
    return 'wallet-billing';
  };

  const activeSettingsItem = getActiveSettingsItem();

  const billingHistory = [
    {
      plan: 'Pro Plan - Monthly',
      date: 'Jan 15, 2025',
      amount: '$29.99'
    },
    {
      plan: 'Pro Plan - Monthly',
      date: 'Dec 15, 2024',
      amount: '$29.99'
    }
  ];

  const planFeatures = [
    'Unlimited venue searches',
    'Advanced analytics',
    'Priority support'
  ];


  const handleSettingsClick = (item) => {
    navigate(item.path);
  };

  const handleAddNewCard = () => {
    console.log('Add new card clicked');
    alert('Adding new payment method...');
  };

  const handleDownloadInvoice = (date) => {
    console.log('Download invoice clicked for:', date);
    alert(`Downloading invoice for ${date}...`);
  };

  const handleChangePlan = () => {
    console.log('Change plan clicked');
    alert('Opening plan change options...');
  };

  const handleDeleteAccount = () => {
    console.log('Delete account clicked');
    alert('Are you sure you want to delete your account? This action cannot be undone.');
  };

  const handleCardMenu = () => {
    console.log('Card menu clicked');
    alert('Opening card options...');
  };

  return (
    <Layout>
      <Header title="Settings" />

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
            {/* Wallet & Billing Section */}
            <div className="wallet-billing-section">
              {/* Payment Methods */}
              <div className="payment-methods-section">
                <div className="section-header">
                  <h3 className="section-title">Payment Methods</h3>
                  <button className="add-card-btn" onClick={handleAddNewCard}>
                    + Add New Card
                  </button>
                </div>
                <div className="payment-card">
                  <div className="card-info">
                    <div className="card-brand">VISA</div>
                    <div className="card-details">
                      <span className="card-number">Visa ending in 4242</span>
                      <span className="card-expiry">Expires 08/2025</span>
                    </div>
                  </div>
                  <button className="card-menu-btn" onClick={handleCardMenu}>
                    <span className="menu-icon">⋮</span>
                  </button>
                </div>
              </div>

              {/* Billing History */}
              <div className="billing-history-section">
                <h3 className="section-title">Billing History</h3>
                <div className="billing-history-list">
                  {billingHistory.map((item, index) => (
                    <div key={index} className="billing-history-item">
                      <div className="billing-info">
                        <span className="billing-plan">{item.plan}</span>
                        <span className="billing-date">{item.date}</span>
                      </div>
                      <div className="billing-actions">
                        <span className="billing-amount">{item.amount}</span>
                        <button 
                          className="download-btn"
                          onClick={() => handleDownloadInvoice(item.date)}
                        >
                          Download
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Plan */}
              <div className="current-plan-section">
                <h3 className="section-title">Current Plan</h3>
                <div className="plan-card">
                  <div className="plan-header">
                    <div className="plan-info">
                      <h4 className="plan-name">Pro Plan</h4>
                      <span className="plan-billing">Billed monthly</span>
                    </div>
                    <span className="plan-status active">Active</span>
                  </div>
                  <div className="plan-features">
                    {planFeatures.map((feature, index) => (
                      <div key={index} className="feature-item">
                        <span className="feature-check">✓</span>
                        <span className="feature-text">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <button className="change-plan-btn" onClick={handleChangePlan}>
                    Change Plan
                  </button>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="danger-zone-section">
                <h3 className="danger-zone-title">Danger Zone</h3>
                <button className="delete-account-btn" onClick={handleDeleteAccount}>
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>
    </Layout>
  );
}

export default SettingsWalletBilling;
