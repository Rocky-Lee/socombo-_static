import { useRef, useEffect, useState } from 'react';

const services = [
  {
    num: '01',
    title: 'Technical Consultation',
    description:
      'Our application engineers provide free adhesive selection guidance, substrate compatibility testing, and cure process optimization.',
  },
  {
    num: '02',
    title: 'Custom Formulation',
    description:
      'Need a specific viscosity, cure speed, or color? Our R\u0026D lab develops tailor-made formulations to match your exact production requirements.',
  },
  {
    num: '03',
    title: 'Global Logistics',
    description:
      'Dedicated direct shipping routes to Asia, Europe, and North America ensure rapid delivery to major industrial hubs worldwide.',
  },
  {
    num: '04',
    title: 'Certification Support',
    description:
      'Full documentation package including RoHS, REACH, MSDS, TDS, and ISO certificates for regulatory compliance.',
  },
  {
    num: '05',
    title: 'Quality Guarantee',
    description:
      'Every batch comes with a Certificate of Analysis (COA). 24-month shelf life guarantee with full traceability from raw material to finished goods.',
  },
  {
    num: '06',
    title: 'OEM / Private Label',
    description:
      'Complete white-label packaging solutions with your branding. MOQ as low as 2000 units for standard formulations.',
  },
];

function ServiceItem({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 80);
        }
      },
      { threshold: 0.2 }
    );
    if (itemRef.current) observer.observe(itemRef.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={itemRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setTimeout(() => setIsHovered(false), 300)}
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(40px, 60px) 1fr',
        gap: 'clamp(12px, 2vw, 32px)',
        padding: 'clamp(18px, 3vw, 40px) 0',
        borderBottom: '1px solid rgba(245, 245, 240, 0.06)',
        cursor: 'default',
        transition: 'all 0.5s ease',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
      }}
    >
      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: '0.75rem',
          color: isHovered ? '#0437f2' : 'rgba(245, 245, 240, 0.3)',
          transition: 'color 0.3s ease',
          paddingTop: '4px',
        }}
      >
        {service.num}
      </div>
      <div>
        <h3
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontSize: 'clamp(1.05rem, 2vw, 1.6rem)',
            fontWeight: 600,
            color: isHovered ? '#0437f2' : '#f5f5f0',
            margin: '0 0 10px 0',
            letterSpacing: '-0.02em',
            transition: 'color 0.3s ease',
          }}
        >
          {service.title}
        </h3>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(0.8rem, 1vw, 0.9rem)',
            lineHeight: 1.7,
            color: 'rgba(245, 245, 240, 0.5)',
            margin: 0,
            maxWidth: '600px',
          }}
        >
          {service.description}
        </p>
      </div>
    </div>
  );
}

export default function Services() {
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
      id="services"
      style={{
        position: 'relative',
        zIndex: 2,
        backgroundColor: 'rgba(0, 0, 0, 0.88)',
        padding: 'clamp(60px, 15vw, 200px) 0',
      }}
    >
      <div
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          padding: '0 clamp(16px, 5vw, 80px)',
        }}
      >
        {/* Section Header */}
        <div
          style={{
            marginBottom: 'clamp(28px, 5vw, 60px)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.7rem',
              color: '#0437f2',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            Complete Support
          </div>
          <h2
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(1.6rem, 5vw, 4rem)',
              lineHeight: 1,
              letterSpacing: '-0.04em',
              textTransform: 'uppercase',
              color: '#f5f5f0',
              margin: 0,
            }}
          >
            SUPPORT SERVICES
          </h2>
        </div>

        {/* Service List */}
        <div>
          {services.map((service, i) => (
            <ServiceItem key={service.num} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
