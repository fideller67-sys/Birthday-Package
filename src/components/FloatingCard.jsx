import React from 'react';

const FloatingCard = ({ children, className = '', delay = 0, reverse = false }) => {
  const animationName = reverse ? 'float-reverse' : 'float';
  
  return (
    <div 
      className={`glass-panel ${className}`}
      style={{
        animation: `${animationName} 6s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        padding: '24px',
        position: 'relative',
        zIndex: 10
      }}
    >
      {children}
    </div>
  );
};

export default FloatingCard;
