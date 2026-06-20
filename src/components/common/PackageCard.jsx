import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from './Button';

const PackageCard = ({ pkg }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      className="card-premium flex flex-col justify-between"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{ height: '100%' }}
    >
      <div>
        <div className="card-img-wrapper mb-4">
          <img src={pkg.image} alt={pkg.title} loading="lazy" />
          <div className="card-duration-badge flex items-center gap-1">
            <Clock size={13} />
            <span>{pkg.duration}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1 rating-text">
            <Star size={14} className="fill-accent stroke-accent" />
            <span className="font-bold">{pkg.rating.toFixed(2)}</span>
            <span className="reviews-count">({pkg.reviewsCount})</span>
          </div>
          <span className="price-tag font-bold">₹{pkg.price}</span>
        </div>

        <h3 className="package-title mb-2">{pkg.title}</h3>
        <p className="package-description mb-4">{pkg.subtitle}</p>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <Button 
          variant="outline" 
          className="btn-block" 
          onClick={() => navigate(`/package/${pkg.id}`)}
          icon={<ArrowRight size={16} />}
        >
          View Details
        </Button>
      </div>
    </motion.div>
  );
};

export default PackageCard;

// Package Card specific CSS rules
const cardStyles = document.createElement('style');
cardStyles.textContent = `
  .mb-2 { margin-bottom: 0.5rem; }
  .mb-4 { margin-bottom: 1rem; }
  .font-bold { font-weight: 700; }
  .card-duration-badge {
    position: absolute;
    bottom: 12px;
    left: 12px;
    background: rgba(27, 67, 50, 0.95);
    color: var(--surface);
    padding: 0.35rem 0.75rem;
    border-radius: var(--radius-full);
    font-size: 0.75rem;
    font-weight: 700;
  }
  .rating-text {
    font-size: 0.85rem;
    color: var(--text-primary);
  }
  .fill-accent {
    fill: var(--accent);
  }
  .stroke-accent {
    stroke: var(--accent);
  }
  .reviews-count {
    color: var(--text-secondary);
  }
  .price-tag {
    color: var(--primary);
    font-size: 1.2rem;
    font-family: var(--font-sans);
  }
  .package-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--primary);
    line-height: 1.3;
    text-align: left;
  }
  .package-description {
    font-size: 0.875rem;
    color: var(--text-secondary);
    text-align: left;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    line-height: 1.4;
  }
`;
document.head.appendChild(cardStyles);
