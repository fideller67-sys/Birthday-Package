import React from 'react';
import FloatingCard from './FloatingCard';

const EndingSection = () => {
  return (
    <section 
      className="section-container"
      style={{
        backgroundColor: '#050b14',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background drifting stars */}
      <div style={{ position: 'absolute', width: '100%', height: '100%', zIndex: 1, opacity: 0.5 }}>
        <div style={{ position: 'absolute', top: '15%', left: '10%', width: 2, height: 2, background: '#fff', borderRadius: '50%', boxShadow: '0 0 10px #fff', animation: 'drift 20s infinite' }} />
        <div style={{ position: 'absolute', top: '65%', left: '85%', width: 3, height: 3, background: 'var(--color-accent)', borderRadius: '50%', boxShadow: '0 0 15px var(--color-accent)', animation: 'drift 25s infinite reverse' }} />
        <div style={{ position: 'absolute', top: '80%', left: '25%', width: 2, height: 2, background: '#fff', borderRadius: '50%', boxShadow: '0 0 8px #fff', animation: 'float 15s infinite' }} />
      </div>

      <div style={{ zIndex: 10, width: '100%', maxWidth: '800px' }}>
        <FloatingCard delay={0} style={{ padding: 'clamp(2rem, 5vw, 4rem)', textAlign: 'center', background: 'rgba(255, 255, 255, 0.05)' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--color-accent)', marginBottom: '1.5rem', fontWeight: 700 }}>
            Happy Birthday Once Again Bro!
          </h2>
          <p style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)', color: 'var(--color-text-primary)', lineHeight: '1.8', marginBottom: '2rem' }}>
            We hoped you enjoyed this small but big gift, we're really happy for you. Enjoy the rest of ya day. More money in your aza bro!
          </p>
          <div style={{ width: '50px', height: '2px', background: 'var(--color-accent)', margin: '0 auto 2rem auto', opacity: 0.5 }} />
          <p style={{ fontSize: '0.95rem', color: 'var(--color-text-secondary)', fontStyle: 'italic', lineHeight: '1.6' }}>
            Once again the designs were inspired by Chimaram and we did our best too.
            <br /><br />
            <span style={{ fontWeight: 600, fontSize: '1.1rem', color: 'var(--color-text-primary)' }}>Au revoir!</span>
          </p>
        </FloatingCard>
      </div>
    </section>
  );
};

export default EndingSection;
