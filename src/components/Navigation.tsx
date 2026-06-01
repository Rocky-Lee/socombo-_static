import { useState, useEffect } from 'react';

const navItems = [
  { label: 'Products', href: '#products' },
  { label: 'About', href: '#formulations' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 80);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  function scrollToSection(href: string) {
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 100,
          padding: '0 clamp(16px, 4vw, 60px)',
          height: 'clamp(56px, 10vw, 72px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'all 0.4s ease',
          backgroundColor: isScrolled || isMobileOpen ? 'rgba(0, 0, 0, 0.85)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(12px)' : 'none',
          borderBottom: isScrolled
            ? '1px solid rgba(245, 245, 240, 0.06)'
            : '1px solid transparent',
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#hero');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
          }}
        >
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
              color: '#f5f5f0',
              letterSpacing: '0.05em',
            }}
          >
            SOCOMBO
          </span>
        </a>

        {/* Desktop Nav */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(16px, 2.5vw, 40px)',
          }}
          className="hidden md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.8rem',
                fontWeight: 500,
                color: 'rgba(245, 245, 240, 0.7)',
                textDecoration: 'none',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                transition: 'color 0.3s ease',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = '#0437f2';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = 'rgba(245, 245, 240, 0.7)';
              }}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
            padding: '8px',
            position: 'relative',
            zIndex: 101,
          }}
          aria-label="Toggle menu"
          aria-expanded={isMobileOpen}
        >
          <span
            style={{
              width: '24px',
              height: '2px',
              backgroundColor: '#f5f5f0',
              transition: 'all 0.3s ease',
              transform: isMobileOpen
                ? 'rotate(45deg) translate(5px, 5px)'
                : 'none',
            }}
          />
          <span
            style={{
              width: '24px',
              height: '2px',
              backgroundColor: '#f5f5f0',
              transition: 'all 0.3s ease',
              opacity: isMobileOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              width: '24px',
              height: '2px',
              backgroundColor: '#f5f5f0',
              transition: 'all 0.3s ease',
              transform: isMobileOpen
                ? 'rotate(-45deg) translate(5px, -5px)'
                : 'none',
            }}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.97)',
            backdropFilter: 'blur(30px)',
            zIndex: 99,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'clamp(24px, 6vh, 40px)',
          }}
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 'clamp(1.8rem, 8vw, 3rem)',
                fontWeight: 600,
                color: '#f5f5f0',
                textDecoration: 'none',
                letterSpacing: '-0.02em',
                textTransform: 'uppercase',
                transition: 'color 0.3s ease',
                padding: '8px 16px',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = '#0437f2';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = '#f5f5f0';
              }}
            >
              {item.label}
            </a>
          ))}

          {/* Contact info in mobile menu */}
          <div
            style={{
              marginTop: 'clamp(24px, 4vh, 48px)',
              textAlign: 'center',
              borderTop: '1px solid rgba(245, 245, 240, 0.1)',
              paddingTop: '24px',
              width: '80%',
            }}
          >
            <a
              href="mailto:rocky@socombo.com"
              style={{
                display: 'block',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.8rem',
                color: 'rgba(245, 245, 240, 0.5)',
                textDecoration: 'none',
                marginBottom: '8px',
              }}
            >
              rocky@socombo.com
            </a>
            <a
              href="tel:+8615605352229"
              style={{
                display: 'block',
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.75rem',
                color: 'rgba(245, 245, 240, 0.35)',
                textDecoration: 'none',
              }}
            >
              (86) 156 0535 2229
            </a>
          </div>
        </div>
      )}
    </>
  );
}
