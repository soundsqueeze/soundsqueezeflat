// Venue Database Integration Service
class VenueDatabase {
  constructor() {
    this.apiKey = process.env.REACT_APP_VENUE_API_KEY;
    this.baseUrl = process.env.REACT_APP_VENUE_API_URL || 'https://api.venues.com';
    this.songkickApiKey = process.env.REACT_APP_SONGKICK_API_KEY;
    this.spotifyVenueApiKey = process.env.REACT_APP_SPOTIFY_VENUE_API_KEY;
  }

  // Search venues by location and criteria
  async searchVenues(criteria) {
    const {
      city,
      state,
      country,
      capacity,
      venueType,
      amenities,
      budget,
      dateRange
    } = criteria;

    try {
      const params = new URLSearchParams({
        city: city || '',
        state: state || '',
        country: country || 'US',
        min_capacity: capacity?.min || 0,
        max_capacity: capacity?.max || 100000,
        venue_type: venueType || '',
        amenities: amenities?.join(',') || '',
        max_price: budget?.max || 1000000,
        min_price: budget?.min || 0,
        start_date: dateRange?.start || '',
        end_date: dateRange?.end || ''
      });

      const response = await fetch(`${this.baseUrl}/venues/search?${params}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Venue API Error: ${response.status}`);
      }

      const data = await response.json();
      return this.processVenueData(data);
    } catch (error) {
      console.error('Venue Search Error:', error);
      // Fallback to mock data for development
      return this.getMockVenueData(criteria);
    }
  }

  // Get venue details by ID
  async getVenueDetails(venueId) {
    try {
      const response = await fetch(`${this.baseUrl}/venues/${venueId}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Venue Details API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Venue Details Error:', error);
      return this.getMockVenueDetails(venueId);
    }
  }

  // Check venue availability
  async checkAvailability(venueId, dateRange) {
    try {
      const response = await fetch(`${this.baseUrl}/venues/${venueId}/availability`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          start_date: dateRange.start,
          end_date: dateRange.end,
          duration_hours: dateRange.duration || 4
        })
      });

      if (!response.ok) {
        throw new Error(`Availability API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Availability Check Error:', error);
      return this.getMockAvailability(venueId, dateRange);
    }
  }

  // Get pricing information
  async getVenuePricing(venueId, eventDetails) {
    try {
      const response = await fetch(`${this.baseUrl}/venues/${venueId}/pricing`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          event_date: eventDetails.date,
          duration_hours: eventDetails.duration,
          expected_attendance: eventDetails.attendance,
          event_type: eventDetails.type,
          additional_services: eventDetails.services || []
        })
      });

      if (!response.ok) {
        throw new Error(`Pricing API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Pricing Error:', error);
      return this.getMockPricing(venueId, eventDetails);
    }
  }

  // Get venue reviews and ratings
  async getVenueReviews(venueId) {
    try {
      const response = await fetch(`${this.baseUrl}/venues/${venueId}/reviews`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Reviews API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Reviews Error:', error);
      return this.getMockReviews(venueId);
    }
  }

  // Get similar venues
  async getSimilarVenues(venueId, limit = 5) {
    try {
      const response = await fetch(`${this.baseUrl}/venues/${venueId}/similar?limit=${limit}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Similar Venues API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Similar Venues Error:', error);
      return this.getMockSimilarVenues(venueId, limit);
    }
  }

  // AI-powered venue matching
  async getAIVenueRecommendations(artistProfile, tourCriteria) {
    try {
      const response = await fetch(`${this.baseUrl}/ai/recommendations`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          artist_profile: artistProfile,
          tour_criteria: tourCriteria,
          algorithm: 'enhanced_matching'
        })
      });

      if (!response.ok) {
        throw new Error(`AI Recommendations API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('AI Recommendations Error:', error);
      return this.getMockAIRecommendations(artistProfile, tourCriteria);
    }
  }

  // Process venue data for consistency
  processVenueData(rawData) {
    return {
      venues: rawData.venues?.map(venue => ({
        id: venue.id,
        name: venue.name,
        city: venue.city,
        state: venue.state,
        country: venue.country,
        capacity: venue.capacity,
        venueType: venue.venue_type,
        amenities: venue.amenities || [],
        pricing: {
          basePrice: venue.base_price,
          priceRange: venue.price_range,
          currency: venue.currency || 'USD'
        },
        rating: venue.rating,
        reviewCount: venue.review_count,
        images: venue.images || [],
        description: venue.description,
        contact: venue.contact,
        location: {
          address: venue.address,
          coordinates: venue.coordinates,
          timezone: venue.timezone
        },
        availability: venue.availability,
        features: venue.features || []
      })) || [],
      totalResults: rawData.total_results || 0,
      page: rawData.page || 1,
      hasMore: rawData.has_more || false
    };
  }

  // Mock data for development
  getMockVenueData(criteria) {
    const mockVenues = [
      {
        id: 1,
        name: 'The Grand Arena',
        city: 'Los Angeles',
        state: 'CA',
        country: 'US',
        capacity: 15000,
        venueType: 'Arena',
        amenities: ['Parking', 'Catering', 'Sound System', 'Lighting', 'Backstage'],
        pricing: {
          basePrice: 25000,
          priceRange: { min: 20000, max: 35000 },
          currency: 'USD'
        },
        rating: 4.8,
        reviewCount: 128,
        images: ['arena1.jpg', 'arena2.jpg'],
        description: 'State-of-the-art arena with world-class acoustics and amenities.',
        contact: {
          phone: '(555) 123-4567',
          email: 'bookings@grandarena.com',
          website: 'https://grandarena.com'
        },
        location: {
          address: '123 Arena Blvd, Los Angeles, CA 90210',
          coordinates: { lat: 34.0522, lng: -118.2437 },
          timezone: 'America/Los_Angeles'
        },
        availability: {
          nextAvailable: '2024-08-15',
          blackoutDates: ['2024-12-25', '2024-12-31']
        },
        features: ['VIP Suites', 'Concessions', 'Merchandise', 'Accessibility']
      },
      {
        id: 2,
        name: 'Metro Stadium',
        city: 'Chicago',
        state: 'IL',
        country: 'US',
        capacity: 25000,
        venueType: 'Stadium',
        amenities: ['Parking', 'Catering', 'Sound System', 'Lighting', 'Security'],
        pricing: {
          basePrice: 35000,
          priceRange: { min: 30000, max: 50000 },
          currency: 'USD'
        },
        rating: 4.6,
        reviewCount: 89,
        images: ['stadium1.jpg', 'stadium2.jpg'],
        description: 'Historic stadium with modern amenities and excellent acoustics.',
        contact: {
          phone: '(555) 987-6543',
          email: 'events@metrostadium.com',
          website: 'https://metrostadium.com'
        },
        location: {
          address: '456 Stadium Way, Chicago, IL 60601',
          coordinates: { lat: 41.8781, lng: -87.6298 },
          timezone: 'America/Chicago'
        },
        availability: {
          nextAvailable: '2024-09-01',
          blackoutDates: ['2024-10-15', '2024-11-01']
        },
        features: ['Field Access', 'Locker Rooms', 'Press Box', 'Accessibility']
      },
      {
        id: 3,
        name: 'Brooklyn Bowl',
        city: 'New York',
        state: 'NY',
        country: 'US',
        capacity: 800,
        venueType: 'Club',
        amenities: ['Sound System', 'Lighting', 'Bar', 'Food'],
        pricing: {
          basePrice: 5000,
          priceRange: { min: 3000, max: 8000 },
          currency: 'USD'
        },
        rating: 4.4,
        reviewCount: 156,
        images: ['bowl1.jpg', 'bowl2.jpg'],
        description: 'Intimate venue with bowling lanes and live music.',
        contact: {
          phone: '(555) 246-8135',
          email: 'bookings@brooklynbowl.com',
          website: 'https://brooklynbowl.com'
        },
        location: {
          address: '61 Wythe Ave, Brooklyn, NY 11249',
          coordinates: { lat: 40.7128, lng: -74.0060 },
          timezone: 'America/New_York'
        },
        availability: {
          nextAvailable: '2024-07-20',
          blackoutDates: ['2024-08-15', '2024-09-01']
        },
        features: ['Bowling', 'Full Bar', 'Restaurant', 'Dance Floor']
      }
    ];

    // Filter based on criteria
    let filteredVenues = mockVenues;

    if (criteria.city) {
      filteredVenues = filteredVenues.filter(venue => 
        venue.city.toLowerCase().includes(criteria.city.toLowerCase())
      );
    }

    if (criteria.capacity) {
      filteredVenues = filteredVenues.filter(venue => 
        venue.capacity >= criteria.capacity.min && 
        venue.capacity <= criteria.capacity.max
      );
    }

    if (criteria.venueType) {
      filteredVenues = filteredVenues.filter(venue => 
        venue.venueType.toLowerCase() === criteria.venueType.toLowerCase()
      );
    }

    if (criteria.budget) {
      filteredVenues = filteredVenues.filter(venue => 
        venue.pricing.basePrice >= criteria.budget.min && 
        venue.pricing.basePrice <= criteria.budget.max
      );
    }

    return {
      venues: filteredVenues,
      totalResults: filteredVenues.length,
      page: 1,
      hasMore: false
    };
  }

  getMockVenueDetails(venueId) {
    const venues = this.getMockVenueData({}).venues;
    return venues.find(venue => venue.id === parseInt(venueId)) || null;
  }

  getMockAvailability(venueId, dateRange) {
    return {
      available: Math.random() > 0.3, // 70% chance of availability
      alternativeDates: [
        '2024-08-20',
        '2024-08-25',
        '2024-09-05'
      ],
      conflicts: [],
      notes: 'Venue available for your requested dates.'
    };
  }

  getMockPricing(venueId, eventDetails) {
    const basePrice = Math.floor(Math.random() * 20000) + 5000;
    return {
      basePrice,
      additionalServices: [
        { name: 'Sound Engineer', price: 500 },
        { name: 'Lighting Technician', price: 300 },
        { name: 'Security', price: 200 }
      ],
      totalPrice: basePrice + 1000,
      currency: 'USD',
      paymentTerms: '50% deposit required',
      cancellationPolicy: 'Full refund 30 days prior'
    };
  }

  getMockReviews(venueId) {
    return {
      averageRating: 4.5,
      totalReviews: 89,
      reviews: [
        {
          id: 1,
          rating: 5,
          comment: 'Amazing venue with great acoustics!',
          author: 'John D.',
          date: '2024-01-15'
        },
        {
          id: 2,
          rating: 4,
          comment: 'Good venue, parking was a bit limited.',
          author: 'Sarah M.',
          date: '2024-01-10'
        }
      ]
    };
  }

  getMockSimilarVenues(venueId, limit) {
    const allVenues = this.getMockVenueData({}).venues;
    return allVenues
      .filter(venue => venue.id !== venueId)
      .slice(0, limit);
  }

  getMockAIRecommendations(artistProfile, tourCriteria) {
    const recommendations = [];
    const venues = this.getMockVenueData(tourCriteria).venues;

    venues.forEach(venue => {
      const matchScore = Math.random() * 100;
      const predictedAttendance = Math.floor(artistProfile.totalFollowers * 0.08);
      const revenue = predictedAttendance * (tourCriteria.ticketPrice || 50);

      recommendations.push({
        venue,
        matchScore: Math.round(matchScore),
        predictedAttendance,
        estimatedRevenue: revenue,
        confidence: Math.min(95, 60 + Math.random() * 35),
        reasons: [
          'High fan base in this city',
          'Venue capacity matches predicted attendance',
          'Good engagement rate in this market'
        ]
      });
    });

    return recommendations.sort((a, b) => b.matchScore - a.matchScore);
  }
}

const venueDatabase = new VenueDatabase();
export default venueDatabase;
