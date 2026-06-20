import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Clock, Star, MapPin, Check, AlertTriangle, ArrowLeft, ShieldCheck, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import { packages } from '../data/packages';

const PackageDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const pkg = packages.find((p) => p.id === id);

  if (!pkg) {
    return (
      <div className="container section-padding text-center">
        <h2>Package Not Found</h2>
        <p className="mb-4">The sightseeing package you are looking for does not exist.</p>
        <Link to="/packages">
          <Button variant="primary">Back to Packages</Button>
        </Link>
      </div>
    );
  }

  const handleBookClick = () => {
    navigate(`/book/${pkg.id}`);
  };

  return (
    <div className="package-details-page section-padding">
      <div className="container">
        {/* Back Link */}
        <Link to="/packages" className="back-link flex items-center gap-2 mb-6 text-left">
          <ArrowLeft size={16} />
          <span>Back to Sightseeing Packages</span>
        </Link>

        {/* Hero Banner Image */}
        <motion.div 
          className="details-hero-banner mb-8"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img src={pkg.image} alt={pkg.title} className="banner-img" />
          <div className="banner-overlay"></div>
          <div className="banner-content text-left">
            <span className="badge badge-accent mb-2">SIGHTSEEING RIDE</span>
            <h1>{pkg.title}</h1>
            <div className="flex items-center gap-4 flex-wrap mt-2">
              <span className="flex items-center gap-1 text-white text-sm">
                <Clock size={16} className="accent-color" />
                <strong>Duration:</strong> {pkg.duration}
              </span>
              <span className="flex items-center gap-1 text-white text-sm">
                <Star size={16} className="fill-accent stroke-accent" />
                <strong>{pkg.rating.toFixed(2)}</strong> ({pkg.reviewsCount} reviews)
              </span>
            </div>
          </div>
        </motion.div>

        {/* Layout Grid */}
        <div className="details-grid">
          {/* Left Column: Details */}
          <div className="details-left text-left">
            <div className="detail-section mb-6">
              <h2 className="section-title-serif mb-4">About the Experience</h2>
              <p className="details-desc">{pkg.description}</p>
            </div>

            {/* Places Covered */}
            <div className="detail-section mb-6 border-top-section">
              <h3 className="section-title-sans mb-4">Itinerary & Places Covered</h3>
              <div className="itinerary-list flex flex-col gap-4">
                {pkg.placesCovered.map((place, idx) => (
                  <div key={idx} className="itinerary-item flex gap-3">
                    <div className="itinerary-marker flex flex-col items-center">
                      <div className="marker-dot"></div>
                      {idx < pkg.placesCovered.length - 1 && <div className="marker-line"></div>}
                    </div>
                    <div>
                      <h4 className="itinerary-place">{place}</h4>
                      <p className="itinerary-detail-text">Stop and explore the local sights, take photos, and learn historical highlights from your guide.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* What's Included */}
            <div className="detail-section mb-6 border-top-section">
              <h3 className="section-title-sans mb-4">What's Included</h3>
              <div className="included-grid grid grid-cols-2 grid-md-1 gap-3">
                {pkg.whatsIncluded.map((item, idx) => (
                  <div key={idx} className="included-item flex items-center gap-2">
                    <div className="check-box">
                      <Check size={14} className="stroke-primary" />
                    </div>
                    <span className="included-text">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety Information */}
            <div className="detail-section mb-6 border-top-section">
              <h3 className="section-title-sans mb-4">Safety Information</h3>
              <div className="safety-box flex flex-col gap-3">
                {pkg.safetyInfo.map((info, idx) => (
                  <div key={idx} className="safety-info-item flex gap-2">
                    <AlertTriangle size={16} className="stroke-accent flex-shrink-0" style={{ marginTop: '2px' }} />
                    <span className="safety-text">{info}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Pricing & Booking Card (Sticky) */}
          <div className="details-right">
            <div className="booking-sticky-card">
              <h3 className="card-heading mb-4">Pricing Breakdown</h3>
              
              <div className="price-breakdown flex flex-col gap-3 mb-6">
                <div className="breakdown-row flex justify-between">
                  <span className="row-label">Sightseeing Package Fee</span>
                  <span className="row-val font-bold">₹{pkg.price}</span>
                </div>
                <div className="breakdown-row flex justify-between">
                  <span className="row-label text-accent font-bold">Booking Advance (Pay Now)</span>
                  <span className="row-val text-accent font-bold">₹{pkg.advanceAmount}</span>
                </div>
                <div className="breakdown-row flex justify-between border-top-dotted">
                  <span className="row-label">Pay remaining cash to guide</span>
                  <span className="row-val">₹{pkg.remainingAmount}</span>
                </div>
              </div>

              <div className="trust-card-bullets flex flex-col gap-3 mb-6">
                <div className="trust-bullet flex items-center gap-2">
                  <ShieldCheck size={16} className="stroke-secondary" />
                  <span>Free cancellation up to 24h prior</span>
                </div>
                <div className="trust-bullet flex items-center gap-2">
                  <Heart size={16} className="stroke-secondary" />
                  <span>Local insurance check included</span>
                </div>
              </div>

              <Button 
                variant="primary" 
                className="btn-block py-3" 
                onClick={handleBookClick}
              >
                Book This Sightseeing Ride
              </Button>
              <p className="booking-card-footer mt-3 text-center">No hidden card fees. Standard pricing is verified.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetails;

// Custom styling for Details Page
const detailsStyles = document.createElement('style');
detailsStyles.textContent = `
  .back-link {
    font-weight: 600;
    color: var(--primary);
    width: fit-content;
  }
  .back-link:hover {
    color: var(--accent);
  }
  .details-hero-banner {
    position: relative;
    border-radius: var(--radius-lg);
    height: 380px;
    overflow: hidden;
    box-shadow: var(--shadow-md);
  }
  @media (max-width: 768px) {
    .details-hero-banner {
      height: 250px;
    }
  }
  .banner-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .banner-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(180deg, rgba(27,67,50,0) 30%, rgba(27,67,50,0.85) 100%);
  }
  .banner-content {
    position: absolute;
    bottom: 24px;
    left: 24px;
    right: 24px;
    z-index: 5;
  }
  .banner-content h1 {
    color: var(--surface);
    font-size: 2.25rem;
    margin-top: 0.25rem;
  }
  @media (max-width: 576px) {
    .banner-content h1 {
      font-size: 1.5rem;
    }
  }
  .text-white {
    color: #ffffff;
  }
  .accent-color {
    color: var(--accent);
  }
  
  .details-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 3.5rem;
    align-items: start;
  }
  @media (max-width: 992px) {
    .details-grid {
      grid-template-columns: 1fr;
      gap: 2.5rem;
    }
  }
  .section-title-serif {
    font-family: var(--font-serif);
    color: var(--primary);
    font-size: 1.75rem;
    font-weight: 700;
  }
  .section-title-sans {
    font-family: var(--font-sans);
    color: var(--primary);
    font-size: 1.25rem;
    font-weight: 700;
  }
  .details-desc {
    font-size: 1rem;
    color: var(--text-secondary);
    line-height: 1.6;
  }
  .border-top-section {
    border-top: 1px solid var(--border);
    padding-top: 2rem;
  }
  
  /* Itinerary Line Style */
  .itinerary-list {
    margin-top: 1rem;
  }
  .itinerary-item {
    position: relative;
  }
  .itinerary-marker {
    width: 20px;
    position: relative;
  }
  .marker-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--accent);
    border: 2px solid var(--primary);
    margin-top: 6px;
    z-index: 2;
  }
  .marker-line {
    width: 2px;
    background: var(--border);
    position: absolute;
    top: 16px;
    bottom: -16px;
    left: 4px;
    z-index: 1;
  }
  .itinerary-place {
    font-family: var(--font-sans);
    font-size: 1rem;
    font-weight: 700;
    color: var(--primary);
    text-align: left;
  }
  .itinerary-detail-text {
    font-size: 0.85rem;
    color: var(--text-secondary);
    text-align: left;
    margin-top: 0.15rem;
  }
  
  /* Included List */
  .included-item {
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 0.75rem 1rem;
    border-radius: var(--radius-md);
  }
  .check-box {
    background: var(--secondary-light);
    color: var(--primary);
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .stroke-primary {
    stroke: var(--primary);
  }
  .included-text {
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--text-primary);
  }
  
  /* Safety Box */
  .safety-box {
    background: #FFFBEB;
    border: 1px solid #FEF3C7;
    border-radius: var(--radius-md);
    padding: 1.25rem;
  }
  .safety-info-item {
    font-size: 0.85rem;
    color: #92400E;
    line-height: 1.45;
  }
  .flex-shrink-0 {
    flex-shrink: 0;
  }

  /* Booking Sticky Card */
  .booking-sticky-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 2rem;
    box-shadow: var(--shadow-md);
    position: sticky;
    top: 100px;
  }
  .card-heading {
    font-family: var(--font-sans);
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--primary);
    border-bottom: 1px solid var(--border);
    padding-bottom: 0.75rem;
  }
  .price-breakdown {
    text-align: left;
  }
  .breakdown-row {
    font-size: 0.9rem;
    color: var(--text-primary);
  }
  .border-top-dotted {
    border-top: 1px dashed var(--border);
    padding-top: 0.75rem;
  }
  .trust-card-bullets {
    border-top: 1px solid var(--border);
    padding-top: 1rem;
    text-align: left;
  }
  .trust-bullet {
    font-size: 0.8rem;
    color: var(--text-secondary);
    font-weight: 600;
  }
  .stroke-secondary {
    stroke: var(--secondary);
  }
  .booking-card-footer {
    font-size: 0.7rem;
    color: var(--text-secondary);
  }
`;
document.head.appendChild(detailsStyles);
