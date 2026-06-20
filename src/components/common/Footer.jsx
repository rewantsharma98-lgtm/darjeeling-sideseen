import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container">
        <div className="footer-grid">
          {/* Logo & Intro */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo flex items-center gap-2">
              <div className="logo-icon-small">
                <Compass size={18} className="accent-color" />
              </div>
              <span className="logo-brand-text">Darjeeling SideSeen</span>
            </Link>
            <p className="footer-desc">
              Explore the scenic hills, hidden monasteries, and golden sunrises of Darjeeling with vetted local guides on scooters. Tailor-made for solo travelers.
            </p>
            <div className="footer-contact-info flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm text-secondary-color">
                <MapPin size={16} className="icon-color" />
                <span>Gandhi Road, Near Mall Road, Darjeeling, WB</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-secondary-color">
                <Phone size={16} className="icon-color" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-secondary-color">
                <Mail size={16} className="icon-color" />
                <span>explore@darjeeling-sideseen.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links-col">
            <h4>Experiences</h4>
            <ul className="footer-links flex flex-col gap-2">
              <li><Link to="/packages">All Packages</Link></li>
              <li><Link to="/package/tiger-hill">Tiger Hill Sunrise</Link></li>
              <li><Link to="/package/lamahatta-explorer">Lamahatta Forest</Link></li>
              <li><Link to="/package/rock-garden">Rock Garden Escape</Link></li>
              <li><Link to="/package/japanese-temple">Japanese Temple</Link></li>
            </ul>
          </div>

          {/* Company & Safety */}
          <div className="footer-links-col">
            <h4>Company</h4>
            <ul className="footer-links flex flex-col gap-2">
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#safety-features">Safety Standards</a></li>
              <li><a href="#why-choose-us">Why Choose Us</a></li>
              <li><span className="footer-link-disabled">Become a Guide</span></li>
              <li><span className="footer-link-disabled">Partner Homestays</span></li>
            </ul>
          </div>

          {/* Newsletter / Verification Tag */}
          <div className="footer-trust-col">
            <h4>Solo Safety Promise</h4>
            <p className="footer-desc-small">
              Every driver in our network is locally vetted, background-checked, and trained in defensive mountain riding. We provide sanitised helmets and emergency support.
            </p>
            <div className="trust-badge flex items-center gap-2">
              <div className="badge-shield">✓</div>
              <span className="trust-badge-text">100% Certified Local Guides</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom flex items-center justify-between flex-wrap gap-4">
          <p className="copy-text">
            &copy; {new Date().getFullYear()} Darjeeling SideSeen. All rights reserved.
          </p>
          <p className="heart-text flex items-center gap-1">
            Made with <Heart size={12} className="heart-icon" /> for Darjeeling Tourism
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

// CSS for Footer
const footerStyles = document.createElement('style');
footerStyles.textContent = `
  .footer-container {
    background-color: var(--primary);
    color: var(--surface);
    padding: 5rem 0 2rem;
    border-top: 4px solid var(--accent);
    margin-top: auto;
  }
  .footer-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1.5fr;
    gap: 3rem;
    padding-bottom: 3rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  @media (max-width: 992px) {
    .footer-grid {
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
    }
  }
  @media (max-width: 576px) {
    .footer-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }
  .logo-icon-small {
    background: var(--surface);
    color: var(--primary);
    width: 28px;
    height: 28px;
    border-radius: var(--radius-sm);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .logo-icon-small .accent-color {
    color: var(--accent);
  }
  .logo-brand-text {
    font-family: var(--font-serif);
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--surface);
  }
  .footer-desc {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.7);
    margin-top: 1rem;
    margin-bottom: 1.5rem;
    max-width: 320px;
    line-height: 1.5;
  }
  .footer-desc-small {
    font-size: 0.85rem;
    color: rgba(255, 255, 255, 0.7);
    line-height: 1.5;
    margin-bottom: 1rem;
  }
  .icon-color {
    color: var(--accent);
  }
  .footer-contact-info span {
    color: rgba(255, 255, 255, 0.8);
  }
  .footer-links-col h4, .footer-trust-col h4 {
    font-family: var(--font-sans);
    color: var(--accent);
    font-size: 0.9rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1.25rem;
  }
  .footer-links {
    list-style: none;
  }
  .footer-links a {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.8);
  }
  .footer-links a:hover {
    color: var(--accent);
    padding-left: 4px;
  }
  .footer-link-disabled {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.4);
    cursor: not-allowed;
  }
  .trust-badge {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 0.5rem 0.85rem;
    border-radius: var(--radius-md);
    display: inline-flex;
    margin-top: 0.5rem;
  }
  .badge-shield {
    color: var(--accent);
    font-weight: bold;
  }
  .trust-badge-text {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--surface);
  }
  .footer-bottom {
    padding-top: 1.5rem;
  }
  .copy-text, .heart-text {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.5);
  }
  .heart-icon {
    color: var(--accent);
    fill: var(--accent);
  }
`;
document.head.appendChild(footerStyles);
