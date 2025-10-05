import React, { useState } from 'react';
import './App.css';

function ArtistProfile() {
  const [formData, setFormData] = useState({
    artistName: '',
    country: '',
    city: '',
    primaryGenre: '',
    secondaryGenre: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContinue = (e) => {
    e.preventDefault();
    console.log('Continue clicked with:', formData);
    alert(`Continuing to Step 2 with: ${formData.artistName}`);
  };

  const handleProfileUpload = () => {
    console.log('Profile picture upload clicked');
    alert('Profile picture upload clicked');
  };

  return (
    <div className="container">
      <div className="content-area">
        {/* Header */}
        <div className="header">
          <h1 className="brand">Sound Squeeze</h1>
          <div className="progress-indicator">Step 1 of 3</div>
        </div>

        {/* Artist Profile Form */}
        <div className="profile-form-container">
          <div className="profile-form">
            <h2 className="profile-title">Create Your Artist Profile</h2>
            <p className="profile-subtitle">Let's get you set up on Sound Squeeze</p>
            
            {/* Profile Picture Upload */}
            <div className="profile-picture-section">
              <div className="profile-picture-container">
                <div className="profile-picture-placeholder">
                  <div className="camera-icon">📷</div>
                </div>
                <button className="add-picture-btn" onClick={handleProfileUpload}>
                  <span className="plus-icon">+</span>
                </button>
              </div>
              <p className="upload-text">Upload Profile Picture</p>
            </div>

            <form className="form" onSubmit={handleContinue}>
              {/* Artist/Band Name */}
              <div className="input-group">
                <label htmlFor="artistName" className="input-label">Artist/Band Name</label>
                <input 
                  type="text" 
                  id="artistName" 
                  name="artistName"
                  className="input-field" 
                  placeholder="Enter your artist or band name"
                  value={formData.artistName}
                  onChange={handleInputChange}
                />
              </div>

              {/* Location */}
              <div className="input-group">
                <label className="input-label">Location</label>
                <div className="location-inputs">
                  <select 
                    name="country" 
                    className="input-field select-field" 
                    value={formData.country}
                    onChange={handleInputChange}
                  >
                    <option value="">Select Country</option>
                    <option value="US">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="CA">Canada</option>
                    <option value="AU">Australia</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="JP">Japan</option>
                  </select>
                  <input 
                    type="text" 
                    name="city"
                    className="input-field city-field" 
                    placeholder="City"
                    value={formData.city}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Primary Genre */}
              <div className="input-group">
                <label htmlFor="primaryGenre" className="input-label">Primary Genre</label>
                <select 
                  id="primaryGenre" 
                  name="primaryGenre"
                  className="input-field select-field" 
                  value={formData.primaryGenre}
                  onChange={handleInputChange}
                >
                  <option value="">Select Primary Genre</option>
                  <option value="rock">Rock</option>
                  <option value="pop">Pop</option>
                  <option value="hip-hop">Hip Hop</option>
                  <option value="electronic">Electronic</option>
                  <option value="jazz">Jazz</option>
                  <option value="classical">Classical</option>
                  <option value="country">Country</option>
                  <option value="r&b">R&B</option>
                  <option value="reggae">Reggae</option>
                  <option value="blues">Blues</option>
                </select>
              </div>

              {/* Secondary Genre */}
              <div className="input-group">
                <label htmlFor="secondaryGenre" className="input-label">Secondary Genre (Optional)</label>
                <select 
                  id="secondaryGenre" 
                  name="secondaryGenre"
                  className="input-field select-field" 
                  value={formData.secondaryGenre}
                  onChange={handleInputChange}
                >
                  <option value="">Select Secondary Genre</option>
                  <option value="rock">Rock</option>
                  <option value="pop">Pop</option>
                  <option value="hip-hop">Hip Hop</option>
                  <option value="electronic">Electronic</option>
                  <option value="jazz">Jazz</option>
                  <option value="classical">Classical</option>
                  <option value="country">Country</option>
                  <option value="r&b">R&B</option>
                  <option value="reggae">Reggae</option>
                  <option value="blues">Blues</option>
                </select>
              </div>
              
              <button type="submit" className="continue-btn">Continue</button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <p className="copyright">© 2025 Sound Squeeze. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default ArtistProfile;
