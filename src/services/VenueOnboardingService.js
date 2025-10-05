// Venue Onboarding Service for Pre-Negotiated Deals
class VenueOnboardingService {
  constructor() {
    this.venueDatabase = null;
    this.analyticsService = null;
    this.onboardedVenues = new Map();
  }

  // Initialize services
  initialize(venueDatabase, analyticsService) {
    this.venueDatabase = venueDatabase;
    this.analyticsService = analyticsService;
  }

  // Onboard a new venue with pre-negotiated terms
  async onboardVenue(venueData, terms) {
    try {
      const venueId = `venue_${Date.now()}`;
      
      const onboardedVenue = {
        id: venueId,
        ...venueData,
        terms: {
          ...terms,
          status: 'active',
          onboardedDate: new Date().toISOString(),
          lastUpdated: new Date().toISOString()
        },
        autoBooking: {
          enabled: true,
          requirements: this.generateAutoBookingRequirements(venueData, terms),
          approvalProcess: this.generateApprovalProcess(venueData, terms)
        }
      };

      // Store in local storage (in production, this would be a database)
      const existingVenues = JSON.parse(localStorage.getItem('onboardedVenues') || '[]');
      existingVenues.push(onboardedVenue);
      localStorage.setItem('onboardedVenues', JSON.stringify(existingVenues));

      this.onboardedVenues.set(venueId, onboardedVenue);
      
      return onboardedVenue;
    } catch (error) {
      console.error('Error onboarding venue:', error);
      throw error;
    }
  }

  // Check if venue is onboarded and available for auto-booking
  async checkVenueAvailability(venueId, artistProfile, tourDetails) {
    try {
      const onboardedVenues = JSON.parse(localStorage.getItem('onboardedVenues') || '[]');
      const venue = onboardedVenues.find(v => v.id === venueId);
      
      if (!venue || !venue.autoBooking.enabled) {
        return { available: false, reason: 'Venue not onboarded or auto-booking disabled' };
      }

      // Check if artist meets venue requirements
      const requirements = venue.autoBooking.requirements;
      const artistEligibility = await this.checkArtistEligibility(artistProfile, requirements);
      
      if (!artistEligibility.eligible) {
        return { 
          available: false, 
          reason: artistEligibility.reason,
          requirements: requirements
        };
      }

      // Check venue availability
      const availability = await this.venueDatabase.checkAvailability(venueId, {
        start: tourDetails.startDate,
        end: tourDetails.endDate,
        duration: tourDetails.duration || 4
      });

      if (!availability.available) {
        return { 
          available: false, 
          reason: 'Venue not available for requested dates',
          alternativeDates: availability.alternativeDates
        };
      }

      // Calculate pricing based on pre-negotiated terms
      const pricing = this.calculateAutoBookingPricing(venue, artistProfile, tourDetails);

      return {
        available: true,
        venue: venue,
        pricing: pricing,
        terms: venue.terms,
        nextSteps: this.generateAutoBookingNextSteps(venue, artistProfile, tourDetails)
      };
    } catch (error) {
      console.error('Error checking venue availability:', error);
      return { available: false, reason: 'Error checking availability' };
    }
  }

  // Process auto-booking request
  async processAutoBooking(venueId, artistProfile, tourDetails) {
    try {
      const availability = await this.checkVenueAvailability(venueId, artistProfile, tourDetails);
      
      if (!availability.available) {
        throw new Error(availability.reason);
      }

      // Create booking request
      const bookingRequest = {
        id: `booking_${Date.now()}`,
        venueId: venueId,
        artistId: artistProfile.id,
        artistName: artistProfile.name,
        tourDetails: tourDetails,
        pricing: availability.pricing,
        terms: availability.terms,
        status: 'pending',
        requestedDate: new Date().toISOString(),
        estimatedResponseTime: this.calculateResponseTime(availability.venue)
      };

      // Store booking request
      const existingBookings = JSON.parse(localStorage.getItem('bookingRequests') || '[]');
      existingBookings.push(bookingRequest);
      localStorage.setItem('bookingRequests', JSON.stringify(existingBookings));

      // Send notification to venue (in production, this would be an API call)
      await this.notifyVenue(availability.venue, bookingRequest);

      return bookingRequest;
    } catch (error) {
      console.error('Error processing auto-booking:', error);
      throw error;
    }
  }

  // Check if artist meets venue requirements
  async checkArtistEligibility(artistProfile, requirements) {
    const eligibility = {
      eligible: true,
      reason: null,
      missingRequirements: []
    };

    // Check follower requirements
    if (requirements.minFollowers && artistProfile.totalFollowers < requirements.minFollowers) {
      eligibility.eligible = false;
      eligibility.missingRequirements.push(`Minimum ${requirements.minFollowers} followers required`);
    }

    // Check genre requirements
    if (requirements.allowedGenres && !requirements.allowedGenres.includes(artistProfile.genre)) {
      eligibility.eligible = false;
      eligibility.missingRequirements.push(`Genre must be one of: ${requirements.allowedGenres.join(', ')}`);
    }

    // Check engagement requirements
    if (requirements.minEngagement && artistProfile.engagementRate < requirements.minEngagement) {
      eligibility.eligible = false;
      eligibility.missingRequirements.push(`Minimum ${(requirements.minEngagement * 100).toFixed(1)}% engagement rate required`);
    }

    // Check city requirements
    if (requirements.requiredCities && !requirements.requiredCities.includes(artistProfile.location)) {
      eligibility.eligible = false;
      eligibility.missingRequirements.push(`Must be based in one of: ${requirements.requiredCities.join(', ')}`);
    }

    if (!eligibility.eligible) {
      eligibility.reason = `Artist does not meet venue requirements: ${eligibility.missingRequirements.join(', ')}`;
    }

    return eligibility;
  }

  // Calculate auto-booking pricing
  calculateAutoBookingPricing(venue, artistProfile, tourDetails) {
    const basePrice = venue.terms.basePrice;
    const capacity = venue.capacity;
    const expectedAttendance = this.calculateExpectedAttendance(artistProfile, venue);
    
    // Apply venue-specific pricing rules
    let finalPrice = basePrice;
    
    // Volume discount
    if (expectedAttendance > capacity * 0.8) {
      finalPrice *= 0.9; // 10% discount for high attendance
    }
    
    // Genre-based pricing
    const genreMultiplier = this.getGenreMultiplier(artistProfile.genre, venue.terms.genrePricing);
    finalPrice *= genreMultiplier;
    
    // Seasonal pricing
    const seasonalMultiplier = this.getSeasonalMultiplier(tourDetails.startDate, venue.terms.seasonalPricing);
    finalPrice *= seasonalMultiplier;
    
    return {
      basePrice: basePrice,
      finalPrice: Math.round(finalPrice),
      currency: venue.terms.currency || 'USD',
      breakdown: {
        basePrice: basePrice,
        volumeDiscount: expectedAttendance > capacity * 0.8 ? 0.1 : 0,
        genreMultiplier: genreMultiplier,
        seasonalMultiplier: seasonalMultiplier
      },
      paymentTerms: venue.terms.paymentTerms,
      cancellationPolicy: venue.terms.cancellationPolicy
    };
  }

  // Generate auto-booking requirements
  generateAutoBookingRequirements(venue, terms) {
    return {
      minFollowers: terms.minFollowers || 1000,
      maxFollowers: terms.maxFollowers || 1000000,
      allowedGenres: terms.allowedGenres || ['Pop', 'Rock', 'Hip-Hop', 'Electronic'],
      minEngagement: terms.minEngagement || 0.03,
      requiredCities: terms.requiredCities || [],
      minAdvanceBooking: terms.minAdvanceBooking || 30, // days
      maxAdvanceBooking: terms.maxAdvanceBooking || 365, // days
      technicalRequirements: terms.technicalRequirements || [],
      insuranceRequired: terms.insuranceRequired || false
    };
  }

  // Generate approval process
  generateApprovalProcess(venue, terms) {
    return {
      autoApprove: terms.autoApprove || false,
      approvalTimeframe: terms.approvalTimeframe || '24-48 hours',
      requiredApprovals: terms.requiredApprovals || ['venue_manager'],
      escalationRules: terms.escalationRules || [],
      rejectionReasons: terms.rejectionReasons || []
    };
  }

  // Generate auto-booking next steps
  generateAutoBookingNextSteps(venue, artistProfile, tourDetails) {
    return [
      {
        step: 1,
        action: 'Submit Booking Request',
        timeline: 'Immediately',
        description: 'Submit your booking request with all required information'
      },
      {
        step: 2,
        action: 'Venue Review',
        timeline: venue.autoBooking.approvalProcess.approvalTimeframe,
        description: 'Venue will review your request and respond'
      },
      {
        step: 3,
        action: 'Contract Signing',
        timeline: 'Within 48 hours of approval',
        description: 'Sign the venue contract and make initial payment'
      },
      {
        step: 4,
        action: 'Event Confirmation',
        timeline: 'Final confirmation 7 days before event',
        description: 'Final event details and logistics confirmation'
      }
    ];
  }

  // Calculate expected attendance
  calculateExpectedAttendance(artistProfile, venue) {
    const cityData = artistProfile.topCities?.find(city => city.city === venue.city);
    const followers = cityData?.followers || (artistProfile.totalFollowers * 0.1);
    const engagement = cityData?.engagement || 0.1;
    
    return Math.floor(followers * 0.08 * (1 + engagement));
  }

  // Get genre multiplier for pricing
  getGenreMultiplier(genre, genrePricing) {
    if (!genrePricing || !genrePricing[genre]) return 1.0;
    return genrePricing[genre];
  }

  // Get seasonal multiplier for pricing
  getSeasonalMultiplier(date, seasonalPricing) {
    if (!seasonalPricing) return 1.0;
    
    const month = new Date(date).getMonth();
    const seasonalFactors = {
      0: 0.8,  // January
      1: 0.9,  // February
      2: 1.0,  // March
      3: 1.1,  // April
      4: 1.2,  // May
      5: 1.3,  // June
      6: 1.4,  // July
      7: 1.3,  // August
      8: 1.1,  // September
      9: 1.0,  // October
      10: 0.9, // November
      11: 0.8  // December
    };
    
    return seasonalFactors[month] || 1.0;
  }

  // Calculate response time
  calculateResponseTime(venue) {
    if (venue.autoBooking.approvalProcess.autoApprove) {
      return 'Immediate';
    }
    return venue.autoBooking.approvalProcess.approvalTimeframe;
  }

  // Notify venue of booking request
  async notifyVenue(venue, bookingRequest) {
    // In production, this would send an email/notification to the venue
    console.log(`Notifying venue ${venue.name} of booking request:`, bookingRequest);
    
    // Simulate notification
    return {
      sent: true,
      method: 'email',
      recipient: venue.contact?.email || 'bookings@venue.com',
      timestamp: new Date().toISOString()
    };
  }

  // Get all onboarded venues
  async getOnboardedVenues() {
    try {
      const venues = JSON.parse(localStorage.getItem('onboardedVenues') || '[]');
      return venues.filter(venue => venue.terms.status === 'active');
    } catch (error) {
      console.error('Error getting onboarded venues:', error);
      return [];
    }
  }

  // Get venue by ID
  async getVenueById(venueId) {
    try {
      const venues = JSON.parse(localStorage.getItem('onboardedVenues') || '[]');
      return venues.find(venue => venue.id === venueId);
    } catch (error) {
      console.error('Error getting venue by ID:', error);
      return null;
    }
  }

  // Update venue terms
  async updateVenueTerms(venueId, newTerms) {
    try {
      const venues = JSON.parse(localStorage.getItem('onboardedVenues') || '[]');
      const venueIndex = venues.findIndex(venue => venue.id === venueId);
      
      if (venueIndex === -1) {
        throw new Error('Venue not found');
      }
      
      venues[venueIndex].terms = {
        ...venues[venueIndex].terms,
        ...newTerms,
        lastUpdated: new Date().toISOString()
      };
      
      localStorage.setItem('onboardedVenues', JSON.stringify(venues));
      return venues[venueIndex];
    } catch (error) {
      console.error('Error updating venue terms:', error);
      throw error;
    }
  }

  // Deactivate venue
  async deactivateVenue(venueId) {
    try {
      const venues = JSON.parse(localStorage.getItem('onboardedVenues') || '[]');
      const venueIndex = venues.findIndex(venue => venue.id === venueId);
      
      if (venueIndex === -1) {
        throw new Error('Venue not found');
      }
      
      venues[venueIndex].terms.status = 'inactive';
      venues[venueIndex].autoBooking.enabled = false;
      venues[venueIndex].terms.lastUpdated = new Date().toISOString();
      
      localStorage.setItem('onboardedVenues', JSON.stringify(venues));
      return venues[venueIndex];
    } catch (error) {
      console.error('Error deactivating venue:', error);
      throw error;
    }
  }
}

const venueOnboardingService = new VenueOnboardingService();
export default venueOnboardingService;
