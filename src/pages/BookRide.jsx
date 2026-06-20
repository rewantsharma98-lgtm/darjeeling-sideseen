import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Calendar, User, Phone, MapPin, Clock, FileText, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import { packages } from '../data/packages';

const BookRide = ({ bookingDetails, setBookingDetails }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const pkg = packages.find(p => p.id === id);

  useEffect(() => {
    if (!pkg) {
      navigate('/packages');
    }
  }, [pkg, navigate]);

  if (!pkg) return null;

  // Initialize form fields with existing context data if present
  const [form, setForm] = useState({
    name: bookingDetails?.name || '',
    phone: bookingDetails?.phone || '',
    pickupLocation: bookingDetails?.pickupLocation || '',
    date: bookingDetails?.date || '',
    time: bookingDetails?.time || '',
    notes: bookingDetails?.notes || ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Full Name is required';
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,12}$/.test(form.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!form.pickupLocation.trim()) newErrors.pickupLocation = 'Pickup location/hotel is required';
    if (!form.date) newErrors.date = 'Booking date is required';
    if (!form.time) newErrors.time = 'Pickup time is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Save details to global context
      const bookingId = `DJ${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingDetails({
        ...form,
        packageId: pkg.id,
        packageName: pkg.title,
        price: pkg.price,
        advanceAmount: pkg.advanceAmount,
        remainingAmount: pkg.remainingAmount,
        bookingId: bookingId
      });
      // Navigate to Payment
      navigate(`/payment/${pkg.id}`);
    }
  };

  return (
    <div className="book-ride-page section-padding">
      <div className="container">
        {/* Back Link */}
        <Link to={`/package/${pkg.id}`} className="back-link flex items-center gap-2 mb-6 text-left">
          <ArrowLeft size={16} />
          <span>Back to Package Details</span>
        </Link>

        <div className="booking-form-grid">
          {/* Form Column */}
          <div className="form-column">
            <div className="form-card-wrapper text-left">
              <h2 className="section-title-serif mb-2">Provide Ride Details</h2>
              <p className="section-subtitle-description mb-6">
                Your details are encrypted and shared only with your certified guide. We need these to coordinate your custom pickup.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Full Name */}
                <div className="form-group">
                  <label htmlFor="name" className="form-label flex items-center gap-2">
                    <User size={15} />
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                {/* Phone Number */}
                <div className="form-group">
                  <label htmlFor="phone" className="form-label flex items-center gap-2">
                    <Phone size={15} />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9876543210"
                    className={`form-input ${errors.phone ? 'input-error' : ''}`}
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>

                {/* Pickup Location */}
                <div className="form-group">
                  <label htmlFor="pickupLocation" className="form-label flex items-center gap-2">
                    <MapPin size={15} />
                    Pickup Location / Hotel Name
                  </label>
                  <input
                    type="text"
                    id="pickupLocation"
                    name="pickupLocation"
                    value={form.pickupLocation}
                    onChange={handleChange}
                    placeholder="e.g. Windamere Hotel, Mall Road"
                    className={`form-input ${errors.pickupLocation ? 'input-error' : ''}`}
                  />
                  {errors.pickupLocation && <span className="error-text">{errors.pickupLocation}</span>}
                </div>

                {/* Date & Time Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="form-group">
                    <label htmlFor="date" className="form-label flex items-center gap-2">
                      <Calendar size={15} />
                      Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      className={`form-input ${errors.date ? 'input-error' : ''}`}
                      min={new Date().toISOString().split('T')[0]}
                    />
                    {errors.date && <span className="error-text">{errors.date}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="time" className="form-label flex items-center gap-2">
                      <Clock size={15} />
                      Pickup Time
                    </label>
                    <input
                      type="time"
                      id="time"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      className={`form-input ${errors.time ? 'input-error' : ''}`}
                    />
                    {errors.time && <span className="error-text">{errors.time}</span>}
                  </div>
                </div>

                {/* Special Notes */}
                <div className="form-group">
                  <label htmlFor="notes" className="form-label flex items-center gap-2">
                    <FileText size={15} />
                    Special Notes / Health Requests (Optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="e.g. I prefer riding slow, need XL helmet, or have back issues"
                    rows="3"
                    className="form-input text-area-input"
                  />
                </div>

                <div className="submit-row flex justify-end mt-4">
                  <Button type="submit" variant="primary" icon={<ArrowRight size={18} />}>
                    Continue to Payment
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Checkout Info Sidebar */}
          <div className="checkout-sidebar">
            <div className="checkout-summary-card text-left">
              <h3 className="sidebar-title mb-4">Summary</h3>
              
              <div className="pkg-preview flex gap-3 mb-4">
                <img src={pkg.image} alt={pkg.title} className="sidebar-pkg-img" />
                <div>
                  <h4 className="sidebar-pkg-title">{pkg.title}</h4>
                  <span className="sidebar-pkg-duration">{pkg.duration} ride</span>
                </div>
              </div>

              <div className="sidebar-price-list flex flex-col gap-2">
                <div className="flex justify-between text-sm">
                  <span>Tour Package Fee</span>
                  <span>₹{pkg.price}</span>
                </div>
                <div className="flex justify-between text-sm border-bottom-dotted pb-2">
                  <span>Hygienic Kit & Helmet Fee</span>
                  <span className="text-success font-bold">FREE</span>
                </div>
                <div className="flex justify-between font-bold text-primary mt-2">
                  <span>Total Amount</span>
                  <span>₹{pkg.price}</span>
                </div>
              </div>

              <div className="guarantees-list flex flex-col gap-3 mt-6 pt-4 border-top">
                <div className="guarantee-item flex items-center gap-2">
                  <div className="shield-icon-wrapper">✓</div>
                  <span className="guarantee-text">No pre-payment of remaining ₹{pkg.remainingAmount} required. Pay cash later.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookRide;

// Inline Styles for BookRide Page
const bookStyles = document.createElement('style');
bookStyles.textContent = `
  .booking-form-grid {
    display: grid;
    grid-template-columns: 1.8fr 1.2fr;
    gap: 3.5rem;
    align-items: start;
  }
  @media (max-width: 992px) {
    .booking-form-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }
  .form-card-wrapper {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 2.5rem;
    box-shadow: var(--shadow-sm);
  }
  @media (max-width: 576px) {
    .form-card-wrapper {
      padding: 1.5rem;
    }
  }
  .section-subtitle-description {
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.5;
  }
  .input-error {
    border-color: #EF4444 !important;
  }
  .input-error:focus {
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.08) !important;
  }
  .error-text {
    font-size: 0.75rem;
    color: #EF4444;
    font-weight: 600;
    margin-top: 0.25rem;
    display: block;
  }
  .text-area-input {
    resize: none;
  }
  
  /* Sidebar Checkout Card */
  .checkout-summary-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 2rem;
    box-shadow: var(--shadow-sm);
  }
  .sidebar-title {
    font-family: var(--font-sans);
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--primary);
  }
  .pkg-preview {
    align-items: center;
  }
  .sidebar-pkg-img {
    width: 60px;
    height: 60px;
    border-radius: var(--radius-md);
    object-fit: cover;
  }
  .sidebar-pkg-title {
    font-family: var(--font-sans);
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--primary);
    line-height: 1.25;
  }
  .sidebar-pkg-duration {
    font-size: 0.75rem;
    color: var(--text-secondary);
  }
  .sidebar-price-list {
    border-top: 1px solid var(--border);
    padding-top: 1rem;
  }
  .border-top {
    border-top: 1px solid var(--border);
  }
  .shield-icon-wrapper {
    background: var(--success-bg);
    color: var(--success);
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: bold;
    flex-shrink: 0;
  }
  .guarantee-text {
    font-size: 0.8rem;
    color: var(--text-secondary);
    font-weight: 600;
    line-height: 1.4;
  }
`;
document.head.appendChild(bookStyles);
