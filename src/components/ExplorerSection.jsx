import React, { useEffect, useState } from 'react';
import FloatingCard from './FloatingCard';

const ExplorerSection = ({ innerRef }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (innerRef.current) observer.observe(innerRef.current);
    return () => observer.disconnect();
  }, [innerRef]);

  return (
    <section
      ref={innerRef}
      className="section-container"
      style={{
        backgroundColor: '#050b14',
      }}
    >
      {/* Background 3D Typography */}
      <h1
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 'clamp(15vw, 25vw, 30vw)',
          color: 'rgba(255,255,255,0.02)',
          fontWeight: 900,
          whiteSpace: 'nowrap',
          zIndex: 1,
          fontFamily: "'Outfit', sans-serif",
          textShadow: '0 20px 40px rgba(0,0,0,0.8)'
        }}
      >
        NECHE
      </h1>

      {/* Scattered background particles & geometric shapes */}
      <div style={{ position: 'absolute', width: '100%', height: '100%', zIndex: 2 }}>
        <div style={{ position: 'absolute', top: '10%', left: '20%', width: 20, height: 20, background: 'var(--color-accent)', transform: 'rotate(45deg)', animation: 'drift 12s infinite' }} />
        <div style={{ position: 'absolute', top: '70%', left: '80%', width: 40, height: 40, border: '2px solid var(--color-accent)', borderRadius: '50%', animation: 'drift 18s infinite reverse' }} />
        <div style={{ position: 'absolute', top: '30%', right: '15%', width: 15, height: 15, background: 'var(--color-text-secondary)', borderRadius: '50%', animation: 'float 8s infinite' }} />
      </div>

      {/* Main content: Floating Photo and Description */}
      <div
        style={{
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'clamp(1rem, 3vw, 2rem)',
          width: '100%',
          maxWidth: '600px',
          padding: '0 1rem',
          transform: isVisible ? 'translateY(0)' : 'translateY(100px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 1.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
      >
        <div
          style={{
            width: 'min(80vw, 300px)',
            height: 'clamp(250px, 45vh, 400px)',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 30px 60px rgba(0,0,0,0.6), 0 0 40px var(--color-accent-glow)',
            animation: 'float 5s ease-in-out infinite',
            border: '1px solid rgba(255,255,255,0.1)',
            flexShrink: 0,
          }}
        >
          <img
            src="/images/neche-3.jpeg"
            alt="Neche floating"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <FloatingCard delay={1} className="explorer-card">
          <div style={{ textAlign: 'center', padding: 'clamp(0.5rem, 2vw, 1rem)' }}>
            <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', marginBottom: '1rem', color: 'var(--color-accent)' }}>Happy Birthday Neche!</h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: 'clamp(0.85rem, 2.5vw, 1.1rem)', lineHeight: '1.6' }}>
              Happy birthday 🎈🎉🎊 ml ,wishing you all the best,I pray that the lord enlarges your coast and I pray that this new age of yours brings you joy ,laughter and opportunities                              Though we haven't known ourselves for a long time,but the little time I have spent with you ,i have seen that you are an amazing person and I hope your day will be as amazing as you are ,I love you more than words can explain,my confidant and one whom I can count on though you can be annoying sometimes .I Cherish all the moments we have spent together and can't wait to make many more memories with you ,Enjoy your day to the fullest ml,and once again happy birthday ,wishing you the happiest of birthdays I LOVE YOU !!🥰 ❤️                 Love,                                    Maram 💜💜
            </p>
          </div>
        </FloatingCard>
      </div>
    </section>
  );
};

export default ExplorerSection;
