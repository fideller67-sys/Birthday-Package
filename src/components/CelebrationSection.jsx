import React, { useState, useEffect } from 'react';
import FloatingCard from './FloatingCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const carouselData = [
  {
    image: '/images/carousel-1.jpg?v=2',
    text: 'A toast to your amazing journey and the incredible person you are. Happy Birthday!',
  },
  {
    image: '/images/carousel-2.jpg?v=2',
    text: 'May this new chapter bring you endless joy, laughter, and unforgettable moments.',
  },
  {
    image: '/images/carousel-3.jpg?v=2',
    text: 'Here is to celebrating you today and always. Cheers to the best memories ahead!',
  }
];

const CelebrationSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselData.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselData.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? carouselData.length - 1 : prev - 1));
  };

  return (
    <section 
      className="section-container"
      style={{
        backgroundImage: 'url(/celebration_bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        position: 'relative'
      }}
    >
      <div style={{ width: '100%', maxWidth: '900px', zIndex: 10, position: 'relative' }}>
        <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '2rem', color: '#fff', textShadow: '0 5px 15px rgba(0,0,0,0.5)' }}>
          Memories & Celebrations
        </h2>

        <FloatingCard delay={0} style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            
            {/* Carousel Image Container */}
            <div style={{ position: 'relative', width: '100%', height: 'clamp(300px, 50vh, 500px)', borderRadius: '24px 24px 0 0', overflow: 'hidden' }}>
              {carouselData.map((item, index) => (
                <div
                  key={index}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    opacity: index === currentIndex ? 1 : 0,
                    transition: 'opacity 0.8s ease-in-out',
                    zIndex: index === currentIndex ? 1 : 0
                  }}
                >
                  <img 
                    src={item.image} 
                    alt={`Celebration ${index + 1}`} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  
                  {/* Subtle gradient overlay at bottom for text readability if we put text over image, but we'll put it below */}
                </div>
              ))}

              {/* Navigation Arrows */}
              <button 
                onClick={prevSlide}
                style={{
                  position: 'absolute', top: '50%', left: '20px', transform: 'translateY(-50%)',
                  background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%', width: '45px', height: '45px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer', zIndex: 10, backdropFilter: 'blur(5px)'
                }}
              >
                <ChevronLeft size={24} />
              </button>
              
              <button 
                onClick={nextSlide}
                style={{
                  position: 'absolute', top: '50%', right: '20px', transform: 'translateY(-50%)',
                  background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%', width: '45px', height: '45px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer', zIndex: 10, backdropFilter: 'blur(5px)'
                }}
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Carousel Text Area */}
            <div style={{ padding: '2rem', textAlign: 'center', width: '100%', background: 'rgba(10, 17, 40, 0.8)' }}>
              <p style={{ fontSize: '1.2rem', lineHeight: '1.6', color: 'var(--color-text-primary)' }}>
                {carouselData[currentIndex].text}
              </p>
              
              {/* Dots Indicators */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '1.5rem' }}>
                {carouselData.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    style={{
                      width: '12px', height: '12px', borderRadius: '50%', border: 'none',
                      background: index === currentIndex ? 'var(--color-accent)' : 'rgba(255,255,255,0.3)',
                      cursor: 'pointer', transition: 'background 0.3s ease'
                    }}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>

          </div>
        </FloatingCard>
      </div>
    </section>
  );
};

export default CelebrationSection;
