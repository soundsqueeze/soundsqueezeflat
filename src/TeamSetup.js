import React, { useState } from 'react';
import './App.css';

function TeamSetup() {
  const [selectedTeamSize, setSelectedTeamSize] = useState('');
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'Alex Morgan', role: 'Tour Manager' },
    { id: 2, name: 'Sarah Chen', role: 'Sound Engineer' }
  ]);

  const teamSizeOptions = [
    { id: 'solo', label: 'Solo Artist', description: 'Just me' },
    { id: 'small', label: 'Small Team', description: '2-5 people' },
    { id: 'large', label: 'Large Team', description: '6+ people' }
  ];

  const handleTeamSizeSelect = (sizeId) => {
    setSelectedTeamSize(sizeId);
    console.log('Team size selected:', sizeId);
  };

  const handleAddMember = () => {
    console.log('Add member clicked');
    alert('Add member functionality - would open member form');
  };

  const handleBack = () => {
    console.log('Back clicked');
    alert('Navigate back to Step 1');
  };

  const handleContinue = () => {
    console.log('Continue clicked');
    alert('Navigate to Step 3');
  };

  const handleRemoveMember = (memberId) => {
    setTeamMembers(prev => prev.filter(member => member.id !== memberId));
    console.log('Member removed:', memberId);
  };

  return (
    <div className="container">
      <div className="content-area">
        {/* Header */}
        <div className="header">
          <h1 className="brand">Sound Squeeze</h1>
          <div className="progress-indicator">Step 2 of 3</div>
        </div>

        {/* Main Content */}
        <div className="team-setup-container">
          <div className="team-setup-content">
            {/* Team Size Section */}
            <div className="team-size-section">
              <h2 className="section-title">How large is your team?</h2>
              <div className="team-size-cards">
                {teamSizeOptions.map((option) => (
                  <div
                    key={option.id}
                    className={`team-size-card ${selectedTeamSize === option.id ? 'selected' : ''}`}
                    onClick={() => handleTeamSizeSelect(option.id)}
                  >
                    <h3 className="card-title">{option.label}</h3>
                    <p className="card-description">{option.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Team Members Section */}
            <div className="team-members-section">
              <div className="section-header">
                <h2 className="section-title">Add team members</h2>
                <button className="add-member-btn" onClick={handleAddMember}>
                  + Add Member
                </button>
              </div>
              
              <div className="team-members-list">
                {teamMembers.map((member) => (
                  <div key={member.id} className="team-member-card">
                    <div className="member-info">
                      <h3 className="member-name">{member.name}</h3>
                      <p className="member-role">{member.role}</p>
                    </div>
                    <button 
                      className="remove-member-btn"
                      onClick={() => handleRemoveMember(member.id)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="navigation-buttons">
          <button className="back-btn" onClick={handleBack}>
            Back
          </button>
          <button className="continue-btn" onClick={handleContinue}>
            Continue →
          </button>
        </div>

        {/* Footer */}
        <div className="footer">
          <p className="copyright">© 2025 Sound Squeeze. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default TeamSetup;
