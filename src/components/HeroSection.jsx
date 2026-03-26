import React from 'react';
import FloatingCard from './FloatingCard';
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
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Decorative floating elements */}
      <div style={{ position: 'absolute', top: '20%', left: '10%', animation: 'drift 15s infinite' }}>
        <FloatingCard delay={0}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--color-accent-glow)' }} />
        </FloatingCard>
      </div>
      
      <div style={{ position: 'absolute', bottom: '25%', right: '15%', animation: 'drift 20s infinite reverse' }}>
        <FloatingCard delay={2} reverse>
          <div style={{ width: 120, height: 40, borderRadius: '20px', background: 'var(--color-glass-border)' }} />
        </FloatingCard>
      </div>

      <div style={{ position: 'absolute', top: '15%', right: '25%', animation: 'drift 18s infinite' }}>
        <FloatingCard delay={1}>
          <div style={{ width: 60, height: 60, borderRadius: '15px', background: 'var(--color-glass-bg)', border: '1px solid var(--color-accent-glow)' }} />
        </FloatingCard>
      </div>

      <div style={{ zIndex: 20, textAlign: 'center', maxWidth: '800px', padding: '0 2rem' }}>
        <h1 
          style={{ 
            fontWeight: 800, 
            letterSpacing: '0.1em',
            background: 'linear-gradient(to right, #fff, var(--color-accent))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 10px 30px rgba(0,0,0,0.5)',
            marginBottom: '1rem',
            animation: 'float 6s ease-in-out infinite',
            lineHeight: '1.2'
          }}
        >
          <span style={{ display: 'block', whiteSpace: 'nowrap', fontSize: 'clamp(3rem, 7vw, 5rem)' }}>Happy Birthday</span>
          <span style={{ display: 'block', whiteSpace: 'nowrap', fontSize: 'clamp(4.5rem, 11vw, 7rem)' }}>Neche</span>
        </h1>
        <p style={{ 
          fontSize: '1.1rem', 
          fontWeight: 400, 
          letterSpacing: '0.05em', 
          lineHeight: '1.6',
          opacity: 0.9, 
          marginBottom: '3rem',
          maxWidth: '700px',
          marginLeft: 'auto',
          marginRight: 'auto',
          background: 'var(--color-glass-bg)',
          backdropFilter: 'blur(10px)',
          padding: '20px',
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
