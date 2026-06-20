import React from 'react';
import { Star, ShieldAlert, BadgeCheck, Languages, User } from 'lucide-react';

const GuideCard = ({ guide, showBio = true }) => {
  return (
    <div className="guide-card flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <div className="guide-avatar-wrapper">
          {guide.avatar ? (
            <img src={guide.avatar} alt={guide.name} className="guide-avatar" />
          ) : (
            <div className="guide-avatar-placeholder flex items-center justify-center">
              <User size={32} className="text-secondary" />
            </div>
          )}
          {guide.verified && (
            <div className="verified-badge" title="Vetted and Certified Guide">
              <BadgeCheck size={18} className="fill-success stroke-surface" strokeWidth={1.5} />
            </div>
          )}
        </div>
        <div className="guide-meta-main">
          <div className="flex items-center gap-1.5">
            <h3 className="guide-name">{guide.name}</h3>
            <span className="badge badge-accent btn-sm py-0.5">LOCAL GUIDE</span>
          </div>
          <div className="flex items-center gap-1 rating-row">
            <Star size={14} className="fill-accent stroke-accent" />
            <span className="guide-rating">{guide.rating}</span>
            <span className="guide-trips">({guide.tripsCompleted} rides)</span>
          </div>
        </div>
      </div>

      <div className="guide-details-grid">
        <div className="detail-item">
          <span className="detail-label">Scooter Model</span>
          <span className="detail-value">{guide.vehicleName}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Registration No.</span>
          <span className="detail-value text-mono">{guide.vehicleNumber}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Experience</span>
          <span className="detail-value">{guide.experience}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Languages</span>
          <span className="detail-value flex items-center gap-1">
            <Languages size={12} />
            {guide.languages.join(', ')}
          </span>
        </div>
      </div>

      {showBio && (
        <div className="guide-bio-box">
          <p className="guide-bio-text">"{guide.bio}"</p>
        </div>
      )}
    </div>
  );
};

export default GuideCard;

// Style for Guide Card
const guideCardStyles = document.createElement('style');
guideCardStyles.textContent = `
  .guide-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 1.5rem;
    box-shadow: var(--shadow-sm);
    text-align: left;
  }
  .guide-avatar-wrapper {
    position: relative;
    width: 65px;
    height: 65px;
  }
  .guide-avatar {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid var(--accent);
  }
  .guide-avatar-placeholder {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: var(--accent-light);
    border: 2px solid var(--accent);
    color: var(--primary);
  }
  .verified-badge {
    position: absolute;
    bottom: -2px;
    right: -2px;
    background: var(--surface);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .fill-success {
    fill: var(--success);
  }
  .stroke-surface {
    stroke: var(--surface);
  }
  .guide-meta-main {
    display: flex;
    flex-direction: column;
  }
  .guide-name {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--primary);
  }
  .rating-row {
    font-size: 0.85rem;
    margin-top: 0.25rem;
  }
  .guide-rating {
    font-weight: 700;
    color: var(--text-primary);
  }
  .guide-trips {
    color: var(--text-secondary);
  }
  .guide-details-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    padding: 1rem 0;
  }
  .detail-item {
    display: flex;
    flex-direction: column;
  }
  .detail-label {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .detail-value {
    font-size: 0.875rem;
    font-weight: 700;
    color: var(--primary);
    margin-top: 0.15rem;
  }
  .text-mono {
    font-family: ui-monospace, monospace;
    font-size: 0.8rem;
  }
  .guide-bio-box {
    background: var(--background);
    border-radius: var(--radius-md);
    padding: 0.85rem 1rem;
    border-left: 3px solid var(--accent);
  }
  .guide-bio-text {
    font-size: 0.825rem;
    font-style: italic;
    color: var(--text-primary);
    line-height: 1.4;
  }
`;
document.head.appendChild(guideCardStyles);
