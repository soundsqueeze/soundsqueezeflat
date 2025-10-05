import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import ProtectedRoute from './ProtectedRoute';

// Import all page components
import Login from './Login';
import EnhancedSignup from './EnhancedSignup';
import ArtistProfile from './ArtistProfile';
import TeamSetup from './TeamSetup';
import ConnectPlatforms from './ConnectPlatforms';
import ArtistDashboard from './ArtistDashboard';
import DashboardOverview from './DashboardOverview';
import CreateTour from './CreateTour';
import VenueDetails from './VenueDetails';
import BookingProcessing from './BookingProcessing';
import BookingRequests from './BookingRequests';
import TrackRequest from './TrackRequest';
import BookingConfirmed from './BookingConfirmed';
import BookingRequestFeedback from './BookingRequestFeedback';
import ToursManagement from './ToursManagement';
import EnhancedToursManagement from './EnhancedToursManagement';
import OriginalToursManagement from './OriginalToursManagement';
import ShowInformation from './ShowInformation';
import TourExpenses from './TourExpenses';
import VenueBooking from './VenueBooking';
import MessagesNotifications from './MessagesNotifications';
import RevenueAnalytics from './RevenueAnalytics';
import RevenueAnalyticsDetailed from './RevenueAnalyticsDetailed';
import ShowDetailsMSG from './ShowDetailsMSG';
import SettingsWalletBilling from './SettingsWalletBilling';
import ConnectedAccounts from './ConnectedAccounts';
import TeamMembers from './TeamMembers';
import PrivacySecurity from './PrivacySecurity';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Authentication Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<EnhancedSignup />} />
          
          {/* Onboarding Routes */}
          <Route path="/onboarding/profile" element={<ProtectedRoute><ArtistProfile /></ProtectedRoute>} />
          <Route path="/onboarding/team" element={<ProtectedRoute><TeamSetup /></ProtectedRoute>} />
          <Route path="/onboarding/platforms" element={<ProtectedRoute><ConnectPlatforms /></ProtectedRoute>} />
          
          {/* Main Dashboard Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><ArtistDashboard /></ProtectedRoute>} />
          <Route path="/dashboard/overview" element={<ProtectedRoute><DashboardOverview /></ProtectedRoute>} />
          
          {/* Tour Management Routes */}
          <Route path="/tours/create" element={<ProtectedRoute><CreateTour /></ProtectedRoute>} />
          <Route path="/tours/management" element={<ProtectedRoute><ToursManagement /></ProtectedRoute>} />
          <Route path="/tours/management/enhanced" element={<ProtectedRoute><EnhancedToursManagement /></ProtectedRoute>} />
          <Route path="/tours/management/original" element={<ProtectedRoute><OriginalToursManagement /></ProtectedRoute>} />
          <Route path="/tours/show/:id" element={<ProtectedRoute><ShowInformation /></ProtectedRoute>} />
          <Route path="/tours/expenses" element={<ProtectedRoute><TourExpenses /></ProtectedRoute>} />
          
          {/* Venue & Booking Routes */}
          <Route path="/venues/booking" element={<ProtectedRoute><VenueBooking /></ProtectedRoute>} />
          <Route path="/venues/:id" element={<ProtectedRoute><VenueDetails /></ProtectedRoute>} />
          <Route path="/bookings/processing" element={<ProtectedRoute><BookingProcessing /></ProtectedRoute>} />
          <Route path="/bookings/requests" element={<ProtectedRoute><BookingRequests /></ProtectedRoute>} />
          <Route path="/bookings/track/:id" element={<ProtectedRoute><TrackRequest /></ProtectedRoute>} />
          <Route path="/bookings/confirmed/:id" element={<ProtectedRoute><BookingConfirmed /></ProtectedRoute>} />
          <Route path="/bookings/feedback/:id" element={<ProtectedRoute><BookingRequestFeedback /></ProtectedRoute>} />
          
          {/* Communication Routes */}
          <Route path="/messages" element={<ProtectedRoute><MessagesNotifications /></ProtectedRoute>} />
          
          {/* Analytics Routes */}
          <Route path="/reports/analytics" element={<ProtectedRoute><RevenueAnalytics /></ProtectedRoute>} />
          <Route path="/reports/analytics/detailed" element={<ProtectedRoute><RevenueAnalyticsDetailed /></ProtectedRoute>} />
          <Route path="/reports/analytics/show/:id" element={<ProtectedRoute><ShowDetailsMSG /></ProtectedRoute>} />
          
          {/* Settings Routes */}
          <Route path="/settings/wallet" element={<ProtectedRoute><SettingsWalletBilling /></ProtectedRoute>} />
          <Route path="/settings/accounts" element={<ProtectedRoute><ConnectedAccounts /></ProtectedRoute>} />
          <Route path="/settings/team" element={<ProtectedRoute><TeamMembers /></ProtectedRoute>} />
          <Route path="/settings/privacy" element={<ProtectedRoute><PrivacySecurity /></ProtectedRoute>} />
          
          {/* Default redirect to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;