import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Compass, Shield, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      <nav className={`navbar-container ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container flex items-center justify-between navbar-inner">
          <Link to="/" className="navbar-logo flex items-center gap-2">
            <div className="logo-icon">
              <Compass size={22} className="accent-color" />
            </div>
            <div className="logo-text">
              <span className="logo-brand">Darjeeling</span>
              <span className="logo-sub">SideSeen</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="navbar-links flex items-center gap-8">
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
              Home
            </Link>
            <Link to="/packages" className={`nav-link ${location.pathname === '/packages' || location.pathname.startsWith('/package/') ? 'active' : ''}`}>
              Packages
            </Link>
            <button onClick={() => handleNavClick('how-it-works')} className="nav-link btn-link-style">
              How It Works
            </button>
            <button onClick={() => handleNavClick('safety-features')} className="nav-link btn-link-style">
              Safety
            </button>
            
            <Button variant="primary" size="sm" onClick={() => navigate('/packages')} icon={<Calendar size={15} />}>
              Book Experience
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="navbar-mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <div className="mobile-links flex flex-col gap-4">
              <Link to="/" className={`mobile-nav-link ${location.pathname === '/' ? 'active' : ''}`}>
                Home
              </Link>
              <Link to="/packages" className={`mobile-nav-link ${location.pathname === '/packages' || location.pathname.startsWith('/package/') ? 'active' : ''}`}>
                Sightseeing Packages
              </Link>
              <button onClick={() => handleNavClick('how-it-works')} className="mobile-nav-link text-left btn-link-style">
                How It Works
              </button>
              <button onClick={() => handleNavClick('safety-features')} className="mobile-nav-link text-left btn-link-style">
                Safety Features
              </button>
              <div style={{ marginTop: '1rem' }}>
                <Button variant="primary" className="btn-block" onClick={() => navigate('/packages')} icon={<Calendar size={16} />}>
                  Book Experience
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

// Adding custom styling for the Navbar directly here to keep index.css cleaner
const navStyles = document.createElement('style');
navStyles.textContent = `
  .navbar-container {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 80px;
    background: rgba(248, 245, 240, 0.8);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(27, 67, 50, 0.05);
    z-index: 100;
    transition: all 0.3s ease;
  }
  .navbar-scrolled {
    height: 70px;
    background: rgba(255, 255, 255, 0.95);
    box-shadow: var(--shadow-sm);
    border-bottom: 1px solid var(--border);
  }
  .navbar-inner {
    height: 100%;
  }
  .navbar-logo {
    display: flex;
    align-items: center;
  }
  .logo-icon {
    background: var(--primary);
    color: var(--surface);
    width: 38px;
    height: 38px;
    border-radius: var(--radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .logo-icon .accent-color {
    color: var(--accent);
  }
  .logo-text {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
  }
  .logo-brand {
    font-family: var(--font-serif);
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--primary);
  }
  .logo-sub {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent);
  }
  .navbar-links {
    display: flex;
  }
  @media (max-width: 768px) {
    .navbar-links {
      display: none;
    }
  }
  .nav-link {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--text-primary);
    padding: 0.5rem 0.25rem;
    position: relative;
  }
  .nav-link:hover {
    color: var(--primary);
  }
  .nav-link.active {
    color: var(--primary);
  }
  .nav-link.active::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 4px;
    right: 4px;
    height: 2px;
    background-color: var(--accent);
    border-radius: 2px;
  }
  .btn-link-style {
    background: none;
    border: none;
    cursor: pointer;
    font-family: inherit;
    text-align: left;
  }
  .navbar-toggle {
    display: none;
    background: none;
    border: none;
    color: var(--primary);
    cursor: pointer;
  }
  @media (max-width: 768px) {
    .navbar-toggle {
      display: block;
    }
  }
  .navbar-mobile-drawer {
    position: fixed;
    top: 80px;
    left: 0;
    right: 0;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    padding: 1.5rem var(--container-mobile-padding);
    z-index: 99;
    box-shadow: var(--shadow-md);
  }
  .mobile-nav-link {
    font-size: 1.05rem;
    font-weight: 600;
    color: var(--text-primary);
    padding: 0.65rem 0;
    border-bottom: 1px solid rgba(27, 67, 50, 0.04);
  }
  .mobile-nav-link.active {
    color: var(--primary);
    font-weight: 700;
  }
`;
document.head.appendChild(navStyles);
