// Analytics Service for Real-time Data Processing
class AnalyticsService {
  constructor() {
    this.socialMediaAPI = null;
    this.venueDatabase = null;
    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
  }

  // Initialize services
  initialize(socialMediaAPI, venueDatabase) {
    this.socialMediaAPI = socialMediaAPI;
    this.venueDatabase = venueDatabase;
  }

  // Get real-time artist analytics
  async getArtistAnalytics(artistId) {
    const cacheKey = `artist_${artistId}`;
    const cached = this.getFromCache(cacheKey);
    if (cached) return cached;

    try {
      const analytics = await this.fetchRealTimeAnalytics(artistId);
      this.setCache(cacheKey, analytics);
      return analytics;
    } catch (error) {
      console.error('Analytics Error:', error);
      return this.getFallbackAnalytics(artistId);
    }
  }

  // Fetch real-time analytics from multiple sources
  async fetchRealTimeAnalytics(artistId) {
    const [spotifyData, instagramData, tiktokData, youtubeData] = await Promise.allSettled([
      this.getSpotifyAnalytics(artistId),
      this.getInstagramAnalytics(artistId),
      this.getTikTokAnalytics(artistId),
      this.getYouTubeAnalytics(artistId)
    ]);

    const analytics = {
      artistId,
      timestamp: new Date().toISOString(),
      platforms: {
        spotify: spotifyData.status === 'fulfilled' ? spotifyData.value : null,
        instagram: instagramData.status === 'fulfilled' ? instagramData.value : null,
        tiktok: tiktokData.status === 'fulfilled' ? tiktokData.value : null,
        youtube: youtubeData.status === 'fulfilled' ? youtubeData.value : null
      },
      combined: this.combinePlatformData({
        spotify: spotifyData.status === 'fulfilled' ? spotifyData.value : null,
        instagram: instagramData.status === 'fulfilled' ? instagramData.value : null,
        tiktok: tiktokData.status === 'fulfilled' ? tiktokData.value : null,
        youtube: youtubeData.status === 'fulfilled' ? youtubeData.value : null
      })
    };

    return analytics;
  }

  // Spotify analytics
  async getSpotifyAnalytics(artistId) {
    if (!this.socialMediaAPI) throw new Error('Social Media API not initialized');

    const accessToken = localStorage.getItem('spotify_access_token');
    if (!accessToken) throw new Error('Spotify not connected');

    const [userData, topTracks, topArtists] = await Promise.all([
      this.socialMediaAPI.getSpotifyUserData(accessToken),
      this.socialMediaAPI.getSpotifyTopTracks(accessToken),
      this.socialMediaAPI.getSpotifyTopArtists(accessToken)
    ]);

    return {
      platform: 'spotify',
      followers: userData.followers?.total || 0,
      monthlyListeners: userData.followers?.total || 0,
      topTracks: topTracks.items || [],
      topArtists: topArtists.items || [],
      genres: this.extractGenres(topArtists.items || []),
      topCities: this.extractTopCities(topArtists.items || []),
      engagementRate: this.calculateSpotifyEngagement(topTracks.items || []),
      popularity: userData.popularity || 0
    };
  }

  // Instagram analytics
  async getInstagramAnalytics(artistId) {
    if (!this.socialMediaAPI) throw new Error('Social Media API not initialized');

    const accessToken = localStorage.getItem('instagram_access_token');
    if (!accessToken) throw new Error('Instagram not connected');

    const [userData, mediaData] = await Promise.all([
      this.socialMediaAPI.getInstagramUserData(accessToken),
      this.socialMediaAPI.getInstagramMedia(accessToken)
    ]);

    return {
      platform: 'instagram',
      followers: userData.followers_count || 0,
      engagementRate: this.calculateInstagramEngagement(mediaData.data || []),
      topCities: this.extractInstagramCities(mediaData.data || []),
      contentTypes: this.analyzeContentTypes(mediaData.data || []),
      postingFrequency: this.calculatePostingFrequency(mediaData.data || [])
    };
  }

  // TikTok analytics
  async getTikTokAnalytics(artistId) {
    if (!this.socialMediaAPI) throw new Error('Social Media API not initialized');

    const accessToken = localStorage.getItem('tiktok_access_token');
    if (!accessToken) throw new Error('TikTok not connected');

    const [userData, videosData] = await Promise.all([
      this.socialMediaAPI.getTikTokUserInfo(accessToken),
      this.socialMediaAPI.getTikTokVideos(accessToken)
    ]);

    return {
      platform: 'tiktok',
      followers: userData.follower_count || 0,
      engagementRate: this.calculateTikTokEngagement(videosData.data || []),
      topCities: this.extractTikTokCities(videosData.data || []),
      contentTypes: this.analyzeTikTokContent(videosData.data || []),
      viralPotential: this.calculateViralPotential(videosData.data || [])
    };
  }

  // YouTube analytics
  async getYouTubeAnalytics(artistId) {
    if (!this.socialMediaAPI) throw new Error('Social Media API not initialized');

    const accessToken = localStorage.getItem('youtube_access_token');
    if (!accessToken) throw new Error('YouTube not connected');

    const [channelData, videosData] = await Promise.all([
      this.socialMediaAPI.getYouTubeChannelData(accessToken),
      this.socialMediaAPI.getYouTubeVideos(accessToken)
    ]);

    return {
      platform: 'youtube',
      subscribers: channelData.items?.[0]?.statistics?.subscriberCount || 0,
      totalViews: channelData.items?.[0]?.statistics?.viewCount || 0,
      engagementRate: this.calculateYouTubeEngagement(videosData.items || []),
      topCities: this.extractYouTubeCities(videosData.items || []),
      contentCategories: this.analyzeYouTubeCategories(videosData.items || []),
      growthRate: this.calculateGrowthRate(videosData.items || [])
    };
  }

  // Combine data from all platforms
  combinePlatformData(platformData) {
    const combined = {
      totalFollowers: 0,
      monthlyListeners: 0,
      topCities: [],
      engagementRates: {},
      contentTypes: [],
      popularityScore: 0,
      recommendations: []
    };

    // Aggregate followers
    Object.values(platformData).forEach(platform => {
      if (platform) {
        combined.totalFollowers += platform.followers || platform.subscribers || 0;
        combined.monthlyListeners = Math.max(combined.monthlyListeners, platform.monthlyListeners || 0);
        combined.engagementRates[platform.platform] = platform.engagementRate || 0;
      }
    });

    // Merge city data
    const cityMap = new Map();
    Object.values(platformData).forEach(platform => {
      if (platform && platform.topCities) {
        platform.topCities.forEach(city => {
          const cityName = city.city || city.name;
          if (cityMap.has(cityName)) {
            const existing = cityMap.get(cityName);
            cityMap.set(cityName, {
              ...existing,
              followers: existing.followers + (city.followers || 0),
              engagement: Math.max(existing.engagement || 0, city.engagement || 0)
            });
          } else {
            cityMap.set(cityName, {
              city: cityName,
              followers: city.followers || 0,
              engagement: city.engagement || 0
            });
          }
        });
      }
    });

    combined.topCities = Array.from(cityMap.values())
      .sort((a, b) => b.followers - a.followers)
      .slice(0, 15);

    // Calculate overall popularity score
    const avgEngagement = Object.values(combined.engagementRates).reduce((sum, rate) => sum + rate, 0) / Object.keys(combined.engagementRates).length;
    combined.popularityScore = Math.min(100, (combined.totalFollowers / 1000) * avgEngagement * 10);

    // Generate recommendations
    combined.recommendations = this.generateRecommendations(combined);

    return combined;
  }

  // Helper methods for data extraction
  extractGenres(artists) {
    const genres = {};
    artists.forEach(artist => {
      artist.genres?.forEach(genre => {
        genres[genre] = (genres[genre] || 0) + 1;
      });
    });
    return Object.entries(genres)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([genre, count]) => ({ genre, count }));
  }

  extractTopCities(artists) {
    // This would need additional API calls to get artist's top cities
    // For now, we'll use mock data based on artist popularity
    return artists.map(artist => ({
      city: this.getRandomCity(),
      followers: Math.floor(artist.popularity * 100),
      engagement: Math.random() * 0.2
    })).slice(0, 10);
  }

  calculateSpotifyEngagement(tracks) {
    if (tracks.length === 0) return 0;
    const totalPlays = tracks.reduce((sum, track) => sum + (track.popularity || 0), 0);
    return totalPlays / (tracks.length * 100);
  }

  calculateInstagramEngagement(media) {
    if (media.length === 0) return 0;
    const totalLikes = media.reduce((sum, post) => sum + (post.like_count || 0), 0);
    const totalComments = media.reduce((sum, post) => sum + (post.comments_count || 0), 0);
    const totalEngagement = totalLikes + totalComments;
    const totalReach = media.length * 1000; // Estimate reach
    return totalReach > 0 ? totalEngagement / totalReach : 0;
  }

  calculateTikTokEngagement(videos) {
    if (videos.length === 0) return 0;
    const totalViews = videos.reduce((sum, video) => sum + (video.view_count || 0), 0);
    const totalLikes = videos.reduce((sum, video) => sum + (video.like_count || 0), 0);
    const totalComments = videos.reduce((sum, video) => sum + (video.comment_count || 0), 0);
    const totalShares = videos.reduce((sum, video) => sum + (video.share_count || 0), 0);
    const totalEngagement = totalLikes + totalComments + totalShares;
    return totalViews > 0 ? totalEngagement / totalViews : 0;
  }

  calculateYouTubeEngagement(videos) {
    if (videos.length === 0) return 0;
    const totalViews = videos.reduce((sum, video) => sum + (video.statistics?.viewCount || 0), 0);
    const totalLikes = videos.reduce((sum, video) => sum + (video.statistics?.likeCount || 0), 0);
    const totalComments = videos.reduce((sum, video) => sum + (video.statistics?.commentCount || 0), 0);
    const totalEngagement = totalLikes + totalComments;
    return totalViews > 0 ? totalEngagement / totalViews : 0;
  }

  // Generate recommendations based on analytics
  generateRecommendations(analytics) {
    const recommendations = [];

    if (analytics.totalFollowers < 1000) {
      recommendations.push({
        type: 'growth',
        message: 'Focus on building your fan base through consistent content creation and engagement.',
        priority: 'high',
        action: 'Create a content calendar and post regularly across all platforms.'
      });
    }

    if (analytics.engagementRates.instagram < 0.03) {
      recommendations.push({
        type: 'engagement',
        message: 'Improve Instagram engagement by posting more interactive content.',
        priority: 'medium',
        action: 'Use stories, polls, and respond to comments to increase engagement.'
      });
    }

    if (analytics.topCities.length < 3) {
      recommendations.push({
        type: 'geographic',
        message: 'Expand your reach to more cities through targeted content.',
        priority: 'medium',
        action: 'Create location-specific content and collaborate with local artists.'
      });
    }

    if (analytics.popularityScore > 80) {
      recommendations.push({
        type: 'touring',
        message: 'You have a strong fan base! Consider planning a tour.',
        priority: 'high',
        action: 'Use our AI venue matching to find the best cities and venues for your tour.'
      });
    }

    return recommendations;
  }

  // Cache management
  getFromCache(key) {
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }
    return null;
  }

  setCache(key, data) {
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }

  // Fallback analytics for when APIs fail
  getFallbackAnalytics(artistId) {
    return {
      artistId,
      timestamp: new Date().toISOString(),
      platforms: {},
      combined: {
        totalFollowers: 0,
        monthlyListeners: 0,
        topCities: [],
        engagementRates: {},
        contentTypes: [],
        popularityScore: 0,
        recommendations: [{
          type: 'connection',
          message: 'Connect your social media accounts to get accurate analytics.',
          priority: 'high',
          action: 'Go to settings and connect your accounts.'
        }]
      }
    };
  }

  // Utility methods
  getRandomCity() {
    const cities = ['Los Angeles', 'New York', 'Chicago', 'Austin', 'Seattle', 'Denver', 'Nashville', 'Portland'];
    return cities[Math.floor(Math.random() * cities.length)];
  }

  extractInstagramCities(media) {
    // This would need location data from Instagram posts
    return [];
  }

  extractTikTokCities(videos) {
    // This would need location data from TikTok videos
    return [];
  }

  extractYouTubeCities(videos) {
    // This would need location data from YouTube videos
    return [];
  }

  analyzeContentTypes(media) {
    const types = {};
    media.forEach(post => {
      const type = post.media_type || 'unknown';
      types[type] = (types[type] || 0) + 1;
    });
    return Object.entries(types).map(([type, count]) => ({ type, count }));
  }

  analyzeTikTokContent(videos) {
    const types = {};
    videos.forEach(video => {
      const type = video.category || 'unknown';
      types[type] = (types[type] || 0) + 1;
    });
    return Object.entries(types).map(([type, count]) => ({ type, count }));
  }

  analyzeYouTubeCategories(videos) {
    const categories = {};
    videos.forEach(video => {
      const category = video.snippet?.categoryId || 'unknown';
      categories[category] = (categories[category] || 0) + 1;
    });
    return Object.entries(categories).map(([category, count]) => ({ category, count }));
  }

  calculatePostingFrequency(media) {
    if (media.length < 2) return 0;
    const dates = media.map(post => new Date(post.timestamp)).sort();
    const timeDiff = dates[dates.length - 1] - dates[0];
    return media.length / (timeDiff / (1000 * 60 * 60 * 24)); // posts per day
  }

  calculateViralPotential(videos) {
    if (videos.length === 0) return 0;
    const avgViews = videos.reduce((sum, video) => sum + (video.view_count || 0), 0) / videos.length;
    const avgEngagement = videos.reduce((sum, video) => {
      return sum + ((video.like_count || 0) + (video.comment_count || 0) + (video.share_count || 0));
    }, 0) / videos.length;
    return avgEngagement / avgViews;
  }

  calculateGrowthRate(videos) {
    if (videos.length < 2) return 0;
    const sortedVideos = videos.sort((a, b) => new Date(a.snippet?.publishedAt) - new Date(b.snippet?.publishedAt));
    const firstViews = sortedVideos[0].statistics?.viewCount || 0;
    const lastViews = sortedVideos[sortedVideos.length - 1].statistics?.viewCount || 0;
    return firstViews > 0 ? (lastViews - firstViews) / firstViews : 0;
  }
}

const analyticsService = new AnalyticsService();
export default analyticsService;
