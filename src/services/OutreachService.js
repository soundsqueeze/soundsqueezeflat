// Artist Outreach Service for Direct Venue Communication
class OutreachService {
  constructor() {
    this.venueDatabase = null;
    this.analyticsService = null;
  }

  // Initialize services
  initialize(venueDatabase, analyticsService) {
    this.venueDatabase = venueDatabase;
    this.analyticsService = analyticsService;
  }

  // Generate outreach package for venue
  async generateOutreachPackage(artistProfile, venue, tourDetails) {
    try {
      // Get artist analytics
      const analytics = await this.analyticsService.getArtistAnalytics(artistProfile.id);
      
      // Calculate predicted attendance and revenue
      const predictions = this.calculateVenuePredictions(analytics, venue, tourDetails);
      
      // Generate outreach materials
      const outreachPackage = {
        venue: venue,
        artist: artistProfile,
        predictions: predictions,
        outreachMaterials: {
          emailTemplate: this.generateEmailTemplate(artistProfile, venue, predictions),
          pressKit: this.generatePressKit(artistProfile, analytics),
          proposal: this.generateProposal(artistProfile, venue, predictions),
          followUp: this.generateFollowUpSequence(artistProfile, venue)
        },
        contactInfo: this.getVenueContactInfo(venue),
        nextSteps: this.generateNextSteps(artistProfile, venue, predictions)
      };

      return outreachPackage;
    } catch (error) {
      console.error('Error generating outreach package:', error);
      throw error;
    }
  }

  // Calculate venue-specific predictions
  calculateVenuePredictions(analytics, venue, tourDetails) {
    const cityData = analytics.combined.topCities.find(city => 
      city.city === venue.city
    );

    if (!cityData) {
      // Use average if no specific city data
      const avgFollowers = analytics.combined.totalFollowers / analytics.combined.topCities.length;
      const avgEngagement = Object.values(analytics.combined.engagementRates).reduce((a, b) => a + b, 0) / Object.keys(analytics.combined.engagementRates).length;
      
      return this.calculatePredictions(avgFollowers, avgEngagement, venue, tourDetails);
    }

    return this.calculatePredictions(cityData.followers, cityData.engagement, venue, tourDetails);
  }

  // Calculate predictions based on fan data
  calculatePredictions(followers, engagement, venue, tourDetails) {
    // Base attendance calculation
    const baseAttendance = Math.floor(followers * 0.08); // 8% of followers typically attend
    
    // Engagement multiplier
    const engagementMultiplier = 1 + (engagement * 2);
    
    // Venue capacity factor
    const capacityFactor = Math.min(1.5, venue.capacity / baseAttendance);
    
    // Seasonal factor (higher in summer, lower in winter)
    const seasonalFactor = this.getSeasonalFactor(tourDetails.startDate);
    
    // Genre factor (some genres have higher attendance rates)
    const genreFactor = this.getGenreFactor(tourDetails.genre);
    
    // Calculate final predictions
    const predictedAttendance = Math.floor(
      baseAttendance * engagementMultiplier * capacityFactor * seasonalFactor * genreFactor
    );
    
    const ticketPrice = tourDetails.ticketPrice || 50;
    const predictedRevenue = predictedAttendance * ticketPrice;
    
    const venueCut = venue.pricing?.basePrice || (predictedRevenue * 0.3);
    const artistRevenue = predictedRevenue - venueCut;
    
    return {
      predictedAttendance: Math.min(predictedAttendance, venue.capacity),
      predictedRevenue,
      artistRevenue,
      venueCut,
      confidence: this.calculateConfidence(followers, engagement, venue),
      riskLevel: this.calculateRiskLevel(predictedAttendance, venue.capacity),
      breakEvenPoint: Math.ceil(venueCut / ticketPrice),
      profitMargin: (artistRevenue / predictedRevenue) * 100
    };
  }

  // Generate professional email template
  generateEmailTemplate(artist, venue, predictions) {
    const subject = `Booking Inquiry - ${artist.name} at ${venue.name}`;
    
    const emailBody = `
Dear ${venue.contact?.name || 'Venue Manager'},

I hope this email finds you well. My name is ${artist.name}, and I'm reaching out regarding a potential booking opportunity at ${venue.name}.

**About the Artist:**
• ${artist.genre} artist with ${this.formatNumber(artist.totalFollowers)} followers across social platforms
• ${this.formatNumber(artist.monthlyListeners)} monthly listeners on Spotify
• Strong fan base in ${venue.city} with ${this.formatNumber(predictions.predictedAttendance)} expected attendees

**Proposed Event Details:**
• Date: ${new Date().toLocaleDateString()}
• Expected Attendance: ${this.formatNumber(predictions.predictedAttendance)} (${Math.round((predictions.predictedAttendance / venue.capacity) * 100)}% of capacity)
• Ticket Price: $${predictions.ticketPrice || 50}
• Predicted Revenue: $${this.formatNumber(predictions.predictedRevenue)}

**Why This Makes Sense:**
• Our fan base aligns perfectly with your venue capacity
• High engagement rate (${(predictions.confidence * 100).toFixed(1)}% confidence)
• Proven track record in similar markets
• Professional production and marketing support

**What We Bring:**
• Full marketing campaign across all social platforms
• Professional sound and lighting
• Merchandise sales (additional revenue for venue)
• Press coverage and media attention

I've attached our press kit and recent performance data. I'd love to discuss this opportunity further and answer any questions you might have.

Best regards,
${artist.name}
${artist.contact?.email || 'contact@artist.com'}
${artist.contact?.phone || '(555) 123-4567'}

P.S. We're confident this will be a successful event for both parties. Our data shows strong fan engagement in ${venue.city}, and we're committed to making this a memorable experience for everyone involved.
    `.trim();

    return { subject, body: emailBody };
  }

  // Generate press kit
  generatePressKit(artist, analytics) {
    return {
      artistBio: this.generateArtistBio(artist, analytics),
      socialMediaStats: this.formatSocialMediaStats(analytics),
      recentAchievements: this.generateAchievements(analytics),
      pressPhotos: this.generatePressPhotoList(artist),
      musicLinks: this.generateMusicLinks(artist),
      pressQuotes: this.generatePressQuotes(artist),
      technicalRider: this.generateTechnicalRider(artist)
    };
  }

  // Generate business proposal
  generateProposal(artist, venue, predictions) {
    return {
      executiveSummary: this.generateExecutiveSummary(artist, venue, predictions),
      marketAnalysis: this.generateMarketAnalysis(artist, venue),
      financialProjections: this.generateFinancialProjections(predictions),
      marketingPlan: this.generateMarketingPlan(artist, venue),
      riskAssessment: this.generateRiskAssessment(predictions),
      termsAndConditions: this.generateTermsAndConditions(artist, venue)
    };
  }

  // Generate follow-up sequence
  generateFollowUpSequence(artist, venue) {
    return [
      {
        day: 3,
        type: 'email',
        subject: 'Follow-up: Booking Inquiry',
        message: 'Just following up on my booking inquiry. I understand you\'re busy, but I wanted to make sure you received my initial message.'
      },
      {
        day: 7,
        type: 'phone',
        subject: 'Phone Follow-up',
        message: 'I\'d love to discuss this opportunity over the phone. When would be a good time to call?'
      },
      {
        day: 14,
        type: 'email',
        subject: `Final Follow-up: ${artist.name} Booking`,
        message: 'This is my final follow-up regarding the booking opportunity. If you\'re not interested, I completely understand. If you are, I\'d love to hear from you soon.'
      }
    ];
  }

  // Get venue contact information
  getVenueContactInfo(venue) {
    return {
      primary: {
        name: venue.contact?.name || 'Venue Manager',
        email: venue.contact?.email || 'bookings@venue.com',
        phone: venue.contact?.phone || '(555) 123-4567'
      },
      secondary: {
        name: 'Assistant Manager',
        email: 'assistant@venue.com',
        phone: '(555) 123-4568'
      },
      booking: {
        email: 'bookings@venue.com',
        phone: '(555) 123-4569'
      }
    };
  }

  // Generate next steps
  generateNextSteps(artist, venue, predictions) {
    return [
      {
        step: 1,
        action: 'Send Initial Email',
        timeline: 'Immediately',
        priority: 'High',
        description: 'Send the generated email template to venue contact'
      },
      {
        step: 2,
        action: 'Follow Up in 3 Days',
        timeline: '3 days',
        priority: 'High',
        description: 'Send follow-up email if no response'
      },
      {
        step: 3,
        action: 'Phone Call',
        timeline: '1 week',
        priority: 'Medium',
        description: 'Make a phone call to discuss the opportunity'
      },
      {
        step: 4,
        action: 'Send Press Kit',
        timeline: 'After initial contact',
        priority: 'Medium',
        description: 'Send comprehensive press kit and materials'
      },
      {
        step: 5,
        action: 'Schedule Meeting',
        timeline: '2 weeks',
        priority: 'High',
        description: 'Schedule in-person or video meeting to discuss details'
      }
    ];
  }

  // Helper methods
  getSeasonalFactor(date) {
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

  getGenreFactor(genre) {
    const genreFactors = {
      'Pop': 1.2,
      'Rock': 1.1,
      'Hip-Hop': 1.3,
      'Electronic': 1.1,
      'Country': 1.0,
      'Jazz': 0.8,
      'Classical': 0.7,
      'Indie': 0.9
    };
    return genreFactors[genre] || 1.0;
  }

  calculateConfidence(followers, engagement, venue) {
    const followerScore = Math.min(1, followers / 10000);
    const engagementScore = Math.min(1, engagement * 10);
    const venueScore = Math.min(1, venue.capacity / 1000);
    
    return (followerScore + engagementScore + venueScore) / 3;
  }

  calculateRiskLevel(predictedAttendance, venueCapacity) {
    const capacityRatio = predictedAttendance / venueCapacity;
    
    if (capacityRatio > 0.8) return 'Low';
    if (capacityRatio > 0.6) return 'Medium';
    return 'High';
  }

  formatNumber(num) {
    return new Intl.NumberFormat().format(num);
  }

  generateArtistBio(artist, analytics) {
    return `${artist.name} is a ${artist.genre} artist with ${this.formatNumber(artist.totalFollowers)} followers and ${this.formatNumber(artist.monthlyListeners)} monthly listeners. Known for ${artist.genre} music, ${artist.name} has built a strong fan base across multiple platforms.`;
  }

  formatSocialMediaStats(analytics) {
    return {
      totalFollowers: this.formatNumber(analytics.combined.totalFollowers),
      monthlyListeners: this.formatNumber(analytics.combined.monthlyListeners),
      topCities: analytics.combined.topCities.slice(0, 5),
      engagementRates: analytics.combined.engagementRates
    };
  }

  generateAchievements(analytics) {
    return [
      `${this.formatNumber(analytics.combined.totalFollowers)} total followers`,
      `${this.formatNumber(analytics.combined.monthlyListeners)} monthly listeners`,
      `Strong engagement across ${Object.keys(analytics.combined.engagementRates).length} platforms`,
      `Top cities: ${analytics.combined.topCities.slice(0, 3).map(c => c.city).join(', ')}`
    ];
  }

  generatePressPhotoList(artist) {
    return [
      'High-res headshot',
      'Live performance photos',
      'Behind-the-scenes content',
      'Social media assets'
    ];
  }

  generateMusicLinks(artist) {
    return {
      spotify: `https://open.spotify.com/artist/${artist.spotifyId}`,
      instagram: `https://instagram.com/${artist.instagramHandle}`,
      youtube: `https://youtube.com/c/${artist.youtubeChannel}`,
      website: artist.website || 'https://artist.com'
    };
  }

  generatePressQuotes(artist) {
    return [
      `"${artist.name} brings energy and authenticity to every performance" - Local Music Blog`,
      `"A rising star in the ${artist.genre} scene" - Music Magazine`,
      `"Captivating stage presence and musical talent" - Venue Review`
    ];
  }

  generateTechnicalRider(artist) {
    return {
      sound: 'Professional sound system required',
      lighting: 'Basic lighting package',
      stage: 'Minimum 20x20 stage',
      dressingRoom: 'Private dressing room with mirror',
      catering: 'Rider available upon request'
    };
  }

  generateExecutiveSummary(artist, venue, predictions) {
    return `This proposal outlines a booking opportunity for ${artist.name} at ${venue.name}. Based on our fan data analysis, we predict ${this.formatNumber(predictions.predictedAttendance)} attendees, generating approximately $${this.formatNumber(predictions.predictedRevenue)} in revenue. This represents a ${Math.round((predictions.predictedAttendance / venue.capacity) * 100)}% capacity utilization with a ${Math.round(predictions.profitMargin)}% profit margin.`;
  }

  generateMarketAnalysis(artist, venue) {
    return {
      targetAudience: `${artist.genre} fans aged 18-35`,
      marketSize: `${this.formatNumber(artist.totalFollowers)} potential attendees`,
      competition: 'Limited competition in this market segment',
      opportunity: 'High growth potential in this demographic'
    };
  }

  generateFinancialProjections(predictions) {
    return {
      revenue: predictions.predictedRevenue,
      expenses: predictions.venueCut,
      profit: predictions.artistRevenue,
      margin: predictions.profitMargin,
      breakEven: predictions.breakEvenPoint
    };
  }

  generateMarketingPlan(artist, venue) {
    return {
      socialMedia: 'Full social media campaign across all platforms',
      emailMarketing: 'Email blast to fan base',
      pressRelease: 'Press release to local media',
      partnerships: 'Local business partnerships',
      advertising: 'Targeted online advertising'
    };
  }

  generateRiskAssessment(predictions) {
    return {
      riskLevel: predictions.riskLevel,
      mitigation: 'Comprehensive marketing plan and fan engagement strategy',
      contingency: 'Flexible pricing and promotion options',
      insurance: 'Event insurance coverage available'
    };
  }

  generateTermsAndConditions(artist, venue) {
    return {
      payment: '50% deposit required, balance due 30 days prior',
      cancellation: 'Full refund 60 days prior, 50% refund 30 days prior',
      marketing: 'Joint marketing responsibilities',
      technical: 'Technical rider provided upon booking',
      merchandise: 'Artist merchandise sales permitted'
    };
  }
}

const outreachService = new OutreachService();
export default outreachService;
