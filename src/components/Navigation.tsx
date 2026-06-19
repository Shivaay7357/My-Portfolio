import { useEffect, useRef, useState } from 'react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
  { label: 'Services', href: '#services' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const navRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);

      // Progress bar
      if (progressRef.current) {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? scrollTop / docHeight : 0;
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      // Active section
      const sections = navLinks.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Progress Bar */}
      <div
        ref={progressRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: '#a67c00',
          transformOrigin: 'left',
          transform: 'scaleX(0)',
          zIndex: 1001,
        }}
      />

      {/* Main Nav */}
      <nav
        ref={navRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '64px',
          zIndex: 1000,
          background: scrolled ? 'rgba(10, 10, 12, 0.85)' : 'rgba(10, 10, 12, 0)',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          transition: 'background 0.3s ease, backdrop-filter 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 48px',
        }}
      >
        <button
          onClick={() => scrollTo('#hero')}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.875rem',
            fontWeight: 400,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#ffffff',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          AJAY KUMAWAT
        </button>

        {/* Desktop Links */}
        <div
          style={{
            display: 'flex',
            gap: '32px',
            alignItems: 'center',
          }}
          className="hidden md:flex"
        >
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.8125rem',
                fontWeight: 400,
                color: activeSection === link.href.slice(1) ? '#ffffff' : '#a1a1aa',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                padding: '4px 0',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                if (activeSection !== link.href.slice(1)) {
                  e.currentTarget.style.color = '#a1a1aa';
                }
              }}
            >
              {link.label}
              <span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: activeSection === link.href.slice(1) ? '100%' : '0%',
                  height: '1px',
                  background: 'rgba(166, 124, 0, 0.5)',
                  transition: 'width 0.3s ease',
                }}
              />
            </button>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(true)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <span style={{ width: '24px', height: '1px', background: '#ffffff', display: 'block' }} />
          <span style={{ width: '24px', height: '1px', background: '#ffffff', display: 'block' }} />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '80vw',
            height: '100vh',
            background: '#111113',
            zIndex: 1001,
            padding: '24px 32px',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <button
            onClick={() => setMobileOpen(false)}
            style={{
              alignSelf: 'flex-end',
              background: 'none',
              border: 'none',
              color: '#ffffff',
              fontSize: '1.5rem',
              cursor: 'pointer',
              marginBottom: '48px',
            }}
          >
            ×
          </button>
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '2rem',
                textTransform: 'uppercase',
                color: '#ffffff',
                background: 'none',
                border: 'none',
                textAlign: 'left',
                padding: '16px 0',
                cursor: 'pointer',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 1000,
          }}
        />
      )}
    </>
  );
}
