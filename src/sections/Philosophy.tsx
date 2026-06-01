import { useRef, useEffect, useState } from 'react';

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      style={{
        position: 'relative',
        zIndex: 2,
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(60px, 15vw, 200px) 0',
        background: 'transparent',
      }}
    >
      <div
        ref={textRef}
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '0 clamp(16px, 5vw, 80px)',
          textAlign: 'center',
        }}
      >
        <h2
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(2rem, 8vw, 8vw)',
            lineHeight: 0.95,
            letterSpacing: '-0.05em',
            textTransform: 'uppercase',
            color: '#f5f5f0',
            margin: '0 0 clamp(24px, 4vw, 60px) 0',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(60px)',
            transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          BEYOND
          <br />
          THE SURFACE
        </h2>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(0.95rem, 1.5vw, 1.5rem)',
            lineHeight: 1.7,
            color: 'rgba(245, 245, 240, 0.75)',
            maxWidth: '680px',
            margin: '0 auto',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          }}
        >
          Adhesion is more than stickiness. It is the transfer of energy, the
          melding of disparate materials into a unified structure. We do not just
          seal gaps; we bridge possibilities.
        </p>

        {/* Brand values */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 'clamp(20px, 5vw, 80px)',
            marginTop: 'clamp(40px, 8vw, 100px)',
            flexWrap: 'wrap',
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 1s ease 0.5s',
          }}
        >
          {[
            { label: 'Temperature Range', value: '-55\u00b0C to 150\u00b0C' },
            { label: 'Shelf Life', value: '24 Months' },
            { label: 'Certifications', value: 'RoHS / REACH / ISO' },
          ].map((item) => (
            <div key={item.label} style={{ textAlign: 'center', flex: '1 1 120px' }}>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '0.65rem',
                  color: 'rgba(245, 245, 240, 0.4)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: '8px',
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontSize: 'clamp(0.9rem, 1.3vw, 1.3rem)',
                  fontWeight: 600,
                  color: '#f5f5f0',
                  letterSpacing: '-0.02em',
                }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
