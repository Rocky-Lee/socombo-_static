import { useRef, useEffect, useState } from 'react';

const products = [
  {
    name: 'Threadlocker S243',
    category: 'Anaerobic',
    description: 'High strength permanent threadlocker. Oil resistant formula for fasteners up to M25.',
    specs: ['Strength: High', 'Viscosity: Medium', 'Temp: -55\u00b0C to 150\u00b0C'],
    image: '/assets/prod1.jpg',
  },
  {
    name: 'Instant Adhesive S480',
    category: 'Cyanoacrylate',
    description: 'General purpose, fast curing, high strength instant adhesive for rapid assembly.',
    specs: ['Cure: Fast', 'Viscosity: Low', 'Temp: -40\u00b0C to 80\u00b0C'],
    image: '/assets/prod2.jpg',
  },
  {
    name: 'Gasket Sealant S515',
    category: 'Anaerobic',
    description: 'Thixotropic paste for flexible gasketing between rigid metal flanges.',
    specs: ['Type: Thixotropic', 'Gap Fill: 0.25mm', 'Temp: -55\u00b0C to 150\u00b0C'],
    image: '/assets/prod3.jpg',
  },
  {
    name: 'Pipe Sealant S567',
    category: 'Anaerobic',
    description: 'Paste thixotropic sealant for general pipe thread sealing applications.',
    specs: ['Type: Thixotropic', 'Pressure: 10,000 psi', 'Temp: -55\u00b0C to 150\u00b0C'],
    image: '/assets/prod4.jpg',
  },
  {
    name: 'Pipe Magic Rope S55',
    category: 'PTFE',
    description: 'PTFE thread seal tape in convenient dispenser for quick pipe sealing.',
    specs: ['Material: PTFE', 'Width: 12mm', 'Density: High'],
    image: '/assets/prod5.jpg',
  },
];

function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0];
  index: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 100);
        }
      },
      { threshold: 0.15 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setTimeout(() => setIsHovered(false), 300)}
      style={{
        backgroundColor: 'rgba(245, 245, 240, 0.02)',
        border: '1px solid rgba(245, 245, 240, 0.06)',
        borderRadius: '8px',
        overflow: 'hidden',
        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
        borderColor: isHovered ? 'rgba(4, 55, 242, 0.4)' : 'rgba(245, 245, 240, 0.06)',
      }}
    >
      {/* Product Image */}
      <div
        style={{
          width: '100%',
          aspectRatio: '3/4',
          overflow: 'hidden',
          backgroundColor: '#0a0a0a',
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s ease',
            transform: isHovered ? 'scale(1.08)' : 'scale(1)',
          }}
        />
      </div>

      {/* Product Info */}
      <div style={{ padding: 'clamp(16px, 2vw, 32px)' }}>
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '0.65rem',
            color: '#0437f2',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '8px',
          }}
        >
          {product.category}
        </div>
        <h3
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontSize: 'clamp(1.05rem, 1.5vw, 1.4rem)',
            fontWeight: 600,
            color: '#f5f5f0',
            margin: '0 0 10px 0',
            letterSpacing: '-0.02em',
            transition: 'color 0.3s ease',
          }}
        >
          {product.name}
        </h3>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(0.8rem, 1vw, 0.85rem)',
            lineHeight: 1.6,
            color: 'rgba(245, 245, 240, 0.55)',
            margin: '0 0 16px 0',
          }}
        >
          {product.description}
        </p>

        {/* Specs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          {product.specs.map((spec) => (
            <span
              key={spec}
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.6rem',
                color: 'rgba(245, 245, 240, 0.4)',
                backgroundColor: 'rgba(245, 245, 240, 0.05)',
                padding: '4px 10px',
                borderRadius: '4px',
                letterSpacing: '0.05em',
              }}
            >
              {spec}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="products"
      style={{
        position: 'relative',
        zIndex: 2,
        backgroundColor: 'rgba(0, 0, 0, 0.92)',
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
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 'clamp(32px, 6vw, 80px)',
            flexWrap: 'wrap',
            gap: '16px',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div>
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
              Product Portfolio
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
              OUR PRODUCTS
            </h2>
          </div>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(0.8rem, 1vw, 0.9rem)',
              lineHeight: 1.6,
              color: 'rgba(245, 245, 240, 0.5)',
              maxWidth: '400px',
              margin: 0,
            }}
          >
            Comprehensive adhesive solutions for industrial applications
            worldwide.
          </p>
        </div>

        {/* Product Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))',
            gap: 'clamp(12px, 2vw, 28px)',
          }}
        >
          {products.map((product, i) => (
            <ProductCard key={product.name} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
