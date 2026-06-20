import React from 'react';
import { Star } from 'lucide-react';

const ReviewCard = ({ review }) => {
  return (
    <div className="review-card flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < review.stars ? "fill-accent stroke-accent" : "stroke-border"}
              style={{ stroke: i < review.stars ? 'var(--accent)' : '#D1D5DB' }}
            />
          ))}
        </div>
        <p className="review-comment mb-4">"{review.comment}"</p>
      </div>

      <div className="flex items-center gap-3 review-footer">
        <div className="review-user-avatar">
          {review.name.charAt(0)}
        </div>
        <div className="text-left">
          <h4 className="reviewer-name">{review.name}</h4>
          <div className="reviewer-sub flex items-center gap-1.5">
            <span className="reviewer-origin">{review.origin}</span>
            <span className="dot-separator">•</span>
            <span className="reviewer-package badge badge-accent font-bold py-0">{review.package}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;

// Style for Review Card
const reviewStyles = document.createElement('style');
reviewStyles.textContent = `
  .review-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 2rem;
    box-shadow: var(--shadow-sm);
    text-align: left;
    height: 100%;
    transition: all 0.3s ease;
  }
  .review-card:hover {
    box-shadow: var(--shadow-md);
    border-color: rgba(27, 67, 50, 0.1);
  }
  .review-comment {
    font-size: 0.95rem;
    color: var(--text-primary);
    line-height: 1.5;
    font-style: italic;
  }
  .review-footer {
    border-top: 1px solid var(--border);
    padding-top: 1rem;
    margin-top: auto;
  }
  .review-user-avatar {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: var(--accent-light);
    color: var(--accent);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 0.95rem;
  }
  .reviewer-name {
    font-family: var(--font-sans);
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--primary);
    line-height: 1.2;
  }
  .reviewer-sub {
    font-size: 0.75rem;
    color: var(--text-secondary);
    margin-top: 0.15rem;
  }
  .dot-separator {
    color: var(--border);
  }
  .reviewer-package {
    font-size: 0.65rem;
    padding: 0.1rem 0.4rem;
  }
`;
document.head.appendChild(reviewStyles);
