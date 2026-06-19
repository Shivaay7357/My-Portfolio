import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ctaRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );

      if (gridRef.current) {
        const items = gridRef.current.querySelectorAll('.footer-info-item');
        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      style={{
        background: '#0a0a0c',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        padding: '64px 48px',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Large CTA */}
        <div ref={ctaRef} style={{ marginBottom: '64px' }}>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              fontWeight: 300,
              textTransform: 'uppercase',
              color: '#ffffff',
              letterSpacing: '-0.02em',
              lineHeight: 1.0,
            }}
          >
            LET'S BUILD SOMETHING.
          </h2>
        </div>

        {/* Info Grid */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '32px',
            marginBottom: '48px',
          }}
        >
          <div className="footer-info-item">
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.6875rem',
                fontWeight: 400,
                lineHeight: 1.4,
                letterSpacing: '0.08em',
                color: '#a1a1aa',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              Email
            </div>
            <a
              href="mailto:ajaykumawat2601@gmail.com"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                color: '#ffffff',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#a67c00';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#ffffff';
              }}
            >
              ajaykumawat2601@gmail.com
            </a>
          </div>

          <div className="footer-info-item">
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.6875rem',
                fontWeight: 400,
                lineHeight: 1.4,
                letterSpacing: '0.08em',
                color: '#a1a1aa',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              Location
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                color: '#ffffff',
              }}
            >
              Jaipur, Rajasthan, India
            </div>
          </div>

          <div className="footer-info-item">
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.6875rem',
                fontWeight: 400,
                lineHeight: 1.4,
                letterSpacing: '0.08em',
                color: '#a1a1aa',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              Social
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <a
                href="https://github.com/Shivaay7357"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.875rem',
                  color: '#ffffff',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#a67c00';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#ffffff';
                }}
              >
                <ExternalLink size={14} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/ajay-kumawat-793a9028b/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.875rem',
                  color: '#ffffff',
                  textDecoration: 'none',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#a67c00';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#ffffff';
                }}
              >
                <ExternalLink size={14} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.6875rem',
              fontWeight: 400,
              lineHeight: 1.4,
              letterSpacing: '0.08em',
              color: '#a1a1aa',
            }}
          >
            &copy; 2026 Ajay Kumawat. All rights reserved.
          </div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.6875rem',
              fontWeight: 400,
              lineHeight: 1.4,
              letterSpacing: '0.08em',
              color: '#a1a1aa',
            }}
          >
            Built with React, Node.js & Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  );
}
