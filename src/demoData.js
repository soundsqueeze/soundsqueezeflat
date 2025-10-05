// Demo Data for Luna Star - Complete Artist Profile
export const lunaStarDemoData = {
  // Basic Artist Information
  artistProfile: {
    id: 'luna-star-demo',
    name: 'Luna Star',
    email: 'luna@lunastar.com',
    genre: 'Pop',
    location: 'Los Angeles, CA',
    phone: '(555) 123-4567',
    website: 'https://lunastar.com',
    bio: 'Rising pop artist with electronic influences, known for captivating performances and strong fan engagement.',
    profileImage: 'https://via.placeholder.com/300x300/FFD700/000000?text=Luna+Star'
  },

  // Social Media Analytics
  socialMediaAnalytics: {
    totalFollowers: 125000,
    monthlyListeners: 89000,
    engagementRate: 0.125,
    platforms: {
      spotify: {
        followers: 89000,
        monthlyListeners: 89000,
        topTracks: [
          { name: 'Electric Dreams', streams: 450000, popularity: 85 },
          { name: 'Midnight City', streams: 320000, popularity: 78 },
          { name: 'Neon Lights', streams: 280000, popularity: 72 }
        ],
        genres: ['Pop', 'Electronic', 'Synth-pop'],
        topCities: [
          { city: 'Los Angeles', listeners: 12500, streams: 450000, engagement: 0.12 },
          { city: 'New York', listeners: 11000, streams: 380000, engagement: 0.15 },
          { city: 'Chicago', listeners: 9000, streams: 320000, engagement: 0.13 }
        ]
      },
      instagram: {
        followers: 45000,
        engagementRate: 0.08,
        topCities: [
          { city: 'Los Angeles', followers: 8000, engagement: 0.12 },
          { city: 'New York', followers: 7000, engagement: 0.15 },
          { city: 'Austin', followers: 5000, engagement: 0.18 }
        ],
        contentTypes: [
          { type: 'photo', count: 45 },
          { type: 'video', count: 23 },
          { type: 'carousel', count: 12 }
        ]
      },
      tiktok: {
        followers: 120000,
        engagementRate: 0.15,
        topCities: [
          { city: 'Los Angeles', followers: 15000, engagement: 0.20 },
          { city: 'New York', followers: 12000, engagement: 0.18 },
          { city: 'Austin', followers: 10000, engagement: 0.22 }
        ],
        viralPotential: 0.85
      },
      youtube: {
        subscribers: 25000,
        engagementRate: 0.12,
        totalViews: 1250000,
        topCities: [
          { city: 'Los Angeles', followers: 5000, engagement: 0.15 },
          { city: 'New York', followers: 4000, engagement: 0.18 },
          { city: 'Chicago', followers: 3000, engagement: 0.14 }
        ]
      }
    }
  },

  // Tour Data
  tours: [
    {
      id: 'electric-dreams-tour',
      name: 'Luna Star - Electric Dreams Tour',
      status: 'Active',
      startDate: '2024-08-15',
      endDate: '2024-09-30',
      shows: [
        {
          id: 'roxy-la',
          name: 'The Roxy Theatre, Los Angeles',
          date: '2024-08-15',
          status: 'Confirmed',
          bookingType: 'auto-booking',
          venue: {
            name: 'The Roxy Theatre',
            city: 'Los Angeles',
            capacity: 1200,
            type: 'Theater',
            price: 8500
          },
          predictions: {
            attendance: 1000,
            confidence: 0.87,
            revenue: 45000,
            artistRevenue: 31250
          },
          actual: {
            attendance: 987,
            revenue: 44415,
            merchandise: 8500,
            totalRevenue: 52915,
            artistRevenue: 31250,
            netProfit: 13165
          }
        },
        {
          id: 'webster-nyc',
          name: 'Webster Hall, New York',
          date: '2024-08-22',
          status: 'Confirmed',
          bookingType: 'outreach',
          venue: {
            name: 'Webster Hall',
            city: 'New York',
            capacity: 1500,
            type: 'Club',
            price: 12000
          },
          predictions: {
            attendance: 1200,
            confidence: 0.91,
            revenue: 54000,
            artistRevenue: 36000
          },
          actual: {
            attendance: 1185,
            revenue: 53325,
            merchandise: 9500,
            totalRevenue: 62825,
            artistRevenue: 36000,
            netProfit: 16825
          }
        },
        {
          id: 'metro-chicago',
          name: 'Metro, Chicago',
          date: '2024-09-05',
          status: 'Confirmed',
          bookingType: 'auto-booking',
          venue: {
            name: 'Metro',
            city: 'Chicago',
            capacity: 1100,
            type: 'Club',
            price: 7500
          },
          predictions: {
            attendance: 900,
            confidence: 0.84,
            revenue: 40500,
            artistRevenue: 27000
          },
          actual: {
            attendance: 815,
            revenue: 36675,
            merchandise: 7200,
            totalRevenue: 43875,
            artistRevenue: 27000,
            netProfit: 11200
          }
        }
      ]
    }
  ],

  // Revenue Analytics
  revenueAnalytics: {
    totalRevenue: 134415,
    totalShows: 3,
    averageAttendance: 996,
    averageRevenue: 44805,
    artistRevenue: 94250,
    netProfit: 41190,
    roi: 1.62,
    merchandiseRevenue: 25200,
    socialMediaGrowth: {
      instagram: 0.15,
      tiktok: 0.12,
      spotify: 0.07,
      youtube: 0.08
    }
  },

  // Messages and Communication
  messages: [
    {
      id: 'roxy-confirmation',
      venue: 'The Roxy Theatre',
      type: 'booking_confirmation',
      date: '2024-07-15',
      subject: 'Booking Confirmed - August 15, 2024',
      content: 'Your booking at The Roxy Theatre has been confirmed for August 15, 2024. Contract and technical rider attached.',
      status: 'read'
    },
    {
      id: 'webster-response',
      venue: 'Webster Hall',
      type: 'venue_response',
      date: '2024-07-20',
      subject: 'Re: Booking Inquiry - Luna Star at Webster Hall',
      content: 'Thank you for your inquiry. We would love to host Luna Star on August 22, 2024. Please find our contract attached.',
      status: 'read'
    },
    {
      id: 'metro-confirmation',
      venue: 'Metro',
      type: 'booking_confirmation',
      date: '2024-07-25',
      subject: 'Booking Confirmed - September 5, 2024',
      content: 'Your booking at Metro has been confirmed for September 5, 2024. Looking forward to the show!',
      status: 'read'
    }
  ],

  // Settings and Preferences
  settings: {
    notifications: {
      email: true,
      sms: true,
      push: true
    },
    privacy: {
      profileVisible: true,
      dataSharing: true
    },
    billing: {
      paymentMethod: 'Credit Card ending in 4567',
      billingAddress: '123 Music Row, Los Angeles, CA 90210'
    }
  }
};

// Demo Venue Database
export const demoVenues = [
  {
    id: 'roxy-theatre',
    name: 'The Roxy Theatre',
    city: 'Los Angeles',
    state: 'CA',
    capacity: 1200,
    type: 'Theater',
    basePrice: 8500,
    onboarded: true,
    autoBooking: true,
    contact: {
      name: 'Sarah Johnson',
      email: 'bookings@roxy.com',
      phone: '(323) 555-0123'
    },
    amenities: ['Sound System', 'Lighting', 'Dressing Room', 'Parking'],
    rating: 4.8,
    reviews: 156
  },
  {
    id: 'webster-hall',
    name: 'Webster Hall',
    city: 'New York',
    state: 'NY',
    capacity: 1500,
    type: 'Club',
    basePrice: 12000,
    onboarded: false,
    autoBooking: false,
    contact: {
      name: 'Mike Rodriguez',
      email: 'bookings@websterhall.com',
      phone: '(212) 555-0456'
    },
    amenities: ['Sound System', 'Lighting', 'VIP Area', 'Bar'],
    rating: 4.6,
    reviews: 89
  },
  {
    id: 'metro-chicago',
    name: 'Metro',
    city: 'Chicago',
    state: 'IL',
    capacity: 1100,
    type: 'Club',
    basePrice: 7500,
    onboarded: true,
    autoBooking: true,
    contact: {
      name: 'Jennifer Lee',
      email: 'bookings@metrochicago.com',
      phone: '(312) 555-0789'
    },
    amenities: ['Sound System', 'Lighting', 'Dressing Room'],
    rating: 4.7,
    reviews: 203
  }
];

// Demo AI Recommendations
export const demoRecommendations = [
  {
    venue: demoVenues[0], // The Roxy Theatre
    city: 'Los Angeles',
    predictedAttendance: 1000,
    confidence: 0.87,
    revenue: 45000,
    followers: 25000,
    engagement: 0.12,
    matchScore: 94,
    reasons: [
      'High fan base in Los Angeles (25K followers)',
      'Perfect capacity match (83% utilization)',
      'Strong engagement rate (12%)',
      'Genre alignment (Pop/Electronic)'
    ]
  },
  {
    venue: demoVenues[1], // Webster Hall
    city: 'New York',
    predictedAttendance: 1200,
    confidence: 0.91,
    revenue: 54000,
    followers: 22000,
    engagement: 0.15,
    matchScore: 96,
    reasons: [
      'Excellent fan base in New York (22K followers)',
      'Optimal capacity utilization (80%)',
      'Highest engagement rate (15%)',
      'Premium venue reputation'
    ]
  },
  {
    venue: demoVenues[2], // Metro
    city: 'Chicago',
    predictedAttendance: 900,
    confidence: 0.84,
    revenue: 40500,
    followers: 18000,
    engagement: 0.13,
    matchScore: 89,
    reasons: [
      'Strong fan base in Chicago (18K followers)',
      'Good capacity match (82% utilization)',
      'Solid engagement rate (13%)',
      'Established venue with great acoustics'
    ]
  }
];

export default lunaStarDemoData;
