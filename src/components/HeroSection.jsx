import React from 'react';
import AnimatedButton from './AnimatedButton';
import { ArrowDown } from 'lucide-react';

const HeroSection = ({ onScrollNext }) => {
  return (
    <section 
      className="section-container"
      style={{
        backgroundImage: 'url(/hero_bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Decorative floating elements — hidden on very small screens to avoid clutter */}
      <div className="hero-decorations" style={{ display: 'contents' }}>
        <div style={{ position: 'absolute', top: '20%', left: '10%', animation: 'drift 15s infinite', zIndex: 1 }}>
          <div className="glass-panel" style={{ padding: '16px', animation: 'float 6s ease-in-out infinite' }}>
            <div style={{ width: 'clamp(30px, 8vw, 80px)', height: 'clamp(30px, 8vw, 80px)', borderRadius: '50%', background: 'var(--color-accent-glow)' }} />
          </div>
        </div>
        
        <div style={{ position: 'absolute', bottom: '25%', right: '15%', animation: 'drift 20s infinite reverse', zIndex: 1 }}>
          <div className="glass-panel" style={{ padding: '16px', animation: 'float-reverse 6s ease-in-out infinite', animationDelay: '2s' }}>
            <div style={{ width: 'clamp(50px, 10vw, 120px)', height: 'clamp(20px, 4vw, 40px)', borderRadius: '20px', background: 'var(--color-glass-border)' }} />
          </div>
        </div>
      </div>

      <div style={{ zIndex: 20, textAlign: 'center', width: '100%', maxWidth: '800px', padding: '0 1rem' }}>
        <h1 
          style={{ 
            fontWeight: 800, 
            letterSpacing: '0.1em',
            background: 'linear-gradient(to right, #fff, var(--color-accent))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '1rem',
            animation: 'float 6s ease-in-out infinite',
            lineHeight: '1.2'
          }}
        >
          <span style={{ display: 'block', whiteSpace: 'nowrap', fontSize: 'clamp(2rem, 7vw, 5rem)' }}>Happy Birthday</span>
          <span style={{ display: 'block', whiteSpace: 'nowrap', fontSize: 'clamp(3rem, 11vw, 7rem)' }}>Neche</span>
        </h1>
        <p style={{ 
          fontSize: 'clamp(0.85rem, 2.5vw, 1.1rem)', 
          fontWeight: 400, 
          letterSpacing: '0.03em', 
          lineHeight: '1.6',
          opacity: 0.9, 
          marginBottom: '2rem',
          maxWidth: '700px',
          marginLeft: 'auto',
          marginRight: 'auto',
          background: 'var(--color-glass-bg)',
          backdropFilter: 'blur(10px)',
          padding: 'clamp(12px, 3vw, 20px)',
          borderRadius: '15px',
          border: '1px solid var(--color-glass-border)'
        }}>
          Today is your special day, we're celebrating you today, I the designer of this website is very happy to be celebrating you, I wish you long life and prosperity bro enjoy ya day note everything here was inspired by yours lovely Chimaram.  
        </p>
        
        <div style={{ animation: 'float-reverse 6s ease-in-out infinite', animationDelay: '1s' }}>
          <AnimatedButton onClick={onScrollNext}>
            Scroll Down <ArrowDown size={18} style={{ display: 'inline', marginLeft: '8px', verticalAlign: 'text-bottom' }} />
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
