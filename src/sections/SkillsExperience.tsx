import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const leftTexts = [
  {
    heading: 'INGREDIENT NOTES',
    body: 'Frontend - HTML5, CSS3, Bootstrap, React.js, Tailwind CSS, and responsive UI development for clean, mobile-friendly experiences.',
  },
  {
    body: 'Backend - Node.js, Express.js, RESTful APIs, JWT authentication, API integration, and scalable server-side application logic.',
  },
  {
    body: 'Database - MongoDB, MySQL, schema design, query optimization, and data management for reliable application workflows.',
  },
  {
    body: 'Languages & Tools - C, C++, JavaScript, Python, Git, GitHub, Linux, Postman, VS Code, Vercel, and strong DSA practice.',
  },
];

const rightTexts = [
  {
    heading: 'RITUAL KNOWLEDGE',
    body: 'Full-Stack Developer Intern - Salasar Bajaji Innovations (June 2025 - Present). Building backend services, integrating 5+ RESTful APIs, and improving API performance.',
  },
  {
    body: 'B.Tech Computer Science Engineering - Amity University Rajasthan (2023 - 2027). Current CGPA: 7.83/10 with foundations in DSA, OOP, DBMS, and operating systems.',
  },
  {
    body: 'Achievements & Certifications - First Runner-Up at Ideathon 4.0, Full Stack Development Certification, C Programming from IIT Bombay Spoken Tutorial, and MERN Stack Training from Udemy.',
  },
];

const images = [
  { src: '/assets/scroll-img-1.jpg', x: 6, y: -2, z: -2.5, startTime: 0 },
  { src: '/assets/scroll-img-2.jpg', x: 14, y: -18, z: -6.5, startTime: 4 },
  { src: '/assets/scroll-img-3.jpg', x: 30, y: -22, z: -5.5, startTime: 8 },
  { src: '/assets/scroll-img-4.jpg', x: 4, y: -30, z: -3.5, startTime: 12 },
  { src: '/assets/scroll-img-5.jpg', x: 13, y: -32, z: -5.0, startTime: 16 },
  { src: '/assets/scroll-img-6.jpg', x: -10, y: -16, z: -5.5, startTime: 20 },
  { src: '/assets/scroll-img-7.jpg', x: -18, y: -1, z: -5.0, startTime: 24 },
  { src: '/assets/scroll-img-8.jpg', x: -25, y: -14, z: -4.0, startTime: 28 },
];

export default function SkillsExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftTextRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightTextRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Text timelines
      const textTimelines: gsap.core.Timeline[] = [];

      const createTextTimeline = (
        refs: (HTMLDivElement | null)[],
        side: 'left' | 'right'
      ) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
          },
        });

        const totalScrollDuration = 100;
        const holdDuration = 25;
        const staggerOffset = side === 'left' ? 0 : 10;

        refs.forEach((ref, i) => {
          if (!ref) return;
          const scrollStart =
            (i / refs.length) * (totalScrollDuration - holdDuration) + staggerOffset;
          const inTl = gsap.timeline({
            defaults: { ease: 'power2.inOut', duration: holdDuration / 2 },
          });

          inTl.fromTo(
            ref,
            { opacity: 0, y: '50%' },
            { opacity: 1, y: '0%', ease: 'power3.out', duration: holdDuration / 2 }
          );
          inTl.to(ref, { opacity: 1, duration: holdDuration / 2 });
          inTl.to(ref, {
            opacity: 0,
            y: '-50%',
            ease: 'power3.in',
            duration: holdDuration / 2,
          });

          tl.add(inTl, scrollStart);
        });

        textTimelines.push(tl);
      };

      createTextTimeline(leftTextRefs.current, 'left');
      createTextTimeline(rightTextRefs.current, 'right');

      // Image timeline
      const imageTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });

      const phases = {
        in: { duration: 15, power: 'power3.inOut' },
        hold: { duration: 20, power: 'none' },
        out: { duration: 15, power: 'power3.inOut' },
      };

      imageRefs.current.forEach((ref, i) => {
        if (!ref) return;
        const img = images[i];
        const startTime = img.startTime;
        const totalDuration = phases.in.duration + phases.hold.duration + phases.out.duration;
        const endTime = startTime + totalDuration;

        const rotationX = Math.random() * 10 - 5;
        const rotationY = Math.random() * 10 - 5;
        const zOffset = Math.abs(img.z) / 100;

        // Master position tween
        imageTl.fromTo(
          ref,
          {
            scale: Math.max(2, 3 - zOffset * 0.5),
            x: `${img.x}vw`,
            y: `${img.y + 50}vh`,
            opacity: 0,
            rotationX: rotationX * 2,
            rotationY: rotationY * 2,
          },
          {
            scale: 1,
            x: `${img.x}vw`,
            y: `${img.y}vh`,
            opacity: 1,
            rotationX,
            rotationY,
            duration: totalDuration,
            ease: 'none',
          },
          startTime
        );

        // Fade out at the end
        imageTl.to(
          ref,
          {
            scale: 0.5,
            opacity: 0,
            rotationX: -35,
            duration: phases.out.duration,
            ease: phases.out.power,
          },
          endTime - phases.out.duration
        );
      });
    }, containerRef);

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      ctx.revert();
    };
  }, []);

  return (
    <section id="skills" ref={containerRef} className="depth-section">
      <div className="depth-sticky">
        {/* Background warmth */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(166,124,0,0.03) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />

        {/* Left Text Column */}
        <div className="depth-text-col-left hidden md:block">
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.6875rem',
              fontWeight: 400,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#a1a1aa',
              marginBottom: '24px',
            }}
          >
            03 - Expertise
          </div>

          {leftTexts.map((item, i) => (
            <div
              key={i}
              ref={(el) => { leftTextRefs.current[i] = el; }}
              className="depth-text-el"
              style={{ top: `${i * 120}px` }}
            >
              {item.heading && (
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '2rem',
                    fontWeight: 400,
                    lineHeight: 1.1,
                    letterSpacing: '-0.01em',
                    color: '#ffffff',
                    marginBottom: '12px',
                  }}
                >
                  {item.heading}
                </h3>
              )}
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.9375rem',
                  fontWeight: 400,
                  lineHeight: 1.6,
                  color: '#f4f4f5',
                }}
              >
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Right Text Column */}
        <div className="depth-text-col-right hidden md:block">
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.6875rem',
              fontWeight: 400,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#a1a1aa',
              marginBottom: '24px',
            }}
          >
            04 - Journey
          </div>

          {rightTexts.map((item, i) => (
            <div
              key={i}
              ref={(el) => { rightTextRefs.current[i] = el; }}
              className="depth-text-el"
              style={{ top: `${i * 140}px` }}
            >
              {item.heading && (
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '2rem',
                    fontWeight: 400,
                    lineHeight: 1.1,
                    letterSpacing: '-0.01em',
                    color: '#ffffff',
                    marginBottom: '12px',
                  }}
                >
                  {item.heading}
                </h3>
              )}
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.9375rem',
                  fontWeight: 400,
                  lineHeight: 1.6,
                  color: '#f4f4f5',
                }}
              >
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Images */}
        <div className="depth-images">
          {images.map((img, i) => (
            <div
              key={i}
              ref={(el) => { imageRefs.current[i] = el; }}
              className="depth-image"
              style={{
                left: `${50 + img.x / 2}%`,
                top: `${50 + img.y / 2}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <img src={img.src} alt={`Technical visualization ${i + 1}`} />
            </div>
          ))}
        </div>

        {/* Vignette */}
        <div className="depth-vignette" />

        {/* Mobile fallback content */}
        <div className="md:hidden" style={{ position: 'absolute', inset: 0, overflowY: 'auto', padding: '80px 24px', zIndex: 10 }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.6875rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a1a1aa', marginBottom: '16px' }}>03 - Expertise</div>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.75rem', color: '#ffffff', marginBottom: '24px' }}>INGREDIENT NOTES</h3>
          {leftTexts.map((t, i) => (
            <p key={i} style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9375rem', lineHeight: 1.6, color: '#f4f4f5', marginBottom: '16px' }}>{t.body}</p>
          ))}
          <div style={{ marginTop: '48px', fontFamily: "'Inter', sans-serif", fontSize: '0.6875rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a1a1aa', marginBottom: '16px' }}>04 - Journey</div>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.75rem', color: '#ffffff', marginBottom: '24px' }}>RITUAL KNOWLEDGE</h3>
          {rightTexts.map((t, i) => (
            <p key={i} style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9375rem', lineHeight: 1.6, color: '#f4f4f5', marginBottom: '16px' }}>{t.body}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
