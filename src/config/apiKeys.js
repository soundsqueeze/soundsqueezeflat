// API Keys Configuration
// In production, these should be stored in environment variables

export const API_KEYS = {
  // Social Media APIs
  SPOTIFY_CLIENT_ID: process.env.REACT_APP_SPOTIFY_CLIENT_ID || 'demo_spotify_client_id',
  INSTAGRAM_APP_ID: process.env.REACT_APP_INSTAGRAM_APP_ID || 'demo_instagram_app_id',
  TIKTOK_CLIENT_KEY: process.env.REACT_APP_TIKTOK_CLIENT_KEY || 'demo_tiktok_client_key',
  YOUTUBE_API_KEY: process.env.REACT_APP_YOUTUBE_API_KEY || 'demo_youtube_api_key',
  
  // Venue Database APIs
  VENUE_API_KEY: process.env.REACT_APP_VENUE_API_KEY || 'demo_venue_api_key',
  VENUE_API_URL: process.env.REACT_APP_VENUE_API_URL || 'https://api.venues.com',
  
  // Additional APIs
  SONGKICK_API_KEY: process.env.REACT_APP_SONGKICK_API_KEY || 'demo_songkick_api_key',
  SPOTIFY_VENUE_API_KEY: process.env.REACT_APP_SPOTIFY_VENUE_API_KEY || 'demo_spotify_venue_api_key'
};

export const OAUTH_CONFIG = {
  REDIRECT_URI: process.env.REACT_APP_REDIRECT_URI || 'http://localhost:3000/auth/callback',
  SCOPES: {
    SPOTIFY: [
      'user-read-private',
      'user-read-email',
      'user-top-read',
      'user-read-recently-played',
      'user-follow-read',
      'user-library-read'
    ],
    INSTAGRAM: ['user_profile', 'user_media'],
    TIKTOK: ['user.info.basic', 'video.list'],
    YOUTUBE: ['https://www.googleapis.com/auth/youtube.readonly']
  }
};

export const API_ENDPOINTS = {
  SPOTIFY: {
    AUTH: 'https://accounts.spotify.com/authorize',
    API: 'https://api.spotify.com/v1',
    TOKEN: 'https://accounts.spotify.com/api/token'
  },
  INSTAGRAM: {
    AUTH: 'https://api.instagram.com/oauth/authorize',
    API: 'https://graph.instagram.com'
  },
  TIKTOK: {
    AUTH: 'https://www.tiktok.com/auth/authorize/',
    API: 'https://open-api.tiktok.com'
  },
  YOUTUBE: {
    AUTH: 'https://accounts.google.com/oauth/authorize',
    API: 'https://www.googleapis.com/youtube/v3'
  }
};
