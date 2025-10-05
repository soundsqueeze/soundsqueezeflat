import React, { useState } from 'react';
import './App.css';

function ConnectPlatforms() {
  const [connectedPlatforms, setConnectedPlatforms] = useState({
    spotify: false,
    appleMusic: false,
    youtube: false,
    twitter: false,
    instagram: false
  });

  const musicPlatforms = [
    { id: 'spotify', name: 'Spotify' },
    { id: 'appleMusic', name: 'Apple Music' }
  ];

  const socialPlatforms = [
    { id: 'youtube', name: 'YouTube' },
    { id: 'twitter', name: 'Twitter/X' },
    { id: 'instagram', name: 'Instagram' }
  ];

  const handlePlatformConnect = (platformId) => {
    setConnectedPlatforms(prev => ({
      ...prev,
      [platformId]: !prev[platformId]
    }));
    console.log(`${platformId} connection toggled:`, !connectedPlatforms[platformId]);
  };

  const handleBack = () => {
    console.log('Back clicked');
    alert('Navigate back to Step 2');
  };

  const handleContinue = () => {
    console.log('Continue clicked');
    const connectedCount = Object.values(connectedPlatforms).filter(Boolean).length;
    alert(`Onboarding complete! Connected ${connectedCount} platforms.`);
  };

  return (
    <div className="container">
      <div className="content-area">
        {/* Header */}
        <div className="header">
          <h1 className="brand">Sound Squeeze</h1>
          <div className="progress-indicator">Step 3 of 3</div>
        </div>

        {/* Main Content */}
        <div className="platforms-container">
          <div className="platforms-content">
            <h2 className="platforms-title">Connect Your Platforms</h2>
            <p className="platforms-subtitle">Link your music and social accounts to maximize your insights</p>
            
            {/* Music Platforms Section */}
            <div className="platform-section">
              <h3 className="platform-section-title">Music Platforms</h3>
              <div className="platform-buttons">
                {musicPlatforms.map((platform) => (
                  <button
                    key={platform.id}
                    className={`platform-btn ${connectedPlatforms[platform.id] ? 'connected' : ''}`}
                    onClick={() => handlePlatformConnect(platform.id)}
                  >
                    {platform.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Social Media Section */}
            <div className="platform-section">
              <h3 className="platform-section-title">Social Media</h3>
              <div className="platform-buttons">
                {socialPlatforms.map((platform) => (
                  <button
                    key={platform.id}
                    className={`platform-btn ${connectedPlatforms[platform.id] ? 'connected' : ''}`}
                    onClick={() => handlePlatformConnect(platform.id)}
                  >
                    {platform.name}
                  </button>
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
            Continue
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

export default ConnectPlatforms;
