# 🎵 Sound Squeeze - Artist Tour Management Platform 🎵

A comprehensive React application for artists to manage tours, venues, revenue, and team members with AI-powered venue recommendations and smart booking automation.

## 🚀 Live Demo

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/sound-squeeze-app)

## ✨ Features

### 🎤 **Artist Dashboard**
- Complete overview with revenue metrics
- Tour performance analytics
- Upcoming shows and booking status
- Real-time updates and notifications

### 🤖 **AI-Powered Venue Matching**
- Smart venue recommendations based on artist analytics
- Attendance prediction using machine learning
- Revenue forecasting and financial projections
- Confidence scoring for booking decisions

### 🎫 **Tour Management**
- Create and manage multiple tours
- AI-driven venue recommendations
- Dual booking system (auto-booking + outreach)
- Tour scheduling and logistics

### 📊 **Revenue Analytics**
- Performance tracking and metrics
- Revenue analysis and projections
- ROI calculations and profit margins
- Historical data and trends

### 👥 **Team Management**
- Artist team coordination
- Role-based access control
- Communication and messaging
- Task assignment and tracking

### 🔗 **Social Media Integration**
- Connect Spotify, Instagram, TikTok, YouTube
- Fan analytics and engagement metrics
- Cross-platform follower tracking
- Social media performance insights

### 💰 **Booking & Outreach**
- Auto-booking for onboarded venues
- Professional outreach packages for new venues
- Email templates and press kits
- Financial projections and ROI analysis

## 🛠️ Tech Stack

- **Frontend:** React 18, React Router
- **Styling:** CSS3 with responsive design
- **State Management:** React Hooks (useState, useEffect)
- **Build Tool:** Create React App
- **Deployment:** Vercel/Netlify ready
- **AI/ML:** Custom algorithms for venue matching

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/sound-squeeze-app.git

# Navigate to project directory
cd sound-squeeze-app

# Install dependencies
npm install

# Start development server
npm start
```

### Build for Production

```bash
# Create production build
npm run build

# Serve locally (optional)
npm install -g serve
serve -s build
```

## 📱 App Structure

```
src/
├── components/           # React components
│   ├── Layout.js        # Main layout wrapper
│   ├── Header.js        # Navigation header
│   ├── Login.js         # Authentication
│   └── ...
├── services/            # API services
│   ├── SocialMediaAPI.js
│   ├── VenueDatabase.js
│   ├── AnalyticsService.js
│   └── OutreachService.js
├── config/              # Configuration
│   └── apiKeys.js
└── App.js              # Main application
```

## 🎯 Key Features

### **AI Venue Recommendations**
- Analyzes artist fan base by city
- Predicts ticket sales and attendance
- Matches venues based on capacity and location
- Provides confidence scores for bookings

### **Dual Booking System**
- **Auto-booking:** For venues with pre-established deals
- **Outreach:** Professional packages for new venue relationships
- Automated email templates and press kits
- Financial projections and ROI analysis

### **Enhanced Analytics**
- Revenue tracking and projections
- Performance metrics and KPIs
- Fan engagement analysis
- Social media performance insights

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
REACT_APP_ENV=production
REACT_APP_API_URL=https://api.soundsqueeze.com
REACT_APP_VERSION=1.0.0

# Social Media API Keys
REACT_APP_SPOTIFY_CLIENT_ID=your_spotify_client_id
REACT_APP_INSTAGRAM_APP_ID=your_instagram_app_id
REACT_APP_TIKTOK_CLIENT_KEY=your_tiktok_client_key
REACT_APP_YOUTUBE_API_KEY=your_youtube_api_key

# Venue Database API
REACT_APP_VENUE_API_KEY=your_venue_api_key
REACT_APP_VENUE_API_URL=https://api.venues.com
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=build
```

### Manual Deployment
Upload the `build` folder to any static hosting service.

## 📊 Performance

- **Bundle Size:** 84.76 kB (gzipped)
- **CSS Size:** 12.38 kB (gzipped)
- **Load Time:** < 2 seconds
- **Mobile Responsive:** ✅
- **SEO Optimized:** ✅

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎵 About Sound Squeeze

Sound Squeeze is a comprehensive platform designed to revolutionize how artists manage their tours and connect with venues. By leveraging AI and machine learning, we help artists make data-driven decisions about their touring strategy, maximize revenue, and build lasting relationships with venues.

### Key Benefits:
- **For Artists:** Streamlined tour management, AI-powered insights, automated booking
- **For Venues:** Quality artist recommendations, financial projections, reduced booking friction
- **For the Industry:** Data-driven decisions, improved artist-venue relationships, increased transparency

## 📞 Support

For support, email support@soundsqueeze.com or join our Discord community.

## 🌟 Roadmap

- [ ] Backend API integration
- [ ] Real-time collaboration features
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Payment processing integration
- [ ] Multi-language support

---

**Built with ❤️ for the music industry** 🎵✨
