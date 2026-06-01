import { useRef, useEffect, useState } from 'react';
import CarouselScene from '../components/CarouselScene';

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(true);

  useEffect(() => {
    function handleScroll() {
      if (!sectionRef.current) return;
      const scrolledPast = window.scrollY > window.innerHeight * 1.5;
      setIsSticky(!scrolledPast);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{ height: '250vh', position: 'relative' }}
    >
      <div
        style={{
          position: isSticky ? 'sticky' : 'relative',
          top: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Hero Title */}
        <div
          style={{
            position: 'absolute',
            top: 'clamp(12%, 8%, 8%)',
            left: 0,
            width: '100%',
            zIndex: 10,
            padding: '0 clamp(16px, 4vw, 4vw)',
          }}
        >
          <h1
            className="hero-title"
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(2.2rem, 15vw, 15vw)',
              lineHeight: 0.9,
              letterSpacing: '-0.05em',
              textTransform: 'uppercase',
              color: '#f5f5f0',
              textAlign: 'left',
              margin: 0,
            }}
          >
            ENGINEERED
          </h1>
          <h1
            className="hero-title"
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(2.2rem, 15vw, 15vw)',
              lineHeight: 0.9,
              letterSpacing: '-0.05em',
              textTransform: 'uppercase',
              color: '#f5f5f0',
              textAlign: 'right',
              margin: 0,
              marginTop: '-0.1em',
            }}
          >
            TO BOND
          </h1>
        </div>

        {/* 3D Carousel */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -45%)',
            width: 'clamp(95%, 80%, 80%)',
            maxWidth: '900px',
            zIndex: 5,
          }}
        >
          <CarouselScene />
        </div>

        {/* Slogan */}
        <div
          style={{
            position: 'absolute',
            bottom: 'clamp(22%, 18%, 18%)',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10,
            textAlign: 'center',
            width: '90%',
          }}
        >
          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 'clamp(0.6rem, 1.2vw, 1rem)',
              color: 'rgba(245, 245, 240, 0.6)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            Engineering Trust, Bonding the Future
          </p>
        </div>

        {/* CTA Button */}
        <div
          style={{
            position: 'absolute',
            bottom: 'clamp(10%, 6%, 6%)',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10,
          }}
        >
          <a
            href="#formulations"
            style={{
              display: 'inline-block',
              padding: 'clamp(10px, 2vw, 14px) clamp(24px, 4vw, 40px)',
              backgroundColor: '#0437f2',
              color: '#f5f5f0',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: 'clamp(0.75rem, 1vw, 0.9rem)',
              textDecoration: 'none',
              borderRadius: '9999px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
              border: 'none',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.backgroundColor = '#1a5aff';
              (e.target as HTMLElement).style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.backgroundColor = '#0437f2';
              (e.target as HTMLElement).style.transform = 'scale(1)';
            }}
          >
            Explore Solutions
          </a>
        </div>
      </div>
    </section>
  );
}
