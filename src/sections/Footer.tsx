import { useRef, useEffect, useState } from 'react';

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={sectionRef}
      id="contact"
      style={{
        position: 'relative',
        zIndex: 2,
        backgroundColor: '#f5f5f0',
        color: '#000000',
        padding: 'clamp(60px, 12vw, 160px) 0 clamp(32px, 5vw, 60px)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 clamp(16px, 5vw, 80px)',
        }}
      >
        {/* Big CTA */}
        <div
          style={{
            marginBottom: 'clamp(40px, 10vw, 120px)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(60px)',
            transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(2.5rem, 12vw, 12vw)',
              lineHeight: 0.9,
              letterSpacing: '-0.05em',
              textTransform: 'uppercase',
              color: '#000000',
              margin: 0,
              wordBreak: 'keep-all',
            }}
          >
            GET IN
            <br />
            TOUCH
          </h2>
        </div>

        {/* Contact Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
            gap: 'clamp(24px, 4vw, 64px)',
            marginBottom: 'clamp(40px, 8vw, 100px)',
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 1s ease 0.3s',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.65rem',
                color: 'rgba(0, 0, 0, 0.4)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              Company
            </div>
            <div
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 'clamp(0.95rem, 1.2vw, 1.1rem)',
                fontWeight: 600,
                color: '#000000',
                lineHeight: 1.4,
              }}
            >
              Yantai Sucai New Material Co., Ltd.
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(0.8rem, 1vw, 0.85rem)',
                color: 'rgba(0, 0, 0, 0.55)',
                marginTop: '8px',
                lineHeight: 1.6,
              }}
            >
              Yantai, Shandong Province, China
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.65rem',
                color: 'rgba(0, 0, 0, 0.4)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              Contact
            </div>
            <a
              href="mailto:rocky@socombo.com"
              style={{
                display: 'block',
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(0.85rem, 1vw, 0.95rem)',
                color: '#000000',
                textDecoration: 'none',
                marginBottom: '8px',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = '#0437f2';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = '#000000';
              }}
            >
              rocky@socombo.com
            </a>
            <a
              href="tel:+8615605352229"
              style={{
                display: 'block',
                fontFamily: "'Space Mono', monospace",
                fontSize: 'clamp(0.8rem, 1vw, 0.85rem)',
                color: 'rgba(0, 0, 0, 0.6)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = '#0437f2';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = 'rgba(0, 0, 0, 0.6)';
              }}
            >
              (86) 156 0535 2229
            </a>
          </div>

          <div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.65rem',
                color: 'rgba(0, 0, 0, 0.4)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              Website
            </div>
            <a
              href="https://www.socombo.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(0.85rem, 1vw, 0.95rem)',
                color: '#000000',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = '#0437f2';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = '#000000';
              }}
            >
              www.socombo.com
            </a>
          </div>

          <div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.65rem',
                color: 'rgba(0, 0, 0, 0.4)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              Certifications
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 'clamp(0.75rem, 1vw, 0.8rem)',
                color: 'rgba(0, 0, 0, 0.6)',
                lineHeight: 1.8,
              }}
            >
              ISO 9001
              <br />
              ISO 14001
              <br />
              RoHS / REACH
            </div>
          </div>
        </div>

        {/* Brand */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '32px',
            borderTop: '1px solid rgba(0, 0, 0, 0.1)',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img
              src="/assets/logo.png"
              alt="SOCOMBO"
              style={{ height: 'clamp(22px, 3vw, 28px)', width: 'auto' }}
            />
            <span
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 'clamp(0.85rem, 1.2vw, 1rem)',
                fontWeight: 600,
                color: '#000000',
                letterSpacing: '0.05em',
              }}
            >
              SOCOMBO
            </span>
          </div>
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 'clamp(0.55rem, 0.8vw, 0.65rem)',
              color: 'rgba(0, 0, 0, 0.35)',
              letterSpacing: '0.05em',
              textAlign: 'right',
            }}
          >
            &copy; {new Date().getFullYear()} Yantai Sucai New Material Co.,
            Ltd. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
