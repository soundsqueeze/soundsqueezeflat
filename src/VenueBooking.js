import React, { useState } from 'react';
import './App.css';
import Layout from './Layout';
import Header from './Header';

function VenueBooking() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedAmenities, setSelectedAmenities] = useState('');
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    eventDate: '',
    eventTime: '',
    duration: '',
    expectedAttendance: '',
    specialRequirements: '',
    contactName: '',
    contactEmail: '',
    contactPhone: ''
  });

  const venues = [
    {
      id: 1,
      name: 'The Grand Arena',
      location: 'Los Angeles, CA',
      status: 'Available',
      statusType: 'success',
      capacity: '15,000',
      rating: '4.8',
      reviews: '128',
      image: '🏟️'
    },
    {
      id: 2,
      name: 'Metro Stadium',
      location: 'Chicago, IL',
      status: 'Pending',
      statusType: 'warning',
      capacity: '25,000',
      rating: '4.6',
      reviews: '96',
      image: '🏟️'
    }
  ];

  const mapPins = [
    { id: 1, label: 'Stareares', x: 60, y: 40 },
    { id: 2, label: '', x: 30, y: 60 },
    { id: 3, label: '', x: 80, y: 30 },
    { id: 4, label: '', x: 45, y: 70 },
    { id: 5, label: '', x: 70, y: 50 }
  ];

  const streetNames = [
    'Migret', 'Bartrok', 'Rodes', 'E11', 'Badenbites', 
    'Rabio', 'Kuiges', 'Laxbates', 'Trevor', 'Vernet', 
    'Rambach', 'K3'
  ];


  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    console.log('Search query:', e.target.value);
  };

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
    console.log('City selected:', e.target.value);
  };

  const handleAmenitiesChange = (e) => {
    setSelectedAmenities(e.target.value);
    console.log('Amenities selected:', e.target.value);
  };

  const handleViewDetails = (venueId) => {
    const venue = venues.find(v => v.id === venueId);
    setSelectedVenue(venue);
    setShowBookingForm(true);
  };

  const handleBookingFormChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    console.log('Booking submitted:', { venue: selectedVenue, booking: bookingForm });
    alert(`Booking request submitted for ${selectedVenue.name}!`);
    setShowBookingForm(false);
    setSelectedVenue(null);
    setBookingForm({
      eventDate: '',
      eventTime: '',
      duration: '',
      expectedAttendance: '',
      specialRequirements: '',
      contactName: '',
      contactEmail: '',
      contactPhone: ''
    });
  };

  const handleCancelBooking = () => {
    setShowBookingForm(false);
    setSelectedVenue(null);
    setBookingForm({
      eventDate: '',
      eventTime: '',
      duration: '',
      expectedAttendance: '',
      specialRequirements: '',
      contactName: '',
      contactEmail: '',
      contactPhone: ''
    });
  };

  const handleMapPinClick = (pinId) => {
    console.log('Map pin clicked:', pinId);
    alert(`Viewing location ${pinId}`);
  };

  return (
    <Layout>
      <Header title="Venue Booking" />

        {/* Search and Filter Bar */}
        <div className="search-filter-bar">
          <div className="search-input-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search venues by name or location"
              value={searchQuery}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>
          <div className="filter-dropdown">
            <label className="filter-label">City</label>
            <select
              value={selectedCity}
              onChange={handleCityChange}
              className="filter-select"
            >
              <option value="">Select City</option>
              <option value="los-angeles">Los Angeles</option>
              <option value="chicago">Chicago</option>
              <option value="new-york">New York</option>
            </select>
            <span className="dropdown-arrow">▼</span>
          </div>
          <div className="filter-dropdown">
            <label className="filter-label">Amenities</label>
            <select
              value={selectedAmenities}
              onChange={handleAmenitiesChange}
              className="filter-select"
            >
              <option value="">Select Amenities</option>
              <option value="parking">Parking</option>
              <option value="catering">Catering</option>
              <option value="sound">Sound System</option>
            </select>
            <span className="dropdown-arrow">▼</span>
          </div>
        </div>

        {/* Booking Form Modal */}
        {showBookingForm && selectedVenue && (
          <div className="booking-modal">
            <div className="booking-modal-content">
              <div className="booking-header">
                <h3>Book {selectedVenue.name}</h3>
                <button className="close-booking-btn" onClick={handleCancelBooking}>
                  ✕
                </button>
              </div>
              
              <div className="venue-info">
                <div className="venue-details">
                  <span className="venue-location">{selectedVenue.location}</span>
                  <span className="venue-capacity">Capacity: {selectedVenue.capacity}</span>
                  <span className="venue-rating">⭐ {selectedVenue.rating} ({selectedVenue.reviews} reviews)</span>
                </div>
              </div>

              <form onSubmit={handleSubmitBooking} className="booking-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="eventDate">Event Date *</label>
                    <input
                      type="date"
                      id="eventDate"
                      name="eventDate"
                      value={bookingForm.eventDate}
                      onChange={handleBookingFormChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="eventTime">Event Time *</label>
                    <input
                      type="time"
                      id="eventTime"
                      name="eventTime"
                      value={bookingForm.eventTime}
                      onChange={handleBookingFormChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="duration">Duration (hours) *</label>
                    <input
                      type="number"
                      id="duration"
                      name="duration"
                      value={bookingForm.duration}
                      onChange={handleBookingFormChange}
                      required
                      min="1"
                      max="24"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="expectedAttendance">Expected Attendance *</label>
                    <input
                      type="number"
                      id="expectedAttendance"
                      name="expectedAttendance"
                      value={bookingForm.expectedAttendance}
                      onChange={handleBookingFormChange}
                      required
                      min="1"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="specialRequirements">Special Requirements</label>
                  <textarea
                    id="specialRequirements"
                    name="specialRequirements"
                    value={bookingForm.specialRequirements}
                    onChange={handleBookingFormChange}
                    placeholder="Any special requirements or requests"
                    rows="3"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contactName">Contact Name *</label>
                    <input
                      type="text"
                      id="contactName"
                      name="contactName"
                      value={bookingForm.contactName}
                      onChange={handleBookingFormChange}
                      required
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contactEmail">Contact Email *</label>
                    <input
                      type="email"
                      id="contactEmail"
                      name="contactEmail"
                      value={bookingForm.contactEmail}
                      onChange={handleBookingFormChange}
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contactPhone">Contact Phone *</label>
                  <input
                    type="tel"
                    id="contactPhone"
                    name="contactPhone"
                    value={bookingForm.contactPhone}
                    onChange={handleBookingFormChange}
                    required
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div className="booking-actions">
                  <button type="button" className="cancel-booking-btn" onClick={handleCancelBooking}>
                    Cancel
                  </button>
                  <button type="submit" className="submit-booking-btn">
                    Submit Booking Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Content Grid */}
        <div className="venue-content-grid">
          {/* Venue Listings */}
          <div className="venue-listings">
            <div className="venue-cards">
              {venues.map((venue) => (
                <div key={venue.id} className="venue-card">
                  <div className="venue-image">
                    <span className="venue-image-placeholder">{venue.image}</span>
                  </div>
                  <div className="venue-info">
                    <div className="venue-header">
                      <h3 className="venue-name">{venue.name}</h3>
                      <span className={`venue-status ${venue.statusType}`}>
                        {venue.status}
                      </span>
                    </div>
                    <p className="venue-location">{venue.location}</p>
                    <div className="venue-details">
                      <div className="venue-detail">
                        <span className="detail-icon">👥</span>
                        <span className="detail-text">{venue.capacity} capacity</span>
                      </div>
                      <div className="venue-detail">
                        <span className="detail-icon">⭐</span>
                        <span className="detail-text">{venue.rating} ({venue.reviews} reviews)</span>
                      </div>
                    </div>
                    <button 
                      className="view-details-btn"
                      onClick={() => handleViewDetails(venue.id)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="venue-map">
            <div className="map-container">
              <div className="map-background">
                {/* Street Names */}
                {streetNames.map((street, index) => (
                  <div 
                    key={index} 
                    className="street-name"
                    style={{
                      left: `${Math.random() * 80 + 10}%`,
                      top: `${Math.random() * 80 + 10}%`
                    }}
                  >
                    {street}
                  </div>
                ))}
                
                {/* Map Pins */}
                {mapPins.map((pin) => (
                  <div
                    key={pin.id}
                    className="map-pin"
                    style={{
                      left: `${pin.x}%`,
                      top: `${pin.y}%`
                    }}
                    onClick={() => handleMapPinClick(pin.id)}
                  >
                    <span className="pin-icon">📍</span>
                    {pin.label && <span className="pin-label">{pin.label}</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
    </Layout>
  );
}

export default VenueBooking;
