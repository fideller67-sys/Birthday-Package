import React from 'react';

const AnimatedButton = ({ onClick, children, className = '', repulsive = false }) => {
  // If repulsive is true, we could add mouse proximity tracking,
  // but for simplicity and performance we'll stick to a beautiful hover pulse
  // and scale effect using CSS variables and standard React event handlers.
  
  return (
    <button
      onClick={onClick}
      className={`animated-btn ${className}`}
      style={{
        background: 'linear-gradient(135deg, rgba(212,175,55,0.8), rgba(212,175,55,0.4))',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.3)',
        padding: '12px 32px',
        borderRadius: '30px',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        animation: repulsive ? 'pulse-glow 2s infinite' : 'none',
        backdropFilter: 'blur(10px)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = repulsive ? 'scale(0.95)' : 'scale(1.05)';
        e.currentTarget.style.boxShadow = '0 0 20px var(--color-accent-glow)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {children}
    </button>
  );
};

export default AnimatedButton;
