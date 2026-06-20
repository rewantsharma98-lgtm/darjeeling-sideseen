import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Calendar, Clock, MapPin, Receipt, Shield, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import StatusBadge from '../components/common/StatusBadge';

const BookingConfirmation = ({ bookingDetails }) => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    // If context is empty, redirect to packages
    if (!bookingDetails || !bookingDetails.name) {
      navigate('/packages');
    }
  }, [bookingDetails, navigate]);

  if (!bookingDetails) return null;

  return (
    <div className="confirmation-page section-padding">
      <div className="container max-width-md">
        <motion.div 
          className="receipt-card text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Header */}
          <div className="receipt-header flex justify-between items-center mb-6">
            <div>
              <span className="receipt-tag font-bold">Booking Confirmed</span>
              <h2 className="receipt-title">Your Ride Is Booked</h2>
            </div>
            <div className="status-badge-wrapper">
              <StatusBadge status="Searching for local guide..." />
            </div>
          </div>

          {/* Booking Summary Box */}
          <div className="receipt-id-box flex justify-between items-center mb-6">
            <div>
              <span className="box-label">Booking reference</span>
              <span className="box-val font-bold text-mono">{bookingId}</span>
            </div>
            <div className="text-right">
              <span className="box-label">Package selected</span>
              <span className="box-val font-bold">{bookingDetails.packageName}</span>
            </div>
          </div>

          {/* Searching Animation Visual */}
          <div className="radar-search-box flex flex-col items-center justify-center p-8 mb-6">
            <div className="radar-concentric-circles">
              <div className="radar-pulse circle-1"></div>
              <div className="radar-pulse circle-2"></div>
              <div className="radar-pulse circle-3"></div>
              <div className="radar-icon-center">
                <RefreshCw size={24} className="animate-spin text-accent" style={{ animationDuration: '4s' }} />
              </div>
            </div>
            <h3 className="radar-status-title mt-4">Finding Your Guide</h3>
            <p className="radar-status-desc">Matching you with an expert scooter rider close to {bookingDetails.pickupLocation}...</p>
          </div>

          {/* Details list */}
          <div className="receipt-details-list flex flex-col gap-4 pt-6 border-top">
            <h3 className="section-title-sans font-bold mb-2">Trip Receipt</h3>
            
            <div className="receipt-detail-item flex gap-3">
              <MapPin size={16} className="stroke-accent flex-shrink-0" style={{ marginTop: '3px' }} />
              <div>
                <span className="item-label">Pickup Hotel / Location</span>
                <p className="item-value font-bold">{bookingDetails.pickupLocation}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="receipt-detail-item flex gap-3">
                <Calendar size={16} className="stroke-accent flex-shrink-0" style={{ marginTop: '3px' }} />
                <div>
                  <span className="item-label">Date</span>
                  <p className="item-value font-bold">{bookingDetails.date}</p>
                </div>
              </div>

              <div className="receipt-detail-item flex gap-3">
                <Clock size={16} className="stroke-accent flex-shrink-0" style={{ marginTop: '3px' }} />
                <div>
                  <span className="item-label">Time</span>
                  <p className="item-value font-bold">{bookingDetails.time}</p>
                </div>
              </div>
            </div>

            <div className="receipt-detail-item flex gap-3">
              <Receipt size={16} className="stroke-accent flex-shrink-0" style={{ marginTop: '3px' }} />
              <div>
                <span className="item-label">Advance Paid</span>
                <p className="item-value font-bold text-success">₹{bookingDetails.advanceAmount} (via UPI)</p>
              </div>
            </div>

            <div className="receipt-detail-item flex gap-3">
              <Receipt size={16} className="stroke-accent flex-shrink-0" style={{ marginTop: '3px' }} />
              <div>
                <span className="item-label">Cash Remaining (Pay Guide After Tour)</span>
                <p className="item-value font-bold">₹{bookingDetails.remainingAmount}</p>
              </div>
            </div>
          </div>

          {/* Note */}
          <div className="flex gap-2 text-sm text-secondary-color bg-cream p-4 rounded mt-6 border-left-accent">
            <Shield size={16} className="stroke-primary flex-shrink-0" />
            <span>A certified local guide is assigned within moments. We will display driver details and scooter number here as soon as matched. You will receive notification links.</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BookingConfirmation;

// Custom CSS for Confirmation page
const confStyles = document.createElement('style');
confStyles.textContent = `
  .max-width-md {
    max-width: 600px;
    margin: 0 auto;
  }
  .receipt-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 3rem 2.5rem;
    box-shadow: var(--shadow-lg);
  }
  @media (max-width: 576px) {
    .receipt-card {
      padding: 2rem 1.25rem;
    }
  }
  .receipt-tag {
    font-size: 0.8rem;
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    display: block;
  }
  .receipt-title {
    font-size: 1.85rem;
    font-weight: 700;
    color: var(--primary);
  }
  .receipt-id-box {
    background: var(--background);
    border-radius: var(--radius-md);
    padding: 1rem 1.25rem;
    border: 1px solid var(--border);
  }
  .box-label {
    display: block;
    font-size: 0.75rem;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .box-val {
    font-size: 0.95rem;
    color: var(--primary);
  }
  
  /* Radar animation */
  .radar-search-box {
    background: #FAF8F5;
    border: 1px dashed var(--border);
    border-radius: var(--radius-md);
  }
  .radar-concentric-circles {
    position: relative;
    width: 100px;
    height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .radar-pulse {
    position: absolute;
    border: 2px solid var(--accent);
    border-radius: 50%;
    animation: radar-pulse 3s infinite ease-out;
    opacity: 0;
  }
  .circle-1 {
    width: 40px;
    height: 40px;
    animation-delay: 0s;
  }
  .circle-2 {
    width: 60px;
    height: 60px;
    animation-delay: 1s;
  }
  .circle-3 {
    width: 80px;
    height: 80px;
    animation-delay: 2s;
  }
  .radar-icon-center {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: var(--primary);
    color: var(--surface);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
  }
  @keyframes radar-pulse {
    0% {
      transform: scale(0.8);
      opacity: 0.5;
    }
    100% {
      transform: scale(1.6);
      opacity: 0;
    }
  }
  .radar-status-title {
    font-family: var(--font-sans);
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--primary);
  }
  .radar-status-desc {
    font-size: 0.8rem;
    color: var(--text-secondary);
    margin-top: 0.15rem;
  }
  
  /* Receipt item details */
  .receipt-detail-item {
    align-items: start;
  }
  .item-label {
    display: block;
    font-size: 0.75rem;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .item-value {
    font-size: 0.9rem;
    color: var(--primary);
    margin-top: 0.15rem;
  }
  .border-left-accent {
    border-left: 3px solid var(--accent);
  }
`;
document.head.appendChild(confStyles);
