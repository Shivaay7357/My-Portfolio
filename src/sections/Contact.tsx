import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<'idle' | 'sent'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left panel slide in
      gsap.fromTo(
        leftRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Right panel slide in
      gsap.fromTo(
        rightRef.current,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.0,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Form fields stagger
      if (rightRef.current) {
        const fields = rightRef.current.querySelectorAll('.form-field');
        gsap.fromTo(
          fields,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.6,
            delay: 0.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sent');
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{ background: '#ffffff' }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          minHeight: '80vh',
        }}
        className="md:!grid-cols-2"
      >
        {/* Left Panel - Image */}
        <div
          ref={leftRef}
          style={{
            position: 'relative',
            minHeight: '40vh',
            opacity: 0,
          }}
          className="md:!min-h-[80vh]"
        >
          <img
            src="/assets/contact-left.jpg"
            alt="Workspace"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to right, transparent 60%, rgba(255,255,255,0.1))',
            }}
          />
        </div>

        {/* Right Panel - Form */}
        <div
          ref={rightRef}
          style={{
            padding: '80px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            opacity: 0,
          }}
          className="md:!px-16"
        >
          <div style={{ maxWidth: '560px', margin: '0 auto', width: '100%' }}>
            {formState === 'idle' ? (
              <>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.6875rem',
                    fontWeight: 400,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: '#a1a1aa',
                    marginBottom: '16px',
                  }}
                >
                  05 - Connect
                </div>

                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(32px, 4vw, 56px)',
                    fontWeight: 400,
                    lineHeight: 1.0,
                    letterSpacing: '-0.02em',
                    textTransform: 'uppercase',
                    color: '#0a0a0c',
                    marginBottom: '16px',
                  }}
                >
                  LET'S CONNECT
                </h2>

                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.9375rem',
                    fontWeight: 400,
                    lineHeight: 1.6,
                    color: '#52525b',
                    marginBottom: '32px',
                  }}
                >
                  For collaborations, opportunities, or simply to discuss ideas - reach
                  out through the channels below.
                </p>

                {/* Contact Info */}
                <div
                  style={{
                    display: 'flex',
                    gap: '32px',
                    flexWrap: 'wrap',
                    marginBottom: '48px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.875rem',
                      color: '#3f3f46',
                    }}
                  >
                    <Mail size={16} color="#a67c00" />
                    ajaykumawat2601@gmail.com
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.875rem',
                      color: '#3f3f46',
                    }}
                  >
                    <Phone size={16} color="#a67c00" />
                    +91-7357643863
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '16px', marginBottom: '48px' }}>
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
                      color: '#3f3f46',
                      textDecoration: 'none',
                    }}
                  >
                    <ExternalLink size={14} color="#a67c00" />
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
                      color: '#3f3f46',
                      textDecoration: 'none',
                    }}
                  >
                    <ExternalLink size={14} color="#a67c00" />
                    LinkedIn
                  </a>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                  <div className="form-field" style={{ marginBottom: '24px' }}>
                    <input
                      type="text"
                      placeholder="Your Name"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      style={{
                        width: '100%',
                        padding: '16px 0',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '1rem',
                        color: '#0a0a0c',
                        border: 'none',
                        borderBottom: '1px solid #e4e4e7',
                        outline: 'none',
                        background: 'transparent',
                        transition: 'border-color 0.3s ease',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = '#a67c00';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = '#e4e4e7';
                      }}
                    />
                  </div>

                  <div className="form-field" style={{ marginBottom: '24px' }}>
                    <input
                      type="email"
                      placeholder="Your Email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      style={{
                        width: '100%',
                        padding: '16px 0',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '1rem',
                        color: '#0a0a0c',
                        border: 'none',
                        borderBottom: '1px solid #e4e4e7',
                        outline: 'none',
                        background: 'transparent',
                        transition: 'border-color 0.3s ease',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = '#a67c00';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = '#e4e4e7';
                      }}
                    />
                  </div>

                  <div className="form-field" style={{ marginBottom: '32px' }}>
                    <textarea
                      placeholder="Your Message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      style={{
                        width: '100%',
                        padding: '16px 0',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '1rem',
                        color: '#0a0a0c',
                        border: 'none',
                        borderBottom: '1px solid #e4e4e7',
                        outline: 'none',
                        background: 'transparent',
                        resize: 'none',
                        transition: 'border-color 0.3s ease',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = '#a67c00';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = '#e4e4e7';
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="form-field"
                    style={{
                      width: '100%',
                      padding: '16px',
                      background: '#a67c00',
                      color: '#ffffff',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.875rem',
                      fontWeight: 400,
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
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
                    Send Message
                  </button>
                </form>
              </>
            ) : (
              <div
                style={{
                  textAlign: 'center',
                  padding: '80px 0',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: '#a67c00',
                    margin: '0 auto 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    fontSize: '1.5rem',
                  }}
                >
                  ✓
                </div>
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '1.5rem',
                    color: '#0a0a0c',
                    marginBottom: '8px',
                  }}
                >
                  Message sent.
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.9375rem',
                    color: '#52525b',
                  }}
                >
                  I will respond shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
