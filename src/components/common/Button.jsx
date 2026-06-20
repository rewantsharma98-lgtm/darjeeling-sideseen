import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  onClick,
  variant = 'primary', // 'primary', 'secondary', 'accent', 'outline'
  size = 'md', // 'sm', 'md', 'lg'
  type = 'button',
  disabled = false,
  loading = false,
  className = '',
  icon = null,
  ...props
}) => {
  const getButtonClass = () => {
    let baseClass = 'btn';
    if (variant === 'primary') baseClass += ' btn-primary';
    if (variant === 'secondary') baseClass += ' btn-secondary';
    if (variant === 'accent') baseClass += ' btn-accent';
    if (variant === 'outline') baseClass += ' btn-outline';
    
    if (size === 'sm') baseClass += ' btn-sm';
    if (size === 'lg') baseClass += ' btn-lg';
    
    return `${baseClass} ${className}`;
  };

  return (
    <motion.button
      type={type}
      className={getButtonClass()}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={disabled || loading ? {} : { scale: 1.02, y: -1 }}
      whileTap={disabled || loading ? {} : { scale: 0.98, y: 0 }}
      {...props}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="animate-spin" width="18" height="18" fill="none" viewBox="0 0 24 24" style={{ animation: 'spin 1s linear infinite' }}>
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </span>
      ) : (
        <>
          {icon && <span className="btn-icon-wrapper">{icon}</span>}
          {children}
        </>
      )}
    </motion.button>
  );
};

export default Button;

// CSS spin animation helper in Javascript styled block if not defined
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .animate-spin {
    animation: spin 1s linear infinite;
  }
  .btn-sm {
    padding: 0.5rem 1.25rem;
    font-size: 0.85rem;
  }
  .btn-lg {
    padding: 1rem 2.25rem;
    font-size: 1.05rem;
  }
  .btn-icon-wrapper {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`;
document.head.appendChild(style);
