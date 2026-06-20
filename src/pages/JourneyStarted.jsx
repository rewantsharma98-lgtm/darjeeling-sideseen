import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Compass, ShieldCheck, Star, ShieldAlert, AlertOctagon, User } from 'lucide-react';
import { motion } from 'framer-motion';
import StatusBadge from '../components/common/StatusBadge';
import { packages } from '../data/packages';
import { defaultGuide } from '../data/guides';

const JourneyStarted = ({ bookingDetails }) => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [activeStepIdx, setActiveStepIdx] = useState(1); // Simulate progress through places

  const pkg = packages.find(p => p.id === bookingDetails?.packageId);

  useEffect(() => {
    if (!bookingDetails || !bookingDetails.name) {
      navigate('/packages');
    }
  }, [bookingDetails, navigate]);

  if (!bookingDetails || !pkg) return null;

  // Auto-advance itinerary checkpoints slightly for visual dynamic realism during testing
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStepIdx(prev => (prev < pkg.placesCovered.length - 1 ? prev + 1 : prev));
    }, 15000);
    return () => clearInterval(timer);
  }, [pkg]);

  return (
    <div className="journey-started-page section-padding">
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
              <span className="receipt-tag font-bold">Ride In Progress</span>
              <h2 className="receipt-title">Explore Darjeeling</h2>
            </div>
            <div className="status-badge-wrapper">
              <StatusBadge status="Journey in progress" />
            </div>
          </div>

          {/* Guide brief */}
          <div className="guide-ride-banner flex items-center justify-between p-4 mb-6">
            <div className="flex items-center gap-3">
              {defaultGuide.avatar ? (
                <img src={defaultGuide.avatar} alt="Sonam" className="guide-mini-avatar" />
              ) : (
                <div className="guide-mini-avatar-placeholder flex items-center justify-center">
                  <User size={20} className="text-secondary" />
                </div>
              )}
              <div>
                <span className="banner-sub">Riding with</span>
                <h4 className="guide-mini-name">Sonam Tamang</h4>
              </div>
            </div>
            <div className="text-right">
              <span className="banner-sub">Scooter Plate</span>
              <p className="guide-mini-vehicle font-bold text-mono">WB-74-AX-5524</p>
            </div>
          </div>

          {/* Active Itinerary Progress */}
          <div className="itinerary-progress-section mb-6">
            <h3 className="section-title-sans font-bold mb-4 flex items-center gap-2">
              <Compass size={18} className="text-accent" />
              Sightseeing Progress
            </h3>

            <div className="progress-timeline flex flex-col gap-4">
              {pkg.placesCovered.map((place, idx) => {
                const isCompleted = idx < activeStepIdx;
                const isActive = idx === activeStepIdx;
                const isUpcoming = idx > activeStepIdx;

                return (
                  <div key={idx} className={`timeline-step flex gap-3 ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}>
                    <div className="timeline-marker flex flex-col items-center">
                      <div className={`step-dot ${isCompleted ? 'bg-success' : isActive ? 'bg-primary' : 'bg-border'}`}>
                        {isCompleted && '✓'}
                      </div>
                      {idx < pkg.placesCovered.length - 1 && <div className="step-line"></div>}
                    </div>
                    <div>
                      <h4 className={`step-place-name ${isActive ? 'font-bold' : ''}`}>
                        {place}
                      </h4>
                      <p className="step-status-sub">
                        {isCompleted ? 'Visited & Explored' : isActive ? 'Arrived / In Progress' : 'Upcoming stop'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Safety Check Box */}
          <div className="safety-checklist-card p-5 mb-6">
            <h4 className="checklist-title mb-3">Live Safety Verification</h4>
            
            <div className="checklist-grid flex flex-col gap-2.5">
              <div className="check-row flex items-center gap-2">
                <div className="check-icon-circle">✓</div>
                <span>Helmet provided and strapped securely</span>
              </div>
              <div className="check-row flex items-center gap-2">
                <div className="check-icon-circle">✓</div>
                <span>Speed limited to safe hill levels (&lt; 40km/h)</span>
              </div>
              <div className="check-row flex items-center gap-2">
                <div className="check-icon-circle">✓</div>
                <span>Local tourist guide permit active</span>
              </div>
            </div>
          </div>

          {/* SOS Help Trigger */}
          <div className="sos-banner flex items-center justify-between p-4 rounded">
            <div className="flex items-center gap-3">
              <AlertOctagon size={24} className="stroke-error" />
              <div>
                <h5 className="sos-title">Emergency Solo Safety SOS</h5>
                <p className="sos-desc">Instant alert to our central hill-support desk</p>
              </div>
            </div>
            <button className="sos-btn font-bold" onClick={() => alert("SOS Alert triggered! Our central support is calling you immediately and tracking your GPS.")}>
              SOS
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default JourneyStarted;

// Styles for Journey Started
const journeyStyles = document.createElement('style');
journeyStyles.textContent = `
  .guide-ride-banner {
    background: var(--background);
    border-radius: var(--radius-md);
    border: 1px solid var(--border);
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
  .banner-sub {
    display: block;
    font-size: 0.7rem;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .guide-mini-name {
    font-family: var(--font-sans);
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--primary);
  }
  .guide-mini-vehicle {
    font-size: 0.85rem;
    color: var(--primary);
  }
  
  /* Timeline indicators */
  .progress-timeline {
    margin-top: 1rem;
  }
  .timeline-step {
    opacity: 0.65;
    transition: all 0.3s ease;
  }
  .timeline-step.completed {
    opacity: 0.9;
  }
  .timeline-step.active {
    opacity: 1;
  }
  .step-dot {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.7rem;
    color: var(--surface);
    font-weight: bold;
    z-index: 2;
  }
  .bg-success {
    background-color: var(--success);
  }
  .bg-primary {
    background-color: var(--primary);
  }
  .bg-border {
    background-color: var(--border);
    color: var(--text-secondary);
  }
  .step-line {
    width: 2px;
    background: var(--border);
    position: absolute;
    top: 22px;
    bottom: -22px;
    left: 10px;
    z-index: 1;
  }
  .timeline-step.completed .step-line {
    background: var(--success);
  }
  .step-place-name {
    font-family: var(--font-sans);
    font-size: 0.95rem;
    color: var(--primary);
    text-align: left;
  }
  .step-status-sub {
    font-size: 0.75rem;
    color: var(--text-secondary);
    text-align: left;
  }
  .timeline-step.active .step-place-name {
    color: var(--primary);
  }
  .timeline-step.completed .step-place-name {
    color: var(--text-secondary);
    text-decoration: line-through;
  }
  
  /* Safety Check card */
  .safety-checklist-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
  }
  .checklist-title {
    font-family: var(--font-sans);
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--primary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border-bottom: 1px solid var(--border);
    padding-bottom: 0.5rem;
  }
  .check-icon-circle {
    background: var(--success-bg);
    color: var(--success);
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.65rem;
    font-weight: bold;
  }
  .check-row span {
    font-size: 0.8rem;
    color: var(--text-primary);
    font-weight: 600;
  }
  
  /* SOS Banner */
  .sos-banner {
    background: #FEF2F2;
    border: 1px solid #FEE2E2;
  }
  .stroke-error {
    stroke: #EF4444;
  }
  .sos-title {
    font-family: var(--font-sans);
    font-size: 0.9rem;
    font-weight: 700;
    color: #991B1B;
  }
  .sos-desc {
    font-size: 0.75rem;
    color: #B91C1C;
  }
  .sos-btn {
    background: #EF4444;
    color: white;
    border: none;
    border-radius: var(--radius-full);
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 4px 10px rgba(239, 68, 68, 0.25);
    font-size: 0.75rem;
    transition: all 0.2s ease;
  }
  .sos-btn:hover {
    background: #DC2626;
    transform: scale(1.05);
  }
`;
document.head.appendChild(journeyStyles);
