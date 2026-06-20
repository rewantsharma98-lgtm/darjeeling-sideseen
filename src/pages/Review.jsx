import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Star, CheckCircle, ArrowRight, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/common/Button';

const Review = ({ bookingDetails }) => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!bookingDetails || !bookingDetails.name) {
      navigate('/packages');
    }
  }, [bookingDetails, navigate]);

  if (!bookingDetails) return null;

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const feedbackTags = [
    "Safe Driving",
    "Great Photographer",
    "Local Secrets",
    "Punctual",
    "Clean Helmets",
    "Good Conversation"
  ];

  const handleTagToggle = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="review-page section-padding">
      <div className="container max-width-md">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div 
              key="form"
              className="receipt-card text-left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <span className="receipt-tag font-bold">Feedback Form</span>
              <h2 className="receipt-title mb-2">Review Your Guide</h2>
              <p className="section-subtitle-description mb-6">
                Your feedback helps us maintain the highest safety and hospitality standards in Darjeeling. Rate your experience with <strong>Sonam Tamang</strong>.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Star rating selector */}
                <div className="rating-selector-wrapper flex flex-col items-center gap-2 p-6 mb-2">
                  <span className="rating-label-title">Tap to Rate</span>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className="star-rating-btn"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                      >
                        <Star
                          size={32}
                          className={
                            star <= (hoverRating || rating)
                              ? "fill-accent stroke-accent"
                              : "stroke-border"
                          }
                          style={{
                            fill: star <= (hoverRating || rating) ? 'var(--accent)' : 'transparent',
                            stroke: star <= (hoverRating || rating) ? 'var(--accent)' : '#D1D5DB'
                          }}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="rating-caption font-bold">
                    {rating === 5 ? 'Excellent (5/5)' :
                     rating === 4 ? 'Good (4/5)' :
                     rating === 3 ? 'Average (3/5)' :
                     rating === 2 ? 'Poor (2/5)' : 'Very Poor (1/5)'}
                  </span>
                </div>

                {/* Quick tags */}
                <div className="form-group">
                  <label className="form-label mb-2">What did you love most about Sonam?</label>
                  <div className="flex flex-wrap gap-2">
                    {feedbackTags.map((tag) => {
                      const isSelected = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => handleTagToggle(tag)}
                          className={`feedback-tag-pill ${isSelected ? 'active' : ''}`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Review Text */}
                <div className="form-group">
                  <label htmlFor="comment" className="form-label">Write your review</label>
                  <textarea
                    id="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us details about your ride, the sights you covered, and guide hospitality..."
                    rows="4"
                    className="form-input text-area-input"
                  />
                </div>

                <div className="submit-row flex justify-end mt-2">
                  <Button type="submit" variant="primary">
                    Submit Review
                  </Button>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div 
              key="thank-you"
              className="receipt-card text-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex justify-center mb-6">
                <div className="thank-you-heart flex items-center justify-center">
                  <Heart size={44} className="stroke-accent fill-accent" />
                </div>
              </div>

              <h2 className="receipt-title mb-2" style={{ fontFamily: 'var(--font-serif)' }}>Review Submitted!</h2>
              <p className="section-subtitle-description mb-8" style={{ maxWidth: '440px', margin: '0 auto' }}>
                Thank you so much! Your review has been published. Your guide, Sonam, will be notified of your kind words and rating.
              </p>

              <div className="flex flex-col gap-3">
                <Button 
                  variant="primary" 
                  className="btn-block py-3" 
                  onClick={() => navigate('/packages')}
                  icon={<ArrowRight size={18} />}
                >
                  Book Another Adventure
                </Button>
                <Link to="/" className="btn btn-outline btn-block text-sm">
                  Back to Homepage
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Review;

// CSS for Review page
const reviewPageStyles = document.createElement('style');
reviewPageStyles.textContent = `
  .rating-selector-wrapper {
    background: var(--background);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
  }
  .rating-label-title {
    font-size: 0.75rem;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .star-rating-btn {
    background: none;
    border: none;
    cursor: pointer;
    transition: transform 0.1s ease;
  }
  .star-rating-btn:hover {
    transform: scale(1.1);
  }
  .rating-caption {
    font-size: 0.85rem;
    color: var(--primary);
  }
  
  .feedback-tag-pill {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-full);
    padding: 0.45rem 1rem;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--text-secondary);
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .feedback-tag-pill:hover {
    border-color: var(--primary);
    color: var(--primary);
  }
  .feedback-tag-pill.active {
    background: var(--primary);
    border-color: var(--primary);
    color: var(--surface);
  }
  .thank-you-heart {
    background: var(--accent-light);
    color: var(--accent);
    width: 80px;
    height: 80px;
    border-radius: 50%;
  }
  .thank-you-heart .stroke-accent {
    stroke: var(--accent);
    fill: var(--accent);
  }
`;
document.head.appendChild(reviewPageStyles);
