import { useRef, useEffect, useState } from 'react';

const capabilities = [
  {
    title: 'R\u0026D Labs',
    desc: 'Dedicated research laboratories developing proprietary catalyst systems with national invention patents in anaerobic and cyanoacrylate adhesive technologies.',
    stat: '10+',
    statLabel: 'Countries Served',
  },
  {
    title: 'Quality Control',
    desc: 'Every batch undergoes rigorous thermal cycling, shear strength, and aging tests. Our adhesives maintain bond integrity from -55\u00b0C to 150\u00b0C.',
    stat: 'ISO',
    statLabel: '9001 \u0026 14001',
  },
  {
    title: 'Global Logistics',
    desc: 'Dedicated direct shipping routes to Asia, Europe, and North America ensure rapid delivery to major industrial hubs worldwide.',
    stat: '50K',
    statLabel: 'sqm Facility',
  },
];

function CapabilityCard({
  title,
  desc,
  stat,
  statLabel,
  delay,
}: {
  title: string;
  desc: string;
  stat: string;
  statLabel: string;
  delay: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.2 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setTimeout(() => setIsHovered(false), 300)}
      style={{
        backgroundColor: 'rgba(245, 245, 240, 0.03)',
        border: '1px solid rgba(245, 245, 240, 0.08)',
        borderRadius: '8px',
        padding: 'clamp(20px, 3vw, 48px)',
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        cursor: 'default',
        borderColor: isHovered ? '#0437f2' : 'rgba(245, 245, 240, 0.08)',
      }}
    >
      <div
        style={{
          fontFamily: "'Oswald', sans-serif",
          fontSize: 'clamp(2rem, 5vw, 4rem)',
          fontWeight: 700,
          color: isHovered ? '#0437f2' : '#f5f5f0',
          lineHeight: 1,
          marginBottom: '8px',
          transition: 'color 0.3s ease',
        }}
      >
        {stat}
      </div>
      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: '0.75rem',
          color: isHovered ? '#0437f2' : 'rgba(245, 245, 240, 0.5)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '24px',
          transition: 'color 0.3s ease',
        }}
      >
        {statLabel}
      </div>
      <h3
        style={{
          fontFamily: "'Oswald', sans-serif",
          fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
          fontWeight: 600,
          color: '#f5f5f0',
          marginBottom: '12px',
          letterSpacing: '-0.02em',
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 'clamp(0.8rem, 1vw, 0.9rem)',
          lineHeight: 1.7,
          color: 'rgba(245, 245, 240, 0.6)',
        }}
      >
        {desc}
      </p>
    </div>
  );
}

export default function Formulations() {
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
    <section
      ref={sectionRef}
      id="formulations"
      style={{
        position: 'relative',
        zIndex: 2,
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        padding: 'clamp(60px, 15vw, 200px) 0',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 clamp(16px, 5vw, 80px)',
        }}
      >
        {/* Section Header */}
        <div
          style={{
            marginBottom: 'clamp(32px, 8vw, 120px)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(60px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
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
              margin: 0,
            }}
          >
            PRECISION
            <br />
            FORMULATIONS
          </h2>
        </div>

        {/* Body Text */}
        <div
          style={{
            maxWidth: '700px',
            marginBottom: 'clamp(32px, 8vw, 100px)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s',
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(0.9rem, 1.3vw, 1.25rem)',
              lineHeight: 1.7,
              color: 'rgba(245, 245, 240, 0.7)',
            }}
          >
            From anaerobic threadlockers to advanced epoxies, our molecular
            engineering ensures integrity across -55&deg;C to 150&deg;C. With
            nearly a decade of formulation expertise, we serve automotive,
            electronics, and general industrial sectors across 10+ countries.
          </p>
        </div>

        {/* Capability Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: 'clamp(12px, 2vw, 32px)',
          }}
        >
          {capabilities.map((cap, i) => (
            <CapabilityCard
              key={cap.title}
              {...cap}
              delay={i * 150}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
