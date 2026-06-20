import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { QrCode, ShieldCheck, ChevronRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import { packages } from '../data/packages';

const Payment = ({ bookingDetails, setBookingDetails }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const pkg = packages.find(p => p.id === id);

  useEffect(() => {
    if (!bookingDetails || !bookingDetails.name) {
      // Redirect back if booking form wasn't filled
      navigate(pkg ? `/book/${pkg.id}` : '/packages');
    }
  }, [bookingDetails, pkg, navigate]);

  if (!pkg) return null;

  const [paymentMethod, setPaymentMethod] = useState('qr'); // 'qr' or 'cash'
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirmBooking = () => {
    setIsProcessing(true);
    // Simulate payment authorization
    setTimeout(() => {
      setIsProcessing(false);
      // If customer chose Cash On Arrival, mark advance as 0 and remaining as full price
      if (paymentMethod === 'cash' && bookingDetails?.packageId) {
        setBookingDetails((prev) => ({
          ...prev,
          advanceAmount: 0,
          remainingAmount: pkg.price
        }));
      }
      navigate(`/confirmation/${bookingDetails.bookingId}`);
    }, 1500);
  };

  return (
    <div className="payment-page section-padding">
      <div className="container">
        {/* Back Link */}
        <Link to={`/book/${pkg.id}`} className="back-link flex items-center gap-2 mb-6 text-left">
          <ArrowLeft size={16} />
          <span>Back to Ride Details</span>
        </Link>

        <div className="payment-layout-grid">
          {/* Left Column: Payment Options */}
          <div className="payment-options-col text-left">
            <div className="payment-card-wrapper">
              <h2 className="section-title-serif mb-2">Secure Sightseeing Booking</h2>
              <p className="section-subtitle-description mb-6">
                Pay the small security advance online to secure your scooter guide. The remaining amount is paid directly in cash or UPI to the guide after your ride.
              </p>

              {/* Payment Methods Selection */}
              <div className="methods-selectors flex flex-col gap-3 mb-6">
                <button 
                  onClick={() => setPaymentMethod('qr')}
                  className={`method-btn flex items-center justify-between ${paymentMethod === 'qr' ? 'active' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="method-icon-box">
                      <QrCode size={18} />
                    </div>
                    <div>
                      <span className="method-title">UPI QR Code (Advance Payment)</span>
                      <span className="method-sub">Scan and pay ₹{pkg.advanceAmount} using GPay, PhonePe, or Paytm</span>
                    </div>
                  </div>
                  <ChevronRight size={18} className="chevron-icon" />
                </button>

                <button 
                  onClick={() => setPaymentMethod('cash')}
                  className={`method-btn flex items-center justify-between ${paymentMethod === 'cash' ? 'active' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="method-icon-box">
                      <ShieldCheck size={18} />
                    </div>
                    <div>
                      <span className="method-title">Cash On Arrival</span>
                      <span className="method-sub">Pay remaining amount directly to your guide after the ride</span>
                    </div>
                  </div>
                  <ChevronRight size={18} className="chevron-icon" />
                </button>
              </div>

              {/* Dynamic Payment Content */}
              {paymentMethod === 'qr' ? (
                <div className="qr-container flex flex-col items-center text-center p-6 mb-4">
                  <div className="qr-box-wrapper mb-4">
                    {/* Simulated elegant Vector SVG QR Code */}
                    <svg width="160" height="160" viewBox="0 0 100 100" className="qr-svg-code">
                      <rect width="100" height="100" fill="white" />
                      {/* Outer frames */}
                      <rect x="5" y="5" width="25" height="25" fill="#1B4332" />
                      <rect x="9" y="9" width="17" height="17" fill="white" />
                      <rect x="12" y="12" width="11" height="11" fill="#1B4332" />
                      
                      <rect x="70" y="5" width="25" height="25" fill="#1B4332" />
                      <rect x="74" y="9" width="17" height="17" fill="white" />
                      <rect x="77" y="12" width="11" height="11" fill="#1B4332" />
                      
                      <rect x="5" y="70" width="25" height="25" fill="#1B4332" />
                      <rect x="9" y="74" width="17" height="17" fill="white" />
                      <rect x="12" y="77" width="11" height="11" fill="#1B4332" />
                      
                      {/* Fake QR noise */}
                      <rect x="35" y="5" width="5" height="15" fill="#D4A373" />
                      <rect x="45" y="10" width="15" height="5" fill="#1B4332" />
                      <rect x="5" y="35" width="15" height="5" fill="#1B4332" />
                      <rect x="20" y="45" width="10" height="10" fill="#D4A373" />
                      <rect x="35" y="25" width="25" height="5" fill="#1B4332" />
                      
                      <rect x="35" y="35" width="5" height="5" fill="#1B4332" />
                      <rect x="45" y="45" width="10" height="5" fill="#1B4332" />
                      <rect x="55" y="35" width="5" height="15" fill="#D4A373" />
                      
                      <rect x="35" y="60" width="15" height="5" fill="#1B4332" />
                      <rect x="60" y="60" width="5" height="25" fill="#D4A373" />
                      <rect x="5" y="50" width="5" height="15" fill="#1B4332" />
                      
                      <rect x="35" y="75" width="20" height="5" fill="#1B4332" />
                      <rect x="45" y="85" width="15" height="10" fill="#1B4332" />
                      <rect x="70" y="35" width="20" height="5" fill="#1B4332" />
                      <rect x="80" y="45" width="5" height="25" fill="#D4A373" />
                      
                      <rect x="70" y="75" width="5" height="10" fill="#1B4332" />
                      <rect x="80" y="85" width="15" height="5" fill="#1B4332" />
                    </svg>
                  </div>
                  <h4 className="qr-value mb-1">UPI ID: sideseen@upi</h4>
                  <p className="qr-instruction">Scan with GPay, PhonePe, or BHIM. Pay exactly <strong>₹{pkg.advanceAmount}</strong></p>
                </div>
              ) : (
                <div className="cash-method-note p-4 mb-4">
                  <p className="method-note">Choosing <strong>Cash On Arrival</strong> means you will not pay the advance online. Your guide will collect the full amount at the end of the ride.</p>
                </div>
              )}

              <div className="flex justify-end mt-4">
                <Button 
                  variant="primary" 
                  onClick={handleConfirmBooking}
                  loading={isProcessing}
                >
                  Confirm Booking & Pay
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing Breakdown Card */}
          <div className="payment-sidebar">
            <div className="checkout-summary-card text-left">
              <h3 className="sidebar-title mb-4">Price Breakdown</h3>
              
              <div className="price-item flex justify-between py-2 border-bottom-dotted">
                <span className="text-secondary-color">Total Tour Amount</span>
                <span className="font-bold">₹{pkg.price}</span>
              </div>
              
              <div className="price-item flex justify-between py-2 border-bottom-dotted bg-accent-light p-2 rounded">
                <span className="text-accent font-bold">Advance Payment (Online)</span>
                <span className="text-accent font-bold">₹{pkg.advanceAmount}</span>
              </div>

              <div className="price-item flex justify-between py-2 mt-2">
                <span className="text-secondary-color">Remaining Due (Pay Guide)</span>
                <span className="font-bold text-primary">₹{pkg.remainingAmount}</span>
              </div>

              <div className="security-notice flex gap-2 mt-6 pt-4 border-top">
                <ShieldCheck size={16} className="stroke-success flex-shrink-0" />
                <p className="notice-text">
                  Your payments are completely protected. If a guide is not assigned or fails to show, a 100% refund is processed instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;

// Custom styling for Payment Page
const payStyles = document.createElement('style');
payStyles.textContent = `
  .payment-layout-grid {
    display: grid;
    grid-template-columns: 1.8fr 1.2fr;
    gap: 3.5rem;
    align-items: start;
  }
  @media (max-width: 992px) {
    .payment-layout-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }
  .payment-card-wrapper {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 2.5rem;
    box-shadow: var(--shadow-sm);
  }
  @media (max-width: 576px) {
    .payment-card-wrapper {
      padding: 1.5rem;
    }
  }
  .methods-selectors {
    margin-top: 1.5rem;
  }
  .method-btn {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 1rem 1.25rem;
    cursor: pointer;
    text-align: left;
    transition: all 0.2s ease;
    width: 100%;
  }
  .method-btn:hover {
    border-color: rgba(27, 67, 50, 0.15);
    background: rgba(27, 67, 50, 0.01);
  }
  .method-btn.active {
    border-color: var(--primary);
    background: rgba(27, 67, 50, 0.02);
  }
  .method-btn.active .method-icon-box {
    background: var(--primary);
    color: var(--surface);
  }
  .method-icon-box {
    background: var(--background);
    color: var(--primary);
    width: 36px;
    height: 36px;
    border-radius: var(--radius-sm);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all 0.2s ease;
  }
  .method-title {
    display: block;
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--primary);
  }
  .method-sub {
    font-size: 0.75rem;
    color: var(--text-secondary);
  }
  .chevron-icon {
    color: var(--text-secondary);
  }
  
  /* QR Simulation box */
  .qr-container {
    background: var(--background);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
  }
  .qr-box-wrapper {
    background: var(--surface);
    padding: 0.75rem;
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-sm);
    border: 1px solid var(--border);
    display: inline-flex;
  }
  .qr-svg-code {
    display: block;
  }
  .qr-value {
    font-family: var(--font-sans);
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--primary);
  }
  .qr-instruction {
    font-size: 0.8rem;
    color: var(--text-secondary);
  }
  .card-mock-form {
    background: var(--background);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
  }
  
  /* Sidebar styles */
  .security-notice {
    align-items: start;
  }
  .stroke-success {
    stroke: var(--success);
  }
  .notice-text {
    font-size: 0.75rem;
    color: var(--text-secondary);
    line-height: 1.45;
  }
`;
document.head.appendChild(payStyles);
