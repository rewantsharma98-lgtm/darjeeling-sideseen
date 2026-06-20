import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, FastForward, CheckCircle } from 'lucide-react';

// Import Common Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

// Import Pages
import Home from './pages/Home';
import Packages from './pages/Packages';
import PackageDetails from './pages/PackageDetails';
import BookRide from './pages/BookRide';
import Payment from './pages/Payment';
import BookingConfirmation from './pages/BookingConfirmation';
import GuideAssigned from './pages/GuideAssigned';
import JourneyStarted from './pages/JourneyStarted';
import RideCompleted from './pages/RideCompleted';
import Review from './pages/Review';

// Animated Route Wrapper to handle page transitions
const PageWrapper = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="main-content"
    >
      {children}
    </motion.div>
  );
};

// Demo Simulator Helper Component (floating panel)
const DemoSimulator = ({ bookingDetails }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const getSimStep = () => {
    if (location.pathname.includes('/confirmation/')) return 1;
    if (location.pathname.includes('/guide-assigned/')) return 2;
    if (location.pathname.includes('/journey-started/')) return 3;
    if (location.pathname.includes('/ride-completed/')) return 4;
    return 0;
  };

  const currentStep = getSimStep();

  // Handle auto-advancing simulation
  useEffect(() => {
    setProgress(0);
    if (currentStep === 0 || !isPlaying) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          handleNextStep();
          return 100;
        }
        return prev + 1;
      });
    }, 120); // ~12 seconds per step

    return () => clearInterval(interval);
  }, [currentStep, isPlaying, location.pathname]);

  if (currentStep === 0) return null;

  const handleNextStep = () => {
    if (!bookingDetails?.bookingId) return;
    
    if (currentStep === 1) {
      navigate(`/guide-assigned/${bookingDetails.bookingId}`);
    } else if (currentStep === 2) {
      navigate(`/journey-started/${bookingDetails.bookingId}`);
    } else if (currentStep === 3) {
      navigate(`/ride-completed/${bookingDetails.bookingId}`);
    } else if (currentStep === 4) {
      navigate(`/review/${bookingDetails.bookingId}`);
    }
  };

  const getStepText = () => {
    switch (currentStep) {
      case 1: return { status: 'Match Pending', action: 'Assign Guide Now' };
      case 2: return { status: 'Guide Arriving', action: 'Start Journey' };
      case 3: return { status: 'On Trip', action: 'Complete Ride' };
      case 4: return { status: 'Ride Finished', action: 'Go to Feedback' };
      default: return { status: '', action: '' };
    }
  };

  const { status, action } = getStepText();

  return (
    <div className="demo-simulator-panel">
      <h4>
        <Play size={14} className="pulse-soft" />
        Demo Simulator
      </h4>
      <p>
        Simulating live booking phases. [Step {currentStep}/4: {status}]
      </p>
      
      {/* Progress Bar */}
      {isPlaying && (
        <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginBottom: '12px', overflow: 'hidden' }}>
          <div style={{ width: `${progress}%`, height: '100%', background: 'var(--accent)', transition: 'width 0.1s linear' }}></div>
        </div>
      )}

      <div className="demo-simulator-actions">
        <button className="demo-simulator-btn" onClick={handleNextStep}>
          <FastForward size={12} />
          {action}
        </button>
        <button 
          className="demo-simulator-btn demo-simulator-btn-secondary" 
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? 'Pause' : 'Auto Play'}
        </button>
      </div>
    </div>
  );
};

// Main App Router Inner
const AppContent = () => {
  const location = useLocation();
  const [bookingDetails, setBookingDetails] = useState({
    name: '',
    phone: '',
    pickupLocation: '',
    date: '',
    time: '',
    notes: '',
    packageId: '',
    packageName: '',
    price: 0,
    advanceAmount: 0,
    remainingAmount: 0,
    bookingId: ''
  });

  return (
    <>
      <Navbar />
      
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/packages" element={<PageWrapper><Packages /></PageWrapper>} />
          <Route path="/package/:id" element={<PageWrapper><PackageDetails /></PageWrapper>} />
          
          <Route 
            path="/book/:id" 
            element={
              <PageWrapper>
                <BookRide bookingDetails={bookingDetails} setBookingDetails={setBookingDetails} />
              </PageWrapper>
            } 
          />
          
          <Route 
            path="/payment/:id" 
            element={
              <PageWrapper>
                <Payment bookingDetails={bookingDetails} setBookingDetails={setBookingDetails} />
              </PageWrapper>
            } 
          />

          <Route 
            path="/confirmation/:bookingId" 
            element={
              <PageWrapper>
                <BookingConfirmation bookingDetails={bookingDetails} />
              </PageWrapper>
            } 
          />

          <Route 
            path="/guide-assigned/:bookingId" 
            element={
              <PageWrapper>
                <GuideAssigned bookingDetails={bookingDetails} />
              </PageWrapper>
            } 
          />

          <Route 
            path="/journey-started/:bookingId" 
            element={
              <PageWrapper>
                <JourneyStarted bookingDetails={bookingDetails} />
              </PageWrapper>
            } 
          />

          <Route 
            path="/ride-completed/:bookingId" 
            element={
              <PageWrapper>
                <RideCompleted bookingDetails={bookingDetails} />
              </PageWrapper>
            } 
          />

          <Route 
            path="/review/:bookingId" 
            element={
              <PageWrapper>
                <Review bookingDetails={bookingDetails} />
              </PageWrapper>
            } 
          />
        </Routes>
      </AnimatePresence>

      <Footer />
      
      {/* Floating Demo Simulator Panel */}
      <DemoSimulator bookingDetails={bookingDetails} />
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
