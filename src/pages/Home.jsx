import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowRight, Compass, ShieldCheck, UserCheck, CheckCircle, Heart, Star, Sparkles, Map, User } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import PackageCard from '../components/common/PackageCard';
import { packages } from '../data/packages';

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Handle scrolling to sections if passed in navigation state
  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const sectionId = location.state.scrollTo;
      const element = document.getElementById(sectionId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
      // Clear state so it doesn't scroll again on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const featuredPackages = packages.slice(0, 3);

  const steps = [
    {
      num: "01",
      title: "Scan QR or Open Site",
      desc: "Instantly open the platform via QR codes placed at your local hotel, homestay, or cafe."
    },
    {
      num: "02",
      title: "Select Your Package",
      desc: "Choose from our hand-picked routes, designed to bypass tourist crowds and traffic."
    },
    {
      num: "03",
      title: "Book & Pay Advance",
      desc: "Confirm your date, time, and pickup spot. Pay a small booking advance online."
    },
    {
      num: "04",
      title: "Ride & Review",
      desc: "Your certified local scooter guide arrives. Pay the rest in cash at the end, and review."
    }
  ];


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="home-page-container">
      {/* Hero Section */}
      <section className="hero-section flex items-center">
        <div className="container hero-grid">
          <motion.div 
            className="hero-content flex flex-col justify-center text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="hero-badge flex items-center gap-1.5 mb-4">
              <Sparkles size={14} />
              <span>Premium Solo Sightseeing</span>
            </div>
            <h1>Explore Darjeeling with Trusted Local Scooter Guides</h1>
            <p className="hero-subtitle">
              Book personalized sightseeing experiences designed for solo travelers. Bypass traffic, discover secret viewpoints, and ride with background-checked local experts.
            </p>
            <div className="hero-ctas flex items-center gap-4">
              <Button variant="primary" onClick={() => navigate('/packages')} icon={<ArrowRight size={18} />}>
                Explore Packages
              </Button>
              <Button variant="outline" onClick={() => {
                const el = document.getElementById('how-it-works');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}>
                Learn More
              </Button>
            </div>
          </motion.div>
          <motion.div 
            className="hero-image-container"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          >
            <img 
              src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80" 
              alt="Darjeeling Himalayan Railway Toy Train" 
              className="hero-img-main"
            />
            <div className="hero-floating-card flex items-center gap-3">
              <div className="avatar-pile flex">
                <div className="avatar-pile-placeholder flex items-center justify-center">
                  <User size={14} className="text-secondary" />
                </div>
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80" alt="Guide" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <Star size={12} className="fill-accent stroke-accent" />
                  <span className="floating-card-rating">4.9/5</span>
                </div>
                <p className="floating-card-text">From 500+ guest reviews</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="featured-section section-padding bg-cream">
        <div className="container">
          <div className="section-header text-center mb-8">
            <span className="section-subtitle">Curated Trails</span>
            <h2>Featured Experiences</h2>
            <p className="section-intro">Skip the standard tourist buses. These tailored scooter routes take you straight to the heart of Darjeeling's scenery.</p>
          </div>

          <motion.div 
            className="grid grid-cols-3 grid-md-1 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {featuredPackages.map((pkg) => (
              <motion.div key={pkg.id} variants={itemVariants}>
                <PackageCard pkg={pkg} />
              </motion.div>
            ))}
          </motion.div>

          <div className="flex justify-center mt-6">
            <Button variant="secondary" onClick={() => navigate('/packages')}>
              View All Packages
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-section section-padding">
        <div className="container">
          <div className="section-header text-center mb-8">
            <span className="section-subtitle">Simple Booking Funnel</span>
            <h2>How It Works</h2>
            <p className="section-intro">We have streamlined our sightseeing process to be as hassle-free as possible from your mobile phone.</p>
          </div>

          <div className="steps-container grid grid-cols-4 grid-md-2 grid-sm-1 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="step-card text-left flex flex-col gap-3">
                <span className="step-number">{step.num}</span>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us & Safety */}
      <section id="safety-features" className="safety-section section-padding bg-cream">
        <div className="container safety-grid">
          <div className="safety-left text-left">
            <span className="section-subtitle">Your Peace of Mind</span>
            <h2>We Built This for Solo Travelers</h2>
            <p className="safety-intro mb-6">
              Traveling solo is incredibly rewarding, but it demands trust and safety. We designed Darjeeling SideSeen from the ground up to ensure absolute confidence.
            </p>

            <div className="safety-bullets flex flex-col gap-4">
              <div className="safety-item flex gap-3">
                <div className="safety-icon-box">
                  <UserCheck size={20} />
                </div>
                <div>
                  <h4>Verified Local Guides Only</h4>
                  <p>Every guide is a resident of Darjeeling, thoroughly vetted by local authorities, background-checked, and highly rated.</p>
                </div>
              </div>

              <div className="safety-item flex gap-3">
                <div className="safety-icon-box">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4>Hygienic Safety Kit</h4>
                  <p>We provide a certified high-impact safety helmet, sanitized before every ride, along with protective wind/rain gear.</p>
                </div>
              </div>

              <div className="safety-item flex gap-3">
                <div className="safety-icon-box">
                  <Map size={20} />
                </div>
                <div>
                  <h4>No Hidden Charges</h4>
                  <p>Transparent pricing. Pay a small security booking fee upfront and the remainder in cash directly to your guide at the end.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="safety-right">
            <img 
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80" 
              alt="Misty pine road" 
              className="safety-img"
            />
            <div className="safety-stats flex items-center justify-between">
              <div className="stat-box text-center">
                <span className="stat-num">100%</span>
                <span className="stat-label">Local Drivers</span>
              </div>
              <div className="stat-box text-center">
                <span className="stat-num">4.9★</span>
                <span className="stat-label">Average Rating</span>
              </div>
              <div className="stat-box text-center">
                <span className="stat-num">Zero</span>
                <span className="stat-label">Haggling/Stress</span>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default Home;

// Inline CSS styles for Homepage elements
const homeStyles = document.createElement('style');
homeStyles.textContent = `
  .bg-cream {
    background-color: #F3ECE2; /* Slightly darker cream for contrast sections */
  }
  .hero-section {
    min-height: 80vh;
    padding: 3rem 0;
  }
  .hero-grid {
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: 4rem;
    align-items: center;
  }
  @media (max-width: 992px) {
    .hero-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
      text-align: center;
    }
    .hero-content {
      text-align: center !important;
      align-items: center;
    }
  }
  .hero-badge {
    background: var(--accent-light);
    color: var(--accent);
    padding: 0.35rem 1rem;
    border-radius: var(--radius-full);
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    display: inline-flex;
    width: fit-content;
  }
  .hero-subtitle {
    font-size: 1.15rem;
    color: var(--text-secondary);
    margin: 1.5rem 0 2.5rem;
    line-height: 1.6;
  }
  .hero-ctas {
    display: flex;
  }
  .hero-image-container {
    position: relative;
    border-radius: var(--radius-lg);
    overflow: visible;
  }
  .hero-img-main {
    width: 100%;
    height: 480px;
    object-fit: cover;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
  }
  @media (max-width: 992px) {
    .hero-img-main {
      height: 320px;
    }
  }
  .hero-floating-card {
    position: absolute;
    bottom: 24px;
    left: -24px;
    background: var(--surface);
    padding: 0.85rem 1.25rem;
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-premium);
    border: 1px solid var(--border);
  }
  @media (max-width: 992px) {
    .hero-floating-card {
      left: 12px;
      bottom: 12px;
    }
  }
  .avatar-pile img {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 2px solid var(--surface);
    margin-right: -10px;
    object-fit: cover;
  }
  .avatar-pile-placeholder {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--accent-light);
    border: 2px solid var(--surface);
    color: var(--primary);
    margin-right: -10px;
  }
  .floating-card-rating {
    font-weight: 700;
    font-size: 0.85rem;
    color: var(--text-primary);
  }
  .floating-card-text {
    font-size: 0.7rem;
    color: var(--text-secondary);
  }
  
  .section-subtitle {
    color: var(--accent);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-size: 0.85rem;
    display: block;
    margin-bottom: 0.5rem;
  }
  .section-intro {
    color: var(--text-secondary);
    max-width: 580px;
    margin: 0.5rem auto 0;
    font-size: 0.95rem;
  }
  .mt-6 { margin-top: 2rem; }
  
  /* How it works step design */
  .steps-container {
    margin-top: 3rem;
  }
  .step-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 2.25rem 1.75rem;
    position: relative;
    transition: all 0.3s ease;
  }
  .step-card:hover {
    transform: translateY(-2px);
    border-color: rgba(27, 67, 50, 0.1);
    box-shadow: var(--shadow-md);
  }
  .step-number {
    font-family: var(--font-serif);
    font-size: 2.5rem;
    font-weight: 900;
    color: var(--accent);
    opacity: 0.6;
    line-height: 1;
  }
  .step-title {
    font-family: var(--font-sans);
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--primary);
    margin-top: 0.25rem;
  }
  .step-desc {
    font-size: 0.875rem;
    color: var(--text-secondary);
    line-height: 1.45;
  }

  /* Safety Section */
  .safety-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
  }
  @media (max-width: 992px) {
    .safety-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }
  .safety-icon-box {
    background: var(--accent-light);
    color: var(--accent);
    min-width: 42px;
    height: 42px;
    border-radius: var(--radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .safety-item h4 {
    font-family: var(--font-sans);
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--primary);
  }
  .safety-item p {
    font-size: 0.875rem;
    color: var(--text-secondary);
    margin-top: 0.15rem;
    line-height: 1.45;
  }
  .safety-img {
    width: 100%;
    height: 340px;
    object-fit: cover;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
  }
  .safety-stats {
    background: var(--primary);
    color: var(--surface);
    border-radius: var(--radius-md);
    padding: 1.25rem 2rem;
    margin-top: -30px;
    position: relative;
    z-index: 2;
    margin-left: 2rem;
    margin-right: 2rem;
    box-shadow: var(--shadow-lg);
  }
  @media (max-width: 576px) {
    .safety-stats {
      margin-left: 1rem;
      margin-right: 1rem;
      padding: 1rem;
    }
  }
  .stat-num {
    font-family: var(--font-serif);
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--accent);
    display: block;
  }
  .stat-label {
    font-size: 0.75rem;
    color: rgba(255, 255, 255, 0.7);
    font-weight: 600;
  }
`;
document.head.appendChild(homeStyles);
