// Social Media API Integration Service
class SocialMediaAPI {
  constructor() {
    this.spotifyClientId = process.env.REACT_APP_SPOTIFY_CLIENT_ID;
    this.instagramAppId = process.env.REACT_APP_INSTAGRAM_APP_ID;
    this.tiktokClientKey = process.env.REACT_APP_TIKTOK_CLIENT_KEY;
    this.youtubeApiKey = process.env.REACT_APP_YOUTUBE_API_KEY;
  }

  // Spotify Web API Integration
  async connectSpotify() {
    const scopes = [
      'user-read-private',
      'user-read-email',
      'user-top-read',
      'user-read-recently-played',
      'user-follow-read',
      'user-library-read'
    ].join(' ');

    const authUrl = `https://accounts.spotify.com/authorize?` +
      `client_id=${this.spotifyClientId}&` +
      `response_type=code&` +
      `redirect_uri=${encodeURIComponent(window.location.origin + '/auth/spotify/callback')}&` +
      `scope=${encodeURIComponent(scopes)}`;

    window.location.href = authUrl;
  }

  async getSpotifyUserData(accessToken) {
    try {
      const response = await fetch('https://api.spotify.com/v1/me', {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });
      return await response.json();
    } catch (error) {
      console.error('Spotify API Error:', error);
      throw error;
    }
  }

  async getSpotifyTopTracks(accessToken, timeRange = 'medium_term', limit = 50) {
    try {
      const response = await fetch(
        `https://api.spotify.com/v1/me/top/tracks?time_range=${timeRange}&limit=${limit}`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      return await response.json();
    } catch (error) {
      console.error('Spotify Top Tracks Error:', error);
      throw error;
    }
  }

  async getSpotifyTopArtists(accessToken, timeRange = 'medium_term', limit = 50) {
    try {
      const response = await fetch(
        `https://api.spotify.com/v1/me/top/artists?time_range=${timeRange}&limit=${limit}`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      return await response.json();
    } catch (error) {
      console.error('Spotify Top Artists Error:', error);
      throw error;
    }
  }

  async getSpotifyAudioFeatures(accessToken, trackIds) {
    try {
      const response = await fetch(
        `https://api.spotify.com/v1/audio-features?ids=${trackIds.join(',')}`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      return await response.json();
    } catch (error) {
      console.error('Spotify Audio Features Error:', error);
      throw error;
    }
  }

  // Instagram Basic Display API Integration
  async connectInstagram() {
    const authUrl = `https://api.instagram.com/oauth/authorize?` +
      `client_id=${this.instagramAppId}&` +
      `redirect_uri=${encodeURIComponent(window.location.origin + '/auth/instagram/callback')}&` +
      `scope=user_profile,user_media&` +
      `response_type=code`;

    window.location.href = authUrl;
  }

  async getInstagramUserData(accessToken) {
    try {
      const response = await fetch(
        `https://graph.instagram.com/me?fields=id,username,account_type,media_count&access_token=${accessToken}`
      );
      return await response.json();
    } catch (error) {
      console.error('Instagram API Error:', error);
      throw error;
    }
  }

  async getInstagramMedia(accessToken, limit = 25) {
    try {
      const response = await fetch(
        `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,timestamp,like_count,comments_count&limit=${limit}&access_token=${accessToken}`
      );
      return await response.json();
    } catch (error) {
      console.error('Instagram Media Error:', error);
      throw error;
    }
  }

  // TikTok for Developers API Integration
  async connectTikTok() {
    const authUrl = `https://www.tiktok.com/auth/authorize/?` +
      `client_key=${this.tiktokClientKey}&` +
      `scope=user.info.basic,video.list&` +
      `response_type=code&` +
      `redirect_uri=${encodeURIComponent(window.location.origin + '/auth/tiktok/callback')}`;

    window.location.href = authUrl;
  }

  async getTikTokUserInfo(accessToken) {
    try {
      const response = await fetch('https://open-api.tiktok.com/user/info/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_token: accessToken,
          fields: ['open_id', 'union_id', 'avatar_url', 'display_name', 'follower_count', 'following_count', 'likes_count', 'video_count']
        })
      });
      return await response.json();
    } catch (error) {
      console.error('TikTok API Error:', error);
      throw error;
    }
  }

  async getTikTokVideos(accessToken, maxCount = 20) {
    try {
      const response = await fetch('https://open-api.tiktok.com/video/list/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_token: accessToken,
          max_count: maxCount,
          fields: ['id', 'title', 'cover_image_url', 'share_url', 'embed_url', 'create_time', 'duration', 'height', 'width', 'like_count', 'comment_count', 'share_count', 'view_count']
        })
      });
      return await response.json();
    } catch (error) {
      console.error('TikTok Videos Error:', error);
      throw error;
    }
  }

  // YouTube Data API Integration
  async connectYouTube() {
    const authUrl = `https://accounts.google.com/oauth/authorize?` +
      `client_id=${this.youtubeApiKey}&` +
      `redirect_uri=${encodeURIComponent(window.location.origin + '/auth/youtube/callback')}&` +
      `scope=https://www.googleapis.com/auth/youtube.readonly&` +
      `response_type=code&` +
      `access_type=offline`;

    window.location.href = authUrl;
  }

  async getYouTubeChannelData(accessToken) {
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&mine=true`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      return await response.json();
    } catch (error) {
      console.error('YouTube API Error:', error);
      throw error;
    }
  }

  async getYouTubeVideos(accessToken, maxResults = 50) {
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=${maxResults}&order=date&mine=true`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      );
      return await response.json();
    } catch (error) {
      console.error('YouTube Videos Error:', error);
      throw error;
    }
  }

  // Data Analysis and Processing
  async analyzeSpotifyData(spotifyData) {
    const analysis = {
      totalFollowers: 0,
      monthlyListeners: 0,
      topGenres: [],
      topCities: [],
      engagementRate: 0,
      popularityScore: 0
    };

    // Analyze top tracks for genre distribution
    if (spotifyData.topTracks?.items) {
      const genres = {};
      spotifyData.topTracks.items.forEach(track => {
        track.artists.forEach(artist => {
          artist.genres?.forEach(genre => {
            genres[genre] = (genres[genre] || 0) + 1;
          });
        });
      });
      analysis.topGenres = Object.entries(genres)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5)
        .map(([genre, count]) => ({ genre, count }));
    }

    // Analyze top artists for geographic data
    if (spotifyData.topArtists?.items) {
      const cities = {};
      spotifyData.topArtists.items.forEach(artist => {
        // This would need additional API calls to get artist's top cities
        // For now, we'll use mock data based on artist popularity
        const mockCities = this.generateMockCityData(artist.popularity);
        mockCities.forEach(city => {
          cities[city.name] = (cities[city.name] || 0) + city.followers;
        });
      });
      analysis.topCities = Object.entries(cities)
        .map(([city, followers]) => ({ city, followers }))
        .sort((a, b) => b.followers - a.followers)
        .slice(0, 10);
    }

    return analysis;
  }

  async analyzeInstagramData(instagramData) {
    const analysis = {
      totalFollowers: instagramData.followers_count || 0,
      engagementRate: 0,
      topCities: [],
      contentTypes: [],
      postingFrequency: 0
    };

    // Calculate engagement rate from media data
    if (instagramData.media?.data) {
      const totalLikes = instagramData.media.data.reduce((sum, post) => sum + (post.like_count || 0), 0);
      const totalComments = instagramData.media.data.reduce((sum, post) => sum + (post.comments_count || 0), 0);
      const totalEngagement = totalLikes + totalComments;
      const totalReach = instagramData.media.data.length * (analysis.totalFollowers * 0.1); // Estimate reach
      analysis.engagementRate = totalReach > 0 ? totalEngagement / totalReach : 0;
    }

    return analysis;
  }

  async analyzeTikTokData(tiktokData) {
    const analysis = {
      totalFollowers: tiktokData.follower_count || 0,
      totalVideos: tiktokData.video_count || 0,
      totalLikes: tiktokData.likes_count || 0,
      engagementRate: 0,
      topCities: [],
      contentTypes: []
    };

    // Calculate engagement rate
    if (tiktokData.videos?.data) {
      const totalViews = tiktokData.videos.data.reduce((sum, video) => sum + (video.view_count || 0), 0);
      const totalLikes = tiktokData.videos.data.reduce((sum, video) => sum + (video.like_count || 0), 0);
      const totalComments = tiktokData.videos.data.reduce((sum, video) => sum + (video.comment_count || 0), 0);
      const totalShares = tiktokData.videos.data.reduce((sum, video) => sum + (video.share_count || 0), 0);
      
      const totalEngagement = totalLikes + totalComments + totalShares;
      analysis.engagementRate = totalViews > 0 ? totalEngagement / totalViews : 0;
    }

    return analysis;
  }

  async analyzeYouTubeData(youtubeData) {
    const analysis = {
      totalSubscribers: youtubeData.channel?.statistics?.subscriberCount || 0,
      totalViews: youtubeData.channel?.statistics?.viewCount || 0,
      totalVideos: youtubeData.channel?.statistics?.videoCount || 0,
      engagementRate: 0,
      topCities: [],
      contentCategories: []
    };

    // Analyze video categories
    if (youtubeData.videos?.items) {
      const categories = {};
      youtubeData.videos.items.forEach(video => {
        const category = video.snippet.categoryId;
        categories[category] = (categories[category] || 0) + 1;
      });
      analysis.contentCategories = Object.entries(categories)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5)
        .map(([category, count]) => ({ category, count }));
    }

    return analysis;
  }

  // Helper method to generate mock city data based on popularity
  generateMockCityData(popularity) {
    const cities = [
      { name: 'Los Angeles', baseFollowers: 1000 },
      { name: 'New York', baseFollowers: 800 },
      { name: 'Chicago', baseFollowers: 600 },
      { name: 'Austin', baseFollowers: 500 },
      { name: 'Seattle', baseFollowers: 400 },
      { name: 'Denver', baseFollowers: 300 },
      { name: 'Nashville', baseFollowers: 250 },
      { name: 'Portland', baseFollowers: 200 }
    ];

    return cities.map(city => ({
      name: city.name,
      followers: Math.floor(city.baseFollowers * (popularity / 100))
    })).filter(city => city.followers > 0);
  }

  // Combined analysis method
  async getCombinedArtistAnalysis(platformData) {
    const analysis = {
      totalFollowers: 0,
      monthlyListeners: 0,
      topCities: [],
      engagementRates: {},
      contentTypes: [],
      popularityScore: 0,
      recommendations: []
    };

    // Aggregate data from all platforms
    if (platformData.spotify) {
      const spotifyAnalysis = await this.analyzeSpotifyData(platformData.spotify);
      analysis.monthlyListeners = Math.max(analysis.monthlyListeners, spotifyAnalysis.monthlyListeners);
      analysis.engagementRates.spotify = spotifyAnalysis.engagementRate;
    }

    if (platformData.instagram) {
      const instagramAnalysis = await this.analyzeInstagramData(platformData.instagram);
      analysis.totalFollowers += instagramAnalysis.totalFollowers;
      analysis.engagementRates.instagram = instagramAnalysis.engagementRate;
    }

    if (platformData.tiktok) {
      const tiktokAnalysis = await this.analyzeTikTokData(platformData.tiktok);
      analysis.totalFollowers += tiktokAnalysis.totalFollowers;
      analysis.engagementRates.tiktok = tiktokAnalysis.engagementRate;
    }

    if (platformData.youtube) {
      const youtubeAnalysis = await this.analyzeYouTubeData(platformData.youtube);
      analysis.totalFollowers += youtubeAnalysis.totalSubscribers;
      analysis.engagementRates.youtube = youtubeAnalysis.engagementRate;
    }

    // Merge city data from all platforms
    const cityMap = new Map();
    Object.values(platformData).forEach(platform => {
      if (platform.topCities) {
        platform.topCities.forEach(city => {
          if (cityMap.has(city.city || city.name)) {
            const existing = cityMap.get(city.city || city.name);
            cityMap.set(city.city || city.name, {
              ...existing,
              followers: existing.followers + (city.followers || 0),
              engagement: Math.max(existing.engagement || 0, city.engagement || 0)
            });
          } else {
            cityMap.set(city.city || city.name, {
              city: city.city || city.name,
              followers: city.followers || 0,
              engagement: city.engagement || 0
            });
          }
        });
      }
    });

    analysis.topCities = Array.from(cityMap.values())
      .sort((a, b) => b.followers - a.followers)
      .slice(0, 15);

    // Calculate overall popularity score
    const avgEngagement = Object.values(analysis.engagementRates).reduce((sum, rate) => sum + rate, 0) / Object.keys(analysis.engagementRates).length;
    analysis.popularityScore = Math.min(100, (analysis.totalFollowers / 1000) * avgEngagement * 10);

    // Generate recommendations
    analysis.recommendations = this.generateRecommendations(analysis);

    return analysis;
  }

  generateRecommendations(analysis) {
    const recommendations = [];

    if (analysis.totalFollowers < 1000) {
      recommendations.push({
        type: 'growth',
        message: 'Focus on building your fan base through consistent content creation and engagement.',
        priority: 'high'
      });
    }

    if (analysis.engagementRates.instagram < 0.03) {
      recommendations.push({
        type: 'engagement',
        message: 'Improve Instagram engagement by posting more interactive content and responding to comments.',
        priority: 'medium'
      });
    }

    if (analysis.topCities.length < 3) {
      recommendations.push({
        type: 'geographic',
        message: 'Expand your reach to more cities through targeted content and local collaborations.',
        priority: 'medium'
      });
    }

    return recommendations;
  }
}

const socialMediaAPI = new SocialMediaAPI();
export default socialMediaAPI;
