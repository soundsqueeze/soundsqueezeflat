import React, { useState } from 'react';
import './App.css';
import Layout from './Layout';
import Header from './Header';
import { outreachService } from './services/OutreachService';
import { venueDatabase } from './services/VenueDatabase';
import { analyticsService } from './services/AnalyticsService';
import { venueOnboardingService } from './services/VenueOnboardingService';

function ToursManagement() {
  const [activeTourTab, setActiveTourTab] = useState('all');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createdTours, setCreatedTours] = useState([]);
  const [tourForm, setTourForm] = useState({
    name: '',
    startDate: '',
    endDate: '',
    ticketPrice: '',
    description: ''
  });
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [outreachPackage, setOutreachPackage] = useState(null);
  const [showOutreach, setShowOutreach] = useState(false);
  const [onboardedVenues, setOnboardedVenues] = useState([]);
  const [showOnboardedVenues, setShowOnboardedVenues] = useState(false);

  // Artist analytics data (from signup phase)
  const artistAnalytics = {
    totalFollowers: 125000,
    monthlyListeners: 89000,
    cityData: [
      { city: 'Los Angeles', followers: 25000, streams: 450000, engagement: 0.12 },
      { city: 'New York', followers: 22000, streams: 380000, engagement: 0.15 },
      { city: 'Chicago', followers: 18000, streams: 320000, engagement: 0.10 },
      { city: 'Austin', followers: 15000, streams: 280000, engagement: 0.18 },
      { city: 'Seattle', followers: 12000, streams: 240000, engagement: 0.14 },
      { city: 'Denver', followers: 10000, streams: 200000, engagement: 0.11 },
      { city: 'Nashville', followers: 8000, streams: 180000, engagement: 0.16 },
      { city: 'Portland', followers: 7000, streams: 160000, engagement: 0.13 }
    ]
  };

  // AI-powered ticket sales prediction
  const predictTicketSales = (city, date) => {
    const cityData = artistAnalytics.cityData.find(c => c.city === city);
    if (!cityData) return 0;
    
    // Base prediction on followers, engagement, and seasonal factors
    const baseAttendance = Math.floor(cityData.followers * 0.08); // 8% of followers typically attend
    const engagementMultiplier = 1 + cityData.engagement;
    const seasonalFactor = 1.2; // Assume peak season
    
    return Math.floor(baseAttendance * engagementMultiplier * seasonalFactor);
  };


  // Venue database with capacity and location
  const venues = [
    { id: 1, name: 'The Grand Arena', city: 'Los Angeles', capacity: 15000, type: 'Arena', price: 25000 },
    { id: 2, name: 'Metro Stadium', city: 'Chicago', capacity: 25000, type: 'Stadium', price: 35000 },
    { id: 3, name: 'Brooklyn Bowl', city: 'New York', capacity: 800, type: 'Club', price: 5000 },
    { id: 4, name: 'Red Rocks', city: 'Denver', capacity: 9500, type: 'Amphitheater', price: 15000 },
    { id: 5, name: 'Paramount Theatre', city: 'Seattle', capacity: 2800, type: 'Theater', price: 8000 },
    { id: 6, name: 'ACL Live', city: 'Austin', capacity: 2700, type: 'Theater', price: 7500 },
    { id: 7, name: 'Ryman Auditorium', city: 'Nashville', capacity: 2362, type: 'Theater', price: 7000 },
    { id: 8, name: 'Crystal Ballroom', city: 'Portland', capacity: 1500, type: 'Ballroom', price: 4000 }
  ];

  // AI venue matching algorithm
  const generateVenueRecommendations = (tourData) => {
    const recommendations = [];
    
    artistAnalytics.cityData.forEach(cityData => {
      const predictedAttendance = predictTicketSales(cityData.city, tourData.startDate);
      const suitableVenues = venues.filter(venue => 
        venue.city === cityData.city && 
        venue.capacity >= predictedAttendance * 0.8 && // 80% capacity minimum
        venue.capacity <= predictedAttendance * 1.5   // 150% capacity maximum
      );
      
      if (suitableVenues.length > 0) {
        const bestVenue = suitableVenues.reduce((best, current) => 
          Math.abs(current.capacity - predictedAttendance) < Math.abs(best.capacity - predictedAttendance) 
            ? current : best
        );
        
        recommendations.push({
          city: cityData.city,
          venue: bestVenue,
          predictedAttendance,
          confidence: Math.min(95, 60 + (cityData.engagement * 200)), // Confidence based on engagement
          revenue: predictedAttendance * (tourData.ticketPrice || 50),
          followers: cityData.followers,
          engagement: cityData.engagement
        });
      }
    });
    
    return recommendations.sort((a, b) => b.revenue - a.revenue);
  };

  // Calculate dynamic stats based on created tours
  const upcomingTours = createdTours.filter(tour => tour.status === 'Upcoming').length;

  const tourStats = [
    {
      title: 'Upcoming Shows',
      value: (12 + upcomingTours).toString(),
      subtitle: 'Next 3 months',
      icon: '📅'
    },
    {
      title: 'Past Shows',
      value: '45',
      subtitle: 'Last 12 months',
      icon: '🔄'
    },
    {
      title: 'Pending Shows',
      value: '8',
      subtitle: 'Awaiting confirmation',
      icon: '🕐'
    },
    {
      title: 'Revenue',
      value: '$1.2M',
      subtitle: 'Total earnings',
      icon: '💰'
    }
  ];

  const allTours = [
    {
      id: 1,
      name: 'Summer Tour 2024',
      venue: 'Madison Square Garden',
      city: 'New York',
      startDate: '2024-06-15',
      endDate: '2024-06-15',
      capacity: '20,000',
      ticketPrice: '$75',
      description: 'Epic summer tour kickoff',
      status: 'Upcoming',
      statusType: 'upcoming',
      icon: '🎤',
      details: 'Madison Square Garden, New York • June 15, 2024'
    },
    {
      id: 2,
      name: 'West Coast Leg',
      venue: 'Hollywood Bowl',
      city: 'Los Angeles',
      startDate: '2024-07-20',
      endDate: '2024-07-20',
      capacity: '17,500',
      ticketPrice: '$85',
      description: 'West Coast tour dates',
      status: 'Confirmed',
      statusType: 'confirmed',
      icon: '🎵',
      details: 'Hollywood Bowl, Los Angeles • July 20, 2024'
    },
    {
      id: 3,
      name: 'European Tour',
      venue: 'O2 Arena',
      city: 'London',
      startDate: '2024-08-10',
      endDate: '2024-08-15',
      capacity: '20,000',
      ticketPrice: '£65',
      description: 'International tour expansion',
      status: 'Pending',
      statusType: 'pending',
      icon: '🌍',
      details: 'O2 Arena, London • August 10-15, 2024'
    },
    ...createdTours
  ];

  const handleCreateNewTour = () => {
    setShowCreateForm(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setTourForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGenerateRecommendations = async () => {
    if (!tourForm.name || !tourForm.startDate || !tourForm.ticketPrice) {
      alert('Please fill in tour name, start date, and ticket price to generate recommendations');
      return;
    }

    // Generate AI-powered venue recommendations
    const recommendations = generateVenueRecommendations(tourForm);
    setAiRecommendations(recommendations);
    setShowRecommendations(true);
  };

  const handleSelectRecommendation = (recommendation) => {
    // Simplified version for now
    const newTour = {
      id: Date.now(),
      name: tourForm.name,
      venue: recommendation.venue.name,
      city: recommendation.city,
      startDate: tourForm.startDate,
      endDate: tourForm.endDate,
      capacity: recommendation.venue.capacity,
      ticketPrice: tourForm.ticketPrice,
      description: tourForm.description,
      status: 'Upcoming',
      statusType: 'upcoming',
      predictedAttendance: recommendation.predictedAttendance,
      confidence: recommendation.confidence,
      estimatedRevenue: recommendation.revenue,
      venueType: recommendation.venue.type,
      venuePrice: recommendation.venue.price
    };
  
    setCreatedTours(prev => [newTour, ...prev]);
    console.log('Tour created with AI recommendation:', newTour);
    alert(`Tour created successfully! Predicted attendance: ${recommendation.predictedAttendance} people`);
    setShowCreateForm(false);
    setShowRecommendations(false);
    setTourForm({
      name: '',
      startDate: '',
      endDate: '',
      ticketPrice: '',
      description: ''
    });
  };

  const handleGenerateOutreach = async (tour) => {
    // Generate outreach package for non-onboarded venues
    const packageData = {
      emailTemplate: `Subject: Booking Inquiry - ${tour.name}

Dear ${tour.venue} Team,

I hope this email finds you well. I'm reaching out regarding a potential booking for my upcoming tour.

**Artist Profile:**
- Genre: Pop/Electronic
- Followers: 125,000+ across platforms
- Recent streams: 890,000 monthly listeners
- Strong fan base in ${tour.city}

**Proposed Show Details:**
- Date: ${tour.startDate}
- Expected attendance: ${tour.predictedAttendance} (${tour.confidence * 100}% confidence)
- Ticket price: $${tour.ticketPrice}
- Estimated revenue: $${tour.estimatedRevenue}

**Financial Projections:**
- Venue cost: $${tour.venuePrice}
- Expected revenue: $${tour.estimatedRevenue}
- Net profit: $${tour.estimatedRevenue - tour.venuePrice}

I'd love to discuss this opportunity further. Please let me know your availability for a call.

Best regards,
[Your Name]`,
      pressKit: {
        bio: 'Rising pop artist with 125K+ followers',
        highlights: ['890K monthly listeners', 'Strong social media presence', 'Growing fan base'],
        socialLinks: ['@artistname on all platforms']
      },
      financialProjections: {
        venueCost: tour.venuePrice,
        expectedRevenue: tour.estimatedRevenue,
        netProfit: tour.estimatedRevenue - tour.venuePrice,
        roi: ((tour.estimatedRevenue - tour.venuePrice) / tour.venuePrice * 100).toFixed(1)
      }
    };

    setOutreachPackage(packageData);
    setShowOutreach(true);
  };

  const handleSubmitTour = (e) => {
    e.preventDefault();
    
    // Create new tour object
    const newTour = {
      id: Date.now(), // Simple ID generation
      name: tourForm.name,
      venue: 'TBD',
      city: 'TBD',
      startDate: tourForm.startDate,
      endDate: tourForm.endDate,
      capacity: 'TBD',
      ticketPrice: tourForm.ticketPrice,
      description: tourForm.description,
      status: 'Upcoming',
      statusType: 'upcoming',
      icon: '🎤',
      details: `${tourForm.venue}, ${tourForm.city} • ${tourForm.startDate}${tourForm.endDate ? ` - ${tourForm.endDate}` : ''}`
    };
    
    // Add to created tours
    setCreatedTours(prev => [newTour, ...prev]);
    console.log('Tour created:', newTour);
    alert('Tour created successfully!');
    setShowCreateForm(false);
    setTourForm({
      name: '',
      startDate: '',
      endDate: '',
      ticketPrice: '',
      description: ''
    });
  };

  const handleCancelCreate = () => {
    setShowCreateForm(false);
    setShowRecommendations(false);
    setTourForm({
      name: '',
      startDate: '',
      endDate: '',
      ticketPrice: '',
      description: ''
    });
  };

  const filteredTours = allTours.filter(tour => {
    if (activeTourTab === 'all') return true;
    return tour.statusType === activeTourTab;
  });

  return (
    <Layout>
      <Header title="Tours Management" />

      <div className="tours-management">
        {/* Stats Cards */}
          <div className="stats-grid">
            {tourStats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-content">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-title">{stat.title}</div>
                  <div className="stat-subtitle">{stat.subtitle}</div>
                </div>
              </div>
            ))}
        </div>

        {/* Tour Tabs */}
          <div className="tour-tabs">
          {[
            { id: 'all', label: 'All Tours', count: allTours.length },
            { id: 'upcoming', label: 'Upcoming', count: allTours.filter(t => t.statusType === 'upcoming').length },
            { id: 'confirmed', label: 'Confirmed', count: allTours.filter(t => t.statusType === 'confirmed').length },
            { id: 'pending', label: 'Pending', count: allTours.filter(t => t.statusType === 'pending').length }
          ].map((tab) => (
              <button
                key={tab.id}
                className={`tour-tab ${activeTourTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTourTab(tab.id)}
              >
              {tab.label} ({tab.count})
              </button>
            ))}
          </div>

        {/* Create Tour Button */}
        <div className="create-tour-section">
          <button className="create-tour-btn" onClick={handleCreateNewTour}>
            + Create New Tour
          </button>
                </div>

        {/* Tour Listings */}
        <div className="tour-listings">
          {showCreateForm ? (
            <div className="create-tour-form">
              <div className="form-header">
                <h3>Create New Tour</h3>
                <button className="close-form-btn" onClick={handleCancelCreate}>
                  ✕
                </button>
              </div>
              
              <form onSubmit={handleSubmitTour} className="tour-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Tour Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={tourForm.name}
                      onChange={handleFormChange}
                      required
                      placeholder="Enter tour name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="ticketPrice">Ticket Price ($) *</label>
                    <input
                      type="number"
                      id="ticketPrice"
                      name="ticketPrice"
                      value={tourForm.ticketPrice}
                      onChange={handleFormChange}
                      required
                      placeholder="50"
                      min="1"
                    />
          </div>
        </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="startDate">Start Date *</label>
                    <input
                      type="date"
                      id="startDate"
                      name="startDate"
                      value={tourForm.startDate}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="endDate">End Date</label>
                    <input
                      type="date"
                      id="endDate"
                      name="endDate"
                      value={tourForm.endDate}
                      onChange={handleFormChange}
                    />
            </div>
          </div>

                <div className="form-group">
                  <label htmlFor="description">Description</label>
                  <textarea
                    id="description"
                    name="description"
                    value={tourForm.description}
                    onChange={handleFormChange}
                    placeholder="Tour description (optional)"
                    rows="3"
                  />
                </div>

                <div className="ai-recommendations-section">
                  <button 
                    type="button" 
                    className="generate-recommendations-btn"
                    onClick={handleGenerateRecommendations}
                  >
                    🤖 Generate AI Venue Recommendations
                  </button>
                  <p className="ai-description">
                    Our AI will analyze your fan data and predict ticket sales for each city, then match you with the perfect venues.
                  </p>
                </div>

                {showRecommendations && (
                  <div className="ai-recommendations">
                    <h4>🎯 AI-Powered Venue Recommendations</h4>
                    <div className="recommendations-grid">
                      {aiRecommendations.map((rec, index) => (
                        <div key={index} className="recommendation-card">
                          <div className="recommendation-header">
                            <h5>{rec.city}</h5>
                            <span className="confidence-badge">{rec.confidence}% confidence</span>
                          </div>
                          <div className="venue-info">
                            <h6>{rec.venue.name}</h6>
                            <p>{rec.venue.type} • {rec.venue.capacity.toLocaleString()} capacity</p>
                          </div>
                          <div className="prediction-info">
                            <div className="prediction-item">
                              <span className="label">Predicted Attendance:</span>
                              <span className="value">{rec.predictedAttendance.toLocaleString()}</span>
                            </div>
                            <div className="prediction-item">
                              <span className="label">Estimated Revenue:</span>
                              <span className="value">${rec.revenue.toLocaleString()}</span>
                            </div>
                            <div className="prediction-item">
                              <span className="label">Fan Base:</span>
                              <span className="value">{rec.followers.toLocaleString()} followers</span>
                            </div>
                          </div>
                          <button
                            className="select-venue-btn"
                            onClick={() => handleSelectRecommendation(rec)}
                          >
                            Select This Venue
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="form-actions">
                  <button type="button" className="cancel-btn" onClick={handleCancelCreate}>
                    Cancel
                  </button>
                  <button type="submit" className="submit-btn">
                    Create Tour
                  </button>
                </div>
              </form>
            </div>
          ) : (

            <div className="tour-cards">
              {filteredTours.map((tour) => (
                <div key={tour.id} className="tour-card">
                  <div className="tour-icon">{tour.icon}</div>
                  <div className="tour-content">
                    <div className="tour-header">
                      <h3>{tour.name}</h3>
                      <span className={`tour-status ${tour.statusType}`}>
                        {tour.status}
                      </span>
                    </div>
                    <div className="tour-details">
                      <p>{tour.details}</p>
                      <div className="tour-meta">
                        <span>Capacity: {tour.capacity}</span>
                        <span>Price: {tour.ticketPrice}</span>
                        {tour.predictedAttendance && (
                          <span>Predicted: {tour.predictedAttendance.toLocaleString()} attendees</span>
                        )}
                        {tour.confidence && (
                          <span>Confidence: {tour.confidence}%</span>
                        )}
                      </div>
                    </div>
                </div>
              </div>
            ))}
          </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default ToursManagement;