import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Navigation, Clock, ShieldCheck, PhoneCall, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import StatusBadge from '../components/common/StatusBadge';
import GuideCard from '../components/common/GuideCard';
import { defaultGuide } from '../data/guides';

const GuideAssigned = ({ bookingDetails }) => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!bookingDetails || !bookingDetails.name) {
      navigate('/packages');
    }
  }, [bookingDetails, navigate]);

  if (!bookingDetails) return null;

  return (
    <div className="guide-assigned-page section-padding">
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
              <span className="receipt-tag font-bold">Guide Matched</span>
              <h2 className="receipt-title">Guide Is On The Way</h2>
            </div>
            <div className="status-badge-wrapper">
              <StatusBadge status="Guide is arriving" />
            </div>
          </div>

          {/* Booking Summary Mini Bar */}
          <div className="receipt-id-box flex justify-between items-center mb-6">
            <div>
              <span className="box-label">Trip Reference</span>
              <span className="box-val font-bold text-mono">{bookingId}</span>
            </div>
            <div className="text-right">
              <span className="box-label">Pickup Location</span>
              <span className="box-val font-bold">{bookingDetails.pickupLocation}</span>
            </div>
          </div>

          {/* Guide Card Component */}
          <div className="mb-6">
            <GuideCard guide={defaultGuide} showBio={true} />
          </div>

          {/* Animated Route simulation */}
          <div className="route-simulation-box p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="route-label flex items-center gap-1">
                <Navigation size={13} className="text-accent" />
                Live scooter arrival
              </span>
              <span className="route-eta font-bold flex items-center gap-1">
                <Clock size={13} />
                ETA: 10 mins
              </span>
            </div>

            {/* Simulated mountain road SVG */}
            <div className="mountain-road-container">
              <svg viewBox="0 0 300 60" fill="none" className="road-svg">
                {/* Winding mountain road outline */}
                <path 
                  d="M10 30 C 50 10, 100 50, 150 25 C 200 5, 250 50, 290 30" 
                  stroke="#E5E7EB" 
                  strokeWidth="6" 
                  strokeLinecap="round"
                />
                <path 
                  d="M10 30 C 50 10, 100 50, 150 25 C 200 5, 250 50, 290 30" 
                  stroke="#2D6A4F" 
                  strokeWidth="2" 
                  strokeDasharray="4,4" 
                  strokeLinecap="round"
                />
                
                {/* Pickup marker */}
                <circle cx="290" cy="30" r="6" fill="#1B4332" />
                <circle cx="290" cy="30" r="12" stroke="#1B4332" strokeWidth="2" className="pulse-circle" />
                
                {/* Scooter guide marker animating */}
                <motion.g
                  animate={{
                    x: [0, 80, 160, 240, 275],
                    y: [0, -10, -5, -20, 0]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 12,
                    ease: "linear"
                  }}
                >
                  <circle cx="15" cy="30" r="7" fill="#D4A373" />
                  <path d="M12 30 H 18" stroke="#1B4332" strokeWidth="1.5" />
                </motion.g>
              </svg>
              <div className="flex justify-between road-labels-row mt-2">
                <span className="road-point-label">Sonam (Hub)</span>
                <span className="road-point-label text-right">You (Hotel)</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="guide-actions-bar flex gap-4">
            <button className="btn btn-outline flex-grow flex items-center justify-center gap-2 py-2.5 text-sm" onClick={() => alert("Simulating a phone call to Sonam Tamang...")}>
              <PhoneCall size={14} />
              Call Guide
            </button>
            <button className="btn btn-outline flex-grow flex items-center justify-center gap-2 py-2.5 text-sm" onClick={() => alert("Opening chat simulation...")}>
              <MessageCircle size={14} />
              Message
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GuideAssigned;

// Custom styling for Guide Assigned Page
const guideAssignedStyles = document.createElement('style');
guideAssignedStyles.textContent = `
  .route-simulation-box {
    background: #FAF8F5;
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
  }
  .route-label {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--primary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .route-eta {
    font-size: 0.85rem;
    color: var(--accent);
  }
  .mountain-road-container {
    width: 100%;
    margin-top: 1rem;
  }
  .road-svg {
    width: 100%;
    overflow: visible;
  }
  .pulse-circle {
    transform-origin: 290px 30px;
    animation: ping-soft 2s infinite ease-out;
  }
  @keyframes ping-soft {
    0% { transform: scale(0.6); opacity: 1; }
    100% { transform: scale(1.6); opacity: 0; }
  }
  .road-labels-row {
    font-size: 0.7rem;
    color: var(--text-secondary);
    font-weight: 600;
  }
  .guide-actions-bar {
    border-top: 1px solid var(--border);
    padding-top: 1.5rem;
  }
`;
document.head.appendChild(guideAssignedStyles);
