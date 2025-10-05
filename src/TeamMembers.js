import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './App.css';
import Layout from './Layout';
import Header from './Header';

function TeamMembers() {
  const navigate = useNavigate();
  const location = useLocation();
  const [emailInput, setEmailInput] = useState('');
  const [selectedRole, setSelectedRole] = useState('');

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
    return 'team-members';
  };

  const activeSettingsItem = getActiveSettingsItem();

  const teamMembers = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john@soundsqueeze.com',
      role: 'Admin',
      avatar: '👨‍💼'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah@soundsqueeze.com',
      role: 'Admin',
      avatar: '👩‍💼'
    },
    {
      id: 3,
      name: 'Mike Wilson',
      email: 'mike@soundsqueeze.com',
      role: 'Admin',
      avatar: '👨‍💻'
    }
  ];

  const rolePermissions = [
    {
      permission: 'View Analytics',
      admin: true,
      manager: true,
      teamMember: false
    },
    {
      permission: 'Manage Tours',
      admin: true,
      manager: true,
      teamMember: false
    },
    {
      permission: 'Manage Team',
      admin: true,
      manager: false,
      teamMember: false
    }
  ];

  const handleSettingsClick = (item) => {
    navigate(item.path);
  };

  const handleEmailChange = (e) => {
    setEmailInput(e.target.value);
  };

  const handleRoleChange = (e) => {
    setSelectedRole(e.target.value);
  };

  const handleSendInvitation = () => {
    if (emailInput && selectedRole) {
      console.log('Sending invitation to:', emailInput, 'with role:', selectedRole);
      alert(`Sending invitation to ${emailInput} with role ${selectedRole}`);
      setEmailInput('');
      setSelectedRole('');
    } else {
      alert('Please fill in both email and role');
    }
  };

  const handleRoleUpdate = (memberId, newRole) => {
    console.log('Updating role for member:', memberId, 'to:', newRole);
    alert(`Updating role to ${newRole}`);
  };

  const handleDeleteMember = (memberId, memberName) => {
    console.log('Deleting member:', memberId);
    alert(`Are you sure you want to delete ${memberName}?`);
  };

  const handlePermissionChange = (permission, role) => {
    console.log('Updating permission:', permission, 'for role:', role);
    alert(`Updating ${permission} permission for ${role}`);
  };

  return (
    <Layout>
      <Header title="Team Members" />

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
            {/* Add New Team Member Section */}
            <div className="add-member-section">
              <h3 className="section-title">Add New Team Member</h3>
              <div className="add-member-form">
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Enter email address"
                    value={emailInput}
                    onChange={handleEmailChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Select Role</label>
                  <select
                    className="form-select"
                    value={selectedRole}
                    onChange={handleRoleChange}
                  >
                    <option value="">Select a role</option>
                    <option value="Admin">Admin</option>
                    <option value="Manager">Manager</option>
                    <option value="Team Member">Team Member</option>
                  </select>
                </div>
                <button className="send-invitation-btn" onClick={handleSendInvitation}>
                  Send Invitation
                </button>
              </div>
            </div>

            {/* Current Team Members Section */}
            <div className="current-members-section">
              <h3 className="section-title">Current Team Members</h3>
              <div className="members-list">
                {teamMembers.map((member) => (
                  <div key={member.id} className="member-card">
                    <div className="member-info">
                      <div className="member-avatar">{member.avatar}</div>
                      <div className="member-details">
                        <h4 className="member-name">{member.name}</h4>
                        <p className="member-email">{member.email}</p>
                      </div>
                    </div>
                    <div className="member-actions">
                      <select
                        className="role-select"
                        value={member.role}
                        onChange={(e) => handleRoleUpdate(member.id, e.target.value)}
                      >
                        <option value="Admin">Admin</option>
                        <option value="Manager">Manager</option>
                        <option value="Team Member">Team Member</option>
                      </select>
                      <button
                        className="delete-member-btn"
                        onClick={() => handleDeleteMember(member.id, member.name)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Role Permissions Section */}
            <div className="role-permissions-section">
              <h3 className="section-title">Role Permissions</h3>
              <div className="permissions-table">
                <div className="permissions-header">
                  <div className="permission-column">Permission</div>
                  <div className="role-column">Admin</div>
                  <div className="role-column">Manager</div>
                  <div className="role-column">Team Member</div>
                </div>
                {rolePermissions.map((perm, index) => (
                  <div key={index} className="permission-row">
                    <div className="permission-name">{perm.permission}</div>
                    <div className="permission-checkbox">
                      <input
                        type="checkbox"
                        checked={perm.admin}
                        onChange={() => handlePermissionChange(perm.permission, 'Admin')}
                      />
                    </div>
                    <div className="permission-checkbox">
                      <input
                        type="checkbox"
                        checked={perm.manager}
                        onChange={() => handlePermissionChange(perm.permission, 'Manager')}
                      />
                    </div>
                    <div className="permission-checkbox">
                      <input
                        type="checkbox"
                        checked={perm.teamMember}
                        onChange={() => handlePermissionChange(perm.permission, 'Team Member')}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
    </Layout>
  );
}

export default TeamMembers;
