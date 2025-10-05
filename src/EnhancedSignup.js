import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';
import { socialMediaAPI } from './services/SocialMediaAPI';
import { analyticsService } from './services/AnalyticsService';

function EnhancedSignup() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [signupData, setSignupData] = useState({
    // Step 1: Basic Info
    artistName: '',
    email: '',
    password: '',
    confirmPassword: '',
    genre: '',
    location: '',
    
    // Step 2: Social Media
    spotifyConnected: false,
    instagramConnected: false,
    tiktokConnected: false,
    youtubeConnected: false,
    
    // Step 3: Fan Base Analysis
    totalFollowers: 0,
    monthlyListeners: 0,
    topCities: [],
    engagementRates: {},
    
    // Step 4: Tour Preferences
    venueTypes: [],
    budgetRange: '',
    targetDemographic: '',
    tourExperience: '',
    
    // Step 5: Tour History
    pastTours: [],
    averageAttendance: 0,
    ticketPricing: {}
  });

  const genres = [
    'Pop', 'Rock', 'Hip-Hop', 'Electronic', 'Country', 'R&B', 
    'Jazz', 'Classical', 'Folk', 'Alternative', 'Indie', 'Other'
  ];

  const venueTypes = [
    { id: 'arena', label: 'Large Arenas (10,000+)', icon: '🏟️' },
    { id: 'theater', label: 'Theaters (1,000-5,000)', icon: '🎭' },
    { id: 'club', label: 'Clubs (500-1,500)', icon: '🎵' },
    { id: 'outdoor', label: 'Outdoor Venues', icon: '🌳' },
    { id: 'festival', label: 'Festivals', icon: '🎪' }
  ];

  const budgetRanges = [
    { value: 'under-5k', label: 'Under $5,000' },
    { value: '5k-15k', label: '$5,000 - $15,000' },
    { value: '15k-50k', label: '$15,000 - $50,000' },
    { value: '50k-100k', label: '$50,000 - $100,000' },
    { value: '100k+', label: '$100,000+' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSignupData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleVenueTypeChange = (venueType) => {
    setSignupData(prev => ({
      ...prev,
      venueTypes: prev.venueTypes.includes(venueType)
        ? prev.venueTypes.filter(type => type !== venueType)
        : [...prev.venueTypes, venueType]
    }));
  };

  const handleSocialConnect = async (platform) => {
    try {
      console.log(`Connecting to ${platform}...`);
      
      // Initialize services (commented out for now)
      // AnalyticsService.initialize(SocialMediaAPI, VenueDatabase);
      
      let platformData = null;
      
      // Connect to platform-specific API (commented out for now)
      // switch (platform) {
      //   case 'spotify':
      //     await SocialMediaAPI.connectSpotify();
      //     break;
      //   case 'instagram':
      //     await SocialMediaAPI.connectInstagram();
      //     break;
      //   case 'tiktok':
      //     await SocialMediaAPI.connectTikTok();
      //     break;
      //   case 'youtube':
      //     await SocialMediaAPI.connectYouTube();
      //     break;
      //   default:
      //     throw new Error('Unknown platform');
      // }
      
      // For demo purposes, we'll use mock data
      // In production, this would fetch real data after OAuth
      const mockData = {
        spotify: {
          monthlyListeners: 89000,
          topCities: [
            { city: 'Los Angeles', listeners: 12500, streams: 450000 },
            { city: 'New York', listeners: 11000, streams: 380000 },
            { city: 'Chicago', listeners: 9000, streams: 320000 },
            { city: 'Austin', listeners: 7500, streams: 280000 },
            { city: 'Seattle', listeners: 6000, streams: 240000 }
          ]
        },
        instagram: {
          followers: 45000,
          engagementRate: 0.08,
          topCities: [
            { city: 'Los Angeles', followers: 8000, engagement: 0.12 },
            { city: 'New York', followers: 7000, engagement: 0.15 },
            { city: 'Austin', followers: 5000, engagement: 0.18 }
          ]
        },
        tiktok: {
          followers: 120000,
          engagementRate: 0.15,
          topCities: [
            { city: 'Los Angeles', followers: 15000, engagement: 0.20 },
            { city: 'New York', followers: 12000, engagement: 0.18 },
            { city: 'Austin', followers: 10000, engagement: 0.22 }
          ]
        },
        youtube: {
          subscribers: 25000,
          engagementRate: 0.12,
          topCities: [
            { city: 'Los Angeles', followers: 5000, engagement: 0.15 },
            { city: 'New York', followers: 4000, engagement: 0.18 },
            { city: 'Chicago', followers: 3000, engagement: 0.14 }
          ]
        }
      };

      platformData = mockData[platform];

      // Update signup data with connected platform data
      setSignupData(prev => ({
        ...prev,
        [`${platform}Connected`]: true,
        monthlyListeners: Math.max(prev.monthlyListeners, platformData?.monthlyListeners || platformData?.subscribers || 0),
        totalFollowers: prev.totalFollowers + (platformData?.followers || platformData?.subscribers || 0),
        topCities: mergeCityData(prev.topCities, platformData?.topCities || [])
      }));

      alert(`${platform.charAt(0).toUpperCase() + platform.slice(1)} connected successfully!`);
      
    } catch (error) {
      console.error(`Error connecting to ${platform}:`, error);
      alert(`Failed to connect to ${platform}. Please try again.`);
    }
  };

  const mergeCityData = (existingCities, newCities) => {
    const cityMap = new Map();
    
    // Add existing cities
    existingCities.forEach(city => {
      cityMap.set(city.city, city);
    });
    
    // Merge new cities
    newCities.forEach(city => {
      if (cityMap.has(city.city)) {
        const existing = cityMap.get(city.city);
        cityMap.set(city.city, {
          ...existing,
          followers: (existing.followers || 0) + (city.followers || 0),
          listeners: (existing.listeners || 0) + (city.listeners || 0),
          streams: (existing.streams || 0) + (city.streams || 0),
          engagement: Math.max(existing.engagement || 0, city.engagement || 0)
        });
      } else {
        cityMap.set(city.city, city);
      }
    });
    
    return Array.from(cityMap.values()).sort((a, b) => (b.followers || 0) - (a.followers || 0));
  };

  const handleNextStep = async () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete signup with real-time analytics
      try {
        console.log('Signup completed:', signupData);
        
        // Get real-time analytics (commented out for now)
        // const analytics = await AnalyticsService.getArtistAnalytics('demo-artist-id');
        
        // Enhanced signup data with analytics
        const enhancedSignupData = {
          ...signupData,
          // analytics, // Commented out for now
          timestamp: new Date().toISOString(),
          version: '1.0'
        };
        
        // Save to localStorage
        localStorage.setItem('artistData', JSON.stringify(enhancedSignupData));
        
        // Save analytics separately for quick access (commented out for now)
        // localStorage.setItem('artistAnalytics', JSON.stringify(analytics));
        
        console.log('Enhanced signup data saved:', enhancedSignupData);
        navigate('/dashboard');
        
      } catch (error) {
        console.error('Error completing signup:', error);
        // Fallback to basic signup
        localStorage.setItem('artistData', JSON.stringify(signupData));
        navigate('/dashboard');
      }
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep1 = () => (
    <div className="signup-step">
      <h2>Create Your Artist Account</h2>
      <p>Let's start with the basics</p>
      
      <div className="form-group">
        <label htmlFor="artistName">Artist/Band Name *</label>
        <input
          type="text"
          id="artistName"
          name="artistName"
          value={signupData.artistName}
          onChange={handleInputChange}
          required
          placeholder="Enter your artist or band name"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={signupData.email}
            onChange={handleInputChange}
            required
            placeholder="your.email@example.com"
          />
        </div>
        <div className="form-group">
          <label htmlFor="location">Location *</label>
          <input
            type="text"
            id="location"
            name="location"
            value={signupData.location}
            onChange={handleInputChange}
            required
            placeholder="City, State/Country"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="password">Password *</label>
          <input
            type="password"
            id="password"
            name="password"
            value={signupData.password}
            onChange={handleInputChange}
            required
            placeholder="Create a secure password"
          />
        </div>
        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password *</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={signupData.confirmPassword}
            onChange={handleInputChange}
            required
            placeholder="Confirm your password"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="genre">Primary Genre *</label>
        <select
          id="genre"
          name="genre"
          value={signupData.genre}
          onChange={handleInputChange}
          required
        >
          <option value="">Select your genre</option>
          {genres.map(genre => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="signup-step">
      <h2>Connect Your Social Media</h2>
      <p>Connect your accounts to analyze your fan base and get accurate venue recommendations</p>
      
      <div className="social-connect-grid">
        <div className="social-connect-card">
          <div className="social-icon">🎵</div>
          <h3>Spotify</h3>
          <p>Analyze your streaming data and top cities</p>
          <button 
            className={`connect-btn ${signupData.spotifyConnected ? 'connected' : ''}`}
            onClick={() => handleSocialConnect('spotify')}
          >
            {signupData.spotifyConnected ? '✓ Connected' : 'Connect Spotify'}
          </button>
        </div>

        <div className="social-connect-card">
          <div className="social-icon">📸</div>
          <h3>Instagram</h3>
          <p>Import follower data and engagement rates</p>
          <button 
            className={`connect-btn ${signupData.instagramConnected ? 'connected' : ''}`}
            onClick={() => handleSocialConnect('instagram')}
          >
            {signupData.instagramConnected ? '✓ Connected' : 'Connect Instagram'}
          </button>
        </div>

        <div className="social-connect-card">
          <div className="social-icon">🎬</div>
          <h3>TikTok</h3>
          <p>Get follower demographics and engagement</p>
          <button 
            className={`connect-btn ${signupData.tiktokConnected ? 'connected' : ''}`}
            onClick={() => handleSocialConnect('tiktok')}
          >
            {signupData.tiktokConnected ? '✓ Connected' : 'Connect TikTok'}
          </button>
        </div>

        <div className="social-connect-card">
          <div className="social-icon">📺</div>
          <h3>YouTube</h3>
          <p>Import subscriber count and analytics</p>
          <button 
            className={`connect-btn ${signupData.youtubeConnected ? 'connected' : ''}`}
            onClick={() => handleSocialConnect('youtube')}
          >
            {signupData.youtubeConnected ? '✓ Connected' : 'Connect YouTube'}
          </button>
        </div>
      </div>

      <div className="privacy-note">
        <p>🔒 We only access public data and never post on your behalf. Your data is encrypted and secure.</p>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="signup-step">
      <h2>Your Fan Base Analysis</h2>
      <p>Based on your connected accounts, here's what we found:</p>
      
      <div className="fan-analysis">
        <div className="analysis-stats">
          <div className="stat-card">
            <div className="stat-value">{signupData.totalFollowers.toLocaleString()}</div>
            <div className="stat-label">Total Followers</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{signupData.monthlyListeners.toLocaleString()}</div>
            <div className="stat-label">Monthly Listeners</div>
          </div>
        </div>

        <div className="top-cities">
          <h3>Your Top Cities</h3>
          <div className="cities-list">
            {signupData.topCities.slice(0, 8).map((city, index) => (
              <div key={index} className="city-item">
                <div className="city-name">{city.city}</div>
                <div className="city-stats">
                  <span>{city.followers?.toLocaleString() || city.listeners?.toLocaleString()} followers</span>
                  <span className="engagement">{Math.round((city.engagement || 0) * 100)}% engagement</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="signup-step">
      <h2>Tour Preferences</h2>
      <p>Help us understand your touring style</p>
      
      <div className="form-group">
        <label>Preferred Venue Types</label>
        <div className="venue-types-grid">
          {venueTypes.map(venue => (
            <div 
              key={venue.id}
              className={`venue-type-card ${signupData.venueTypes.includes(venue.id) ? 'selected' : ''}`}
              onClick={() => handleVenueTypeChange(venue.id)}
            >
              <div className="venue-icon">{venue.icon}</div>
              <div className="venue-label">{venue.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="budgetRange">Budget Range per Show</label>
        <select
          id="budgetRange"
          name="budgetRange"
          value={signupData.budgetRange}
          onChange={handleInputChange}
        >
          <option value="">Select budget range</option>
          {budgetRanges.map(budget => (
            <option key={budget.value} value={budget.value}>{budget.label}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="tourExperience">Tour Experience</label>
        <select
          id="tourExperience"
          name="tourExperience"
          value={signupData.tourExperience}
          onChange={handleInputChange}
        >
          <option value="">Select your experience level</option>
          <option value="first-tour">First tour ever</option>
          <option value="local-only">Local shows only</option>
          <option value="regional">Regional touring</option>
          <option value="national">National touring</option>
          <option value="international">International touring</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="targetDemographic">Target Demographic</label>
        <select
          id="targetDemographic"
          name="targetDemographic"
          value={signupData.targetDemographic}
          onChange={handleInputChange}
        >
          <option value="">Select target audience</option>
          <option value="teens">Teens (13-17)</option>
          <option value="young-adults">Young Adults (18-25)</option>
          <option value="adults">Adults (26-40)</option>
          <option value="mature">Mature (40+)</option>
          <option value="all-ages">All Ages</option>
        </select>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="signup-step">
      <h2>Tour History (Optional)</h2>
      <p>Help us improve our predictions with your past tour data</p>
      
      <div className="form-group">
        <label htmlFor="averageAttendance">Average Attendance per Show</label>
        <input
          type="number"
          id="averageAttendance"
          name="averageAttendance"
          value={signupData.averageAttendance}
          onChange={handleInputChange}
          placeholder="e.g., 500"
        />
      </div>

      <div className="form-group">
        <label htmlFor="ticketPrice">Average Ticket Price</label>
        <input
          type="number"
          id="ticketPrice"
          name="ticketPrice"
          value={signupData.ticketPricing.average || ''}
          onChange={(e) => setSignupData(prev => ({
            ...prev,
            ticketPricing: { ...prev.ticketPricing, average: e.target.value }
          }))}
          placeholder="e.g., 25"
        />
      </div>

      <div className="form-group">
        <label>Past Tour Cities (comma-separated)</label>
        <textarea
          placeholder="Los Angeles, New York, Chicago, Austin..."
          rows="3"
        />
      </div>

      <div className="completion-note">
        <h3>🎉 You're Almost Ready!</h3>
        <p>With your fan data and preferences, we can now provide accurate venue recommendations and ticket sales predictions for your tours.</p>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      case 5: return renderStep5();
      default: return renderStep1();
    }
  };

  return (
    <div className="enhanced-signup">
      <div className="signup-container">
        <div className="signup-header">
          <h1>Sound Squeeze</h1>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(currentStep / 5) * 100}%` }}></div>
          </div>
          <div className="step-indicator">
            Step {currentStep} of 5
          </div>
        </div>

        <div className="signup-content">
          {renderCurrentStep()}
        </div>

        <div className="signup-actions">
          {currentStep > 1 && (
            <button className="prev-btn" onClick={handlePrevStep}>
              ← Previous
            </button>
          )}
          <button className="next-btn" onClick={handleNextStep}>
            {currentStep === 5 ? 'Complete Signup' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EnhancedSignup;
