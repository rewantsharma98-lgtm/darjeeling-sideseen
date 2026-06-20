import React from 'react';
import { motion } from 'framer-motion';

const Loader = ({ message = "Loading experience..." }) => {
  return (
    <div className="loader-overlay flex flex-col items-center justify-center">
      <div className="loader-container flex flex-col items-center gap-4">
        <div className="custom-spinner">
          <div className="spinner-ring"></div>
          <div className="spinner-dot"></div>
        </div>
        <motion.p
          className="loader-text"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          {message}
        </motion.p>
      </div>
    </div>
  );
};

export default Loader;

// Styles for Loader
const loaderStyles = document.createElement('style');
loaderStyles.textContent = `
  .loader-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: var(--background);
    z-index: 999;
  }
  .custom-spinner {
    position: relative;
    width: 60px;
    height: 60px;
  }
  .spinner-ring {
    position: absolute;
    width: 100%;
    height: 100%;
    border: 3px solid rgba(27, 67, 50, 0.08);
    border-top: 3px solid var(--primary);
    border-radius: 50%;
    animation: spin 1s cubic-bezier(0.55, 0, 0.1, 0.9) infinite;
  }
  .spinner-dot {
    position: absolute;
    width: 8px;
    height: 8px;
    background: var(--accent);
    border-radius: 50%;
    top: 6px;
    left: 50%;
    transform: translateX(-50%);
  }
  .loader-text {
    font-family: var(--font-serif);
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--primary);
    letter-spacing: 0.02em;
  }
`;
document.head.appendChild(loaderStyles);
