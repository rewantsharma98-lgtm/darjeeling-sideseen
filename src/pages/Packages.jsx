import React, { useState } from 'react';
import { Compass, Filter, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import PackageCard from '../components/common/PackageCard';
import { packages } from '../data/packages';

const Packages = () => {
  const [filter, setFilter] = useState('all');

  const filterCategories = [
    { id: 'all', label: 'All Trails' },
    { id: 'adventure', label: 'Adventure' },
    { id: 'scenic', label: 'Scenic / Nature' },
    { id: 'sunrise', label: 'Sunrise Special' }
  ];

  const getFilteredPackages = () => {
    if (filter === 'all') return packages;
    if (filter === 'adventure') {
      return packages.filter(p => p.id === 'rock-garden');
    }
    if (filter === 'scenic') {
      return packages.filter(p => p.id === 'lamahatta-explorer' || p.id === 'japanese-temple');
    }
    if (filter === 'sunrise') {
      return packages.filter(p => p.id === 'tiger-hill');
    }
    return packages;
  };

  const filtered = getFilteredPackages();

  return (
    <div className="packages-page-container section-padding">
      <div className="container">
        {/* Header */}
        <div className="packages-header text-center mb-8">
          <span className="section-subtitle flex items-center justify-center gap-1">
            <Compass size={14} />
            Choose Your Adventure
          </span>
          <h1>Sightseeing Packages</h1>
          <p className="section-intro">
            Hand-picked routes designed specifically for solo travelers on scooters. Skip the traffic, stop where you want, and ride with local experts.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center items-center gap-2 mb-8 flex-wrap">
          <div className="filter-icon-box mr-2">
            <Filter size={16} />
            <span className="filter-label">Filter:</span>
          </div>
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`filter-tab-btn ${filter === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Packages Grid */}
        <motion.div 
          className="grid grid-cols-2 grid-md-1 gap-8"
          layout
        >
          {filtered.map((pkg) => (
            <motion.div 
              key={pkg.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <PackageCard pkg={pkg} />
            </motion.div>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p>No packages found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Packages;

// Styling for Packages Page
const packagesStyles = document.createElement('style');
packagesStyles.textContent = `
  .filter-icon-box {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    color: var(--primary);
    font-weight: 700;
    font-size: 0.85rem;
  }
  .filter-label {
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .filter-tab-btn {
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--text-secondary);
    padding: 0.5rem 1.25rem;
    border-radius: var(--radius-full);
    cursor: pointer;
    font-weight: 600;
    font-size: 0.85rem;
    transition: all 0.2s ease;
  }
  .filter-tab-btn:hover {
    border-color: var(--primary);
    color: var(--primary);
  }
  .filter-tab-btn.active {
    background: var(--primary);
    border-color: var(--primary);
    color: var(--surface);
  }
  .mr-2 {
    margin-right: 0.5rem;
  }
`;
document.head.appendChild(packagesStyles);
