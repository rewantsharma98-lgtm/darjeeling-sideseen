import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Award, CheckCircle2, User, Landmark, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import StatusBadge from '../components/common/StatusBadge';
import Button from '../components/common/Button';
import { defaultGuide } from '../data/guides';

const RideCompleted = ({ bookingDetails }) => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!bookingDetails || !bookingDetails.name) {
      navigate('/packages');
    }
  }, [bookingDetails, navigate]);

  if (!bookingDetails) return null;

  return (
    <div className="ride-completed-page section-padding">
      <div className="container max-width-md">
        <motion.div 
          className="receipt-card text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Success Check Icon */}
          <div className="flex justify-center mb-6">
            <div className="completed-icon-circle flex items-center justify-center">
              <CheckCircle2 size={44} className="stroke-primary" />
            </div>
          </div>

          <span className="receipt-tag font-bold mb-1">Trip Completed</span>
          <h2 className="receipt-title mb-2" style={{ fontFamily: 'var(--font-serif)' }}>Thank You for Riding!</h2>
          <p className="section-subtitle-description mb-6" style={{ maxWidth: '440px', margin: '0 auto 1.5rem' }}>
            We hope you enjoyed exploring the beautiful landmarks of Darjeeling. Your safety and comfort are our top priority.
          </p>

          <div className="status-badge-wrapper flex justify-center mb-6">
            <StatusBadge status="Ride Completed" />
          </div>

          {/* Final Receipt details box */}
          <div className="final-bill-card text-left p-6 mb-8">
            <h4 className="bill-card-title mb-4 border-bottom-dotted pb-2 flex justify-between">
              <span>Final Bill Summary</span>
              <span className="text-mono font-bold text-xs" style={{ color: 'var(--text-secondary)' }}>ID: {bookingId}</span>
            </h4>

            <div className="flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-secondary-color">Sightseeing Package</span>
                <span className="font-bold text-primary">{bookingDetails.packageName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-secondary-color font-bold">Total Fare</span>
                <span className="font-bold">₹{bookingDetails.price}</span>
              </div>
              <div className="flex justify-between text-sm text-success bg-success-bg p-2 rounded">
                <span className="font-bold">Advance Paid Online</span>
                <span className="font-bold">-₹{bookingDetails.advanceAmount}</span>
              </div>
              <div className="flex justify-between text-sm border-top pt-3 bg-accent-light p-3 rounded">
                <div>
                  <span className="font-bold text-accent display-block" style={{ display: 'block', fontSize: '0.8rem' }}>BALANCE AMOUNT DUE</span>
                  <span className="text-secondary-color text-xs">Pay guide via Cash or UPI Scan</span>
                </div>
                <span className="font-bold text-accent text-lg">₹{bookingDetails.remainingAmount}</span>
              </div>
            </div>
          </div>

          {/* Guide Details Mini */}
          <div className="completed-guide-info flex items-center gap-3 p-4 mb-8 text-left">
            {defaultGuide.avatar ? (
              <img src={defaultGuide.avatar} alt="Sonam" className="guide-mini-avatar" />
            ) : (
              <div className="guide-mini-avatar-placeholder flex items-center justify-center">
                <User size={20} className="text-secondary" />
              </div>
            )}
            <div>
              <h5 className="guide-complete-title font-bold text-primary">Sonam Tamang</h5>
              <span className="text-secondary-color text-xs">Certified Scooter Guide</span>
            </div>
            <div className="badge badge-success font-bold text-xs py-0.5 ml-auto">PAID BALANCE?</div>
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-3">
            <Button 
              variant="primary" 
              className="btn-block py-3" 
              onClick={() => navigate(`/review/${bookingId}`)}
              icon={<ArrowRight size={18} />}
            >
              Leave a Guide Review
            </Button>
            <button className="btn btn-outline btn-block text-sm" onClick={() => navigate('/')}>
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RideCompleted;

// CSS for Completed Page
const completedStyles = document.createElement('style');
completedStyles.textContent = `
  .completed-icon-circle {
    background: var(--secondary-light);
    color: var(--primary);
    width: 80px;
    height: 80px;
    border-radius: 50%;
  }
  .final-bill-card {
    background: var(--background);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
  }
  .bill-card-title {
    font-family: var(--font-sans);
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--primary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .display-block {
    display: block;
  }
  .ml-auto {
    margin-left: auto;
  }
  .text-lg {
    font-size: 1.35rem;
    font-family: var(--font-sans);
  }
  .completed-guide-info {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
  }
  .guide-complete-title {
    font-family: var(--font-sans);
  }
  .guide-mini-avatar {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    object-fit: cover;
    border: 1.5px solid var(--accent);
  }
  .guide-mini-avatar-placeholder {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--accent-light);
    border: 1.5px solid var(--accent);
    color: var(--primary);
  }
`;
document.head.appendChild(completedStyles);
