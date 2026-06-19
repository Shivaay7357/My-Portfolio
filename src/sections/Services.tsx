import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BlurRevealText from '@/components/BlurRevealText';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    title: 'Web Development',
    subtitle: 'Full-Stack Engineering',
    description:
      'End-to-end MERN applications with responsive React interfaces, RESTful APIs, authentication, and MongoDB-backed workflows.',
    bgImage: '/assets/service-1.jpg',
  },
  {
    title: 'API Integration',
    subtitle: 'Connected Systems',
    description:
      'REST API integration, third-party service communication, optimized request handling, and dynamic data rendering for real-world applications.',
    bgImage: '/assets/service-2.jpg',
  },
  {
    title: 'Backend Architecture',
    subtitle: 'Server-Side Mastery',
    description:
      'Node.js, Express.js, JWT authentication, query optimization, caching techniques, and production issue debugging.',
    bgImage: '/assets/service-3.jpg',
  },
  {
    title: 'Responsive UI Design',
    subtitle: 'Interface Alchemy',
    description:
      'Clean, mobile-friendly interfaces using HTML5, CSS3, Bootstrap, React.js, Tailwind CSS, and modern responsive design practices.',
    bgImage: '/assets/service-4.jpg',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textTitleRef = useRef<HTMLDivElement>(null);
  const textSubtitleRef = useRef<HTMLDivElement>(null);
  const textDescRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !cardsContainerRef.current) return;

    const ctx = gsap.context(() => {
      const totalCards = cards.length;
      const stackOffset = 30;
      const cardStates: {
        el: HTMLDivElement;
        baseY: number;
        brightness: number;
        zIndex: number;
        isLast: boolean;
      }[] = [];

      // Initialize card states
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const isLast = i === totalCards - 1;
        const baseY = i * stackOffset;
        const brightness = Math.max(0.4, 1 - i * 0.15);
        const zIndex = totalCards - i;

        el.style.transform = `translateY(${baseY}px)`;
        el.style.filter = `brightness(${brightness})`;
        el.style.zIndex = String(zIndex);

        cardStates.push({ el, baseY, brightness, zIndex, isLast });
      });

      // Text animation helper
      const animateTextContent = (cardIndex: number) => {
        if (!textTitleRef.current || !textSubtitleRef.current || !textDescRef.current)
          return;

        const tl = gsap.timeline({
          defaults: { duration: 0.4, ease: 'power2.inOut' },
        });

        textTitleRef.current.textContent = cards[cardIndex].title;
        textSubtitleRef.current.textContent = cards[cardIndex].subtitle;
        textDescRef.current.textContent = cards[cardIndex].description;

        tl.fromTo(
          textTitleRef.current,
          { opacity: 0, y: 20, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1 },
          0
        );
        tl.fromTo(
          textSubtitleRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0 },
          0.1
        );
        tl.fromTo(
          textDescRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0 },
          0.2
        );
      };

      // Set initial text
      animateTextContent(0);

      // Scroll-driven card swap
      const swapDistance = 300;
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'center center',
          end: `+=${totalCards * 100}%`,
          pin: true,
          scrub: 0.5,
        },
      });

      let currentY = 0;

      for (let i = 0; i < totalCards; i++) {
        const state = cardStates[i];
        if (!state) continue;
        const isLast = i === totalCards - 1;
        const isFirst = i === 0;

        if (!isLast) {
          // Fly away
          masterTl.to(state.el, {
            y: state.baseY - swapDistance,
            rotateX: -60,
            rotateZ: 10,
            duration: 1,
            ease: 'power2.inOut',
          });

          masterTl.to(state.el, {
            duration: 0.8,
            onUpdate: () => {
              const p = gsap.getProperty(state.el, 'y');
              if (typeof p === 'number') {
                currentY = p;
              }
            },
          });

          masterTl.to(state.el, {
            scale: 0.95,
            duration: 0.2,
            ease: 'power1.out',
          });

          masterTl.to(state.el, {
            y: currentY,
            rotateX: 0,
            rotateZ: 0,
            duration: 1,
            ease: 'power3.inOut',
          });

          masterTl.to(state.el, {
            scale: 1,
            duration: 0.2,
            ease: 'power1.in',
          });

          masterTl.to(state.el, {
            zIndex: state.zIndex,
            duration: 0,
          });

          masterTl.to(state.el, {
            y: (totalCards - 1) * stackOffset,
            rotateX: 0,
            duration: 1,
            ease: 'power2.out',
          });

          masterTl.to(state.el, {
            filter: `brightness(${Math.max(0.4, 1 - (totalCards - 1) * 0.15)})`,
            duration: 0.5,
          });
        }

        // Update text
        masterTl.add(() => animateTextContent(i));

        // Bring forward
        masterTl.to(state.el, {
          zIndex: totalCards + 1,
          filter: 'brightness(1)',
          duration: 0.3,
          ease: 'power2.out',
        });

        if (!isFirst || (isFirst && totalCards > 1)) {
          masterTl.to({}, { duration: 1.5 });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{ background: '#0a0a0c', padding: '120px 48px' }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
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
            06 - Services
          </div>

          <BlurRevealText tag="h2">
            RITUAL PREPARATION
          </BlurRevealText>
        </div>

        {/* Card Deck + Text */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '64px',
            alignItems: 'center',
          }}
          className="md:!grid-cols-[1fr_1fr]"
        >
          {/* Card Stack */}
          <div
            ref={cardsContainerRef}
            className="card-deck-section"
            style={{ padding: 0 }}
          >
            <div className="card-stack">
              {cards.map((card, i) => (
                <div
                  key={i}
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className="service-card"
                >
                  <div
                    className="service-card-bg"
                    style={{ backgroundImage: `url(${card.bgImage})` }}
                  />
                  <div className="service-card-frost" />
                </div>
              ))}
            </div>
          </div>

          {/* Text Content */}
          <div style={{ padding: '0 24px' }}>
            <div
              ref={textSubtitleRef}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#a67c00',
                marginBottom: '12px',
              }}
            >
              Full-Stack Engineering
            </div>

            <div
              ref={textTitleRef}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                fontWeight: 300,
                textTransform: 'uppercase',
                color: '#ffffff',
                lineHeight: 1.0,
                letterSpacing: '-0.02em',
                marginBottom: '24px',
              }}
            >
              Web Development
            </div>

            <div
              ref={textDescRef}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                color: '#a1a1aa',
                lineHeight: 1.6,
                maxWidth: '400px',
              }}
            >
              End-to-end MERN applications with responsive React interfaces, RESTful APIs,
              authentication, and MongoDB-backed workflows.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
