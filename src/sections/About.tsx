import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BlurRevealText from '@/components/BlurRevealText';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column stagger
      if (leftColRef.current) {
        const children = leftColRef.current.querySelectorAll('.animate-in');
        gsap.fromTo(
          children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Card entrance
      gsap.fromTo(
        cardRef.current,
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.0,
          delay: 0.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Diamond grid cells
      if (gridRef.current) {
        const cells = gridRef.current.querySelectorAll('.diamond-cell');
        gsap.fromTo(
          cells,
          { opacity: 0 },
          {
            opacity: 0.1,
            stagger: 0.02,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );

        // Animate cells breathing
        cells.forEach((cell) => {
          gsap.to(cell, {
            opacity: Math.random() * 0.3 + 0.1,
            duration: Math.random() * 2 + 1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: Math.random() * 2,
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const rows = 20;
  const cols = 20;

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{ background: '#0a0a0c', padding: '120px 48px' }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '64px',
        }}
        className="md:!grid-cols-[55%_45%]"
      >
        {/* Left Column - Text */}
        <div ref={leftColRef} style={{ order: 2 }} className="md:!order-1">
          <div
            className="animate-in"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.6875rem',
              fontWeight: 400,
              lineHeight: 1.4,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#a1a1aa',
              marginBottom: '16px',
            }}
          >
            01 - About
          </div>

          <BlurRevealText
            tag="h2"
            className="animate-in"
          >
            THE ALCHEMIST
          </BlurRevealText>

          <p
            className="animate-in"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(16px, 1.5vw, 18px)',
              fontWeight: 400,
              lineHeight: 1.7,
              color: '#f4f4f5',
              marginTop: '32px',
              maxWidth: '500px',
            }}
          >
            I am a Computer Science Engineering student at Amity University Rajasthan,
            focused on building efficient, user-centric software with the MERN stack.
            My work spans scalable web applications, RESTful APIs, authentication flows,
            and responsive interfaces.
          </p>

          <p
            className="animate-in"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.9375rem',
              fontWeight: 400,
              lineHeight: 1.6,
              color: '#f4f4f5',
              marginTop: '16px',
              maxWidth: '500px',
            }}
          >
            Currently interning as a Full-Stack Developer at Salasar Bajaji Innovations,
            I build backend services with Node.js and Express.js, integrate APIs, optimize
            server response times, and collaborate on production-ready applications.
          </p>

          <div
            className="animate-in"
            style={{
              display: 'flex',
              gap: '48px',
              marginTop: '48px',
              flexWrap: 'wrap',
            }}
          >
            {[
              { label: 'Location', value: 'Jaipur, Rajasthan' },
              { label: 'Education', value: 'B.Tech CSE, CGPA 7.83/10' },
              { label: 'Focus', value: 'MERN Stack + REST APIs' },
            ].map((detail) => (
              <div key={detail.label}>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.6875rem',
                    fontWeight: 400,
                    lineHeight: 1.4,
                    letterSpacing: '0.08em',
                    color: '#a1a1aa',
                    textTransform: 'uppercase',
                    marginBottom: '4px',
                  }}
                >
                  {detail.label}
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.9375rem',
                    fontWeight: 400,
                    color: '#ffffff',
                  }}
                >
                  {detail.value}
                </div>
              </div>
            ))}
          </div>

          <a
            className="animate-in"
            href="/assets/AjayKumawat_CV.pdf"
            download="AjayKumawat_CV.pdf"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: '40px',
              padding: '14px 28px',
              background: '#a67c00',
              color: '#ffffff',
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.8125rem',
              fontWeight: 400,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'background 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#c49a1f';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#a67c00';
            }}
          >
            Download Resume
          </a>
        </div>

        {/* Right Column - Luminous Portrait Card */}
        <div style={{ order: 1, display: 'flex', justifyContent: 'center' }} className="md:!order-2">
          <div
            ref={cardRef}
            style={{
              position: 'relative',
              width: '320px',
              height: '420px',
              opacity: 0,
            }}
          >
            {/* Diamond Grid Background */}
            <div
              ref={gridRef}
              style={{
                position: 'absolute',
                inset: '-60px',
                overflow: 'hidden',
                zIndex: 0,
                opacity: 0.6,
              }}
            >
              {Array.from({ length: rows * cols }).map((_, i) => (
                <div
                  key={i}
                  className="diamond-cell"
                  style={{
                    position: 'absolute',
                    width: '12px',
                    height: '12px',
                    top: `${Math.floor(i / cols) * 16}px`,
                    left: `${(i % cols) * 16}px`,
                    transform: 'rotate(45deg) scale(0.7)',
                    opacity: 0,
                    background: 'rgba(166, 124, 0, 0.15)',
                    willChange: 'opacity',
                  }}
                />
              ))}
            </div>

            {/* Card */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                background: 'rgba(17, 17, 19, 0.95)',
                borderRadius: '12px',
                border: '1px solid rgba(166, 124, 0, 0.4)',
                boxShadow: '0 0 30px rgba(166, 124, 0, 0.15), inset 0 0 30px rgba(166, 124, 0, 0.05)',
                padding: '8px',
                overflow: 'hidden',
                zIndex: 1,
              }}
            >
              {/* Shimmer overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '12px',
                  overflow: 'hidden',
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              >
                <div
                  style={{
                    content: '',
                    position: 'absolute',
                    top: '-50%',
                    left: '-50%',
                    width: '200%',
                    height: '200%',
                    background: 'conic-gradient(from 0deg, transparent 0%, rgba(196, 154, 31, 0.4) 20%, transparent 40%)',
                    animation: 'shimmer-rotate 4s linear infinite',
                  }}
                />
              </div>

              {/* Portrait */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <img
                  src="/assets/portrait.jpg"
                  alt="Ajay Kumawat"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'grayscale(30%) contrast(1.1)',
                  }}
                />
              </div>

              {/* Amber dot */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '32px',
                  right: '32px',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#a67c00',
                  boxShadow: '0 0 15px rgba(166, 124, 0, 0.5)',
                  animation: 'pulse-amber 3s infinite ease-in-out',
                  zIndex: 2,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
