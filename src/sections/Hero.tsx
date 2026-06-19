import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Video fade in
      gsap.fromTo(
        videoRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.5, ease: 'power2.out' }
      );

      // Label
      gsap.fromTo(
        labelRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.5, ease: 'power3.out' }
      );

      // Title - split into words
      if (titleRef.current) {
        const text = titleRef.current.textContent || '';
        const words = text.split(' ');
        titleRef.current.innerHTML = '';
        words.forEach((word, i) => {
          const span = document.createElement('span');
          span.textContent = word;
          span.style.display = 'block';
          span.style.opacity = '0';
          span.style.transform = 'translateY(60px)';
          titleRef.current!.appendChild(span);
          if (i < words.length - 1) {
            const br = document.createElement('br');
            titleRef.current!.appendChild(br);
          }
        });

        const wordSpans = titleRef.current.querySelectorAll('span');
        gsap.to(wordSpans, {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.08,
          delay: 0.7,
          ease: 'power3.out',
        });
      }

      // Subtitle
      gsap.fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 1.2, ease: 'power3.out' }
      );

      // CTA
      gsap.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 1.5, ease: 'power3.out' }
      );

      // Scroll-driven exit animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=20%',
          scrub: true,
        },
      });

      tl.to([labelRef.current, titleRef.current, subtitleRef.current, ctaRef.current], {
        y: -60,
        opacity: 0,
        ease: 'none',
      });

      tl.to(
        videoRef.current,
        {
          scale: 1.05,
          ease: 'none',
        },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToWork = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: '#000000',
      }}
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
          opacity: 0,
        }}
      >
        <source src="/assets/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(10, 10, 12, 0.3), rgba(10, 10, 12, 0.9))',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: 0,
          right: 0,
          zIndex: 2,
          padding: '0 48px',
          maxWidth: '1280px',
          margin: '0 auto',
        }}
      >
        <div
          ref={labelRef}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.625rem',
            fontWeight: 400,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#a1a1aa',
            marginBottom: '16px',
            opacity: 0,
          }}
        >
          Full-Stack Developer | MERN Stack Developer
        </div>

        <h1
          ref={titleRef}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(40px, 8vw, 96px)',
            fontWeight: 300,
            lineHeight: 0.95,
            letterSpacing: '-0.03em',
            textTransform: 'uppercase',
            color: '#ffffff',
            margin: 0,
          }}
        >
          AJAY KUMAWAT
        </h1>

        <p
          ref={subtitleRef}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(16px, 1.5vw, 18px)',
            fontWeight: 400,
            lineHeight: 1.7,
            color: '#f4f4f5',
            maxWidth: '600px',
            marginTop: '24px',
            opacity: 0,
          }}
        >
          Full-stack developer specializing in scalable MERN applications, RESTful APIs,
          and responsive user interfaces with a strong foundation in DSA, DBMS, and OOP.
        </p>

        <button
          ref={ctaRef}
          onClick={scrollToWork}
          style={{
            marginTop: '32px',
            padding: '16px 32px',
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
            opacity: 0,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#c49a1f';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#a67c00';
          }}
        >
          Explore My Work
        </button>
      </div>
    </section>
  );
}
