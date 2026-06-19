import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, Github, ExternalLink } from 'lucide-react';
import BlurRevealText from '@/components/BlurRevealText';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    name: 'E-Commerce Web Application',
    category: 'MERN / Full Stack',
    image: '/assets/project-1.jpg',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    description:
      'A full-stack MERN e-commerce platform with product management, shopping cart, order processing, secure user flows, and efficient MongoDB-backed data management.',
    features: [
      'Product management, shopping cart, and order processing',
      'JWT-based authentication for secure user and admin operations',
      'RESTful APIs connecting frontend and backend workflows',
      'Responsive React interface backed by MongoDB data models',
    ],
    github: 'https://github.com/Shivaay7357',
    demo: '#',
  },
  {
    id: 2,
    name: 'Personal Portfolio Website',
    category: 'Frontend / Portfolio',
    image: '/assets/project-2.jpg',
    stack: ['React.js', 'Tailwind CSS', 'JavaScript'],
    description:
      'A responsive portfolio website showcasing projects, technical skills, certifications, and achievements with modern UI, smooth navigation, and professional contact links.',
    features: [
      'Responsive layout across desktop and mobile screens',
      'Modern UI design with smooth section navigation',
      'Project, skill, certification, and achievement showcase',
      'Integrated contact and social media links',
    ],
    github: 'https://github.com/Shivaay7357',
    demo: '#',
  },
  {
    id: 3,
    name: 'Weather Forecast Web Application',
    category: 'API / Frontend',
    image: '/assets/project-3.jpg',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'REST API'],
    description:
      'A responsive weather forecasting application using REST API integration to retrieve real-time weather data and render dynamic results for multiple cities.',
    features: [
      'Real-time weather data retrieval through REST APIs',
      'Dynamic UI rendering for multiple city searches',
      'Optimized API requests and error handling',
      'Responsive HTML, CSS, and JavaScript interface',
    ],
    github: 'https://github.com/Shivaay7357',
    demo: '#',
  },
  {
    id: 4,
    name: 'Salasar API Systems',
    category: 'Internship / Backend',
    image: '/assets/project-4.jpg',
    stack: ['Node.js', 'Express.js', 'REST APIs', 'Caching'],
    description:
      'Backend services and API integrations built during the Full-Stack Developer internship at Salasar Bajaji Innovations, focused on performance, reliability, and production support.',
    features: [
      'Developed scalable backend services with Node.js and Express.js',
      'Designed and integrated 5+ RESTful APIs',
      'Reduced server response time by 20% through query optimization',
      'Debugged, tested, and resolved production issues with the team',
    ],
    github: 'https://github.com/Shivaay7357',
    demo: '#',
  },
  {
    id: 5,
    name: 'DSA & Coding Profiles',
    category: 'Problem Solving',
    image: '/assets/project-5.jpg',
    stack: ['C++', 'Data Structures', 'Algorithms', 'LeetCode', 'GeeksforGeeks'],
    description:
      'A focused practice track across data structures and algorithms, including 150+ LeetCode problems and 100+ coding problem score on GeeksforGeeks.',
    features: [
      'Solved 150+ DSA problems on LeetCode',
      'Achieved 100+ coding problem score on GeeksforGeeks',
      'Strengthened core concepts in OOP, DBMS, and Operating Systems',
      'First Runner-Up at Ideathon 4.0 Hackathon in 2024',
    ],
    github: 'https://github.com/Shivaay7357',
    demo: '#',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [modalProject, setModalProject] = useState<typeof projects[0] | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Diamond grid entrance
      if (gridRef.current) {
        const items = gridRef.current.querySelectorAll('.diamond-item');
        gsap.fromTo(
          items,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Diamond floor grid 3D effect
      if (gridRef.current) {
        const grid = gridRef.current;
        const gridItems = grid.querySelectorAll<HTMLElement>('.diamond-item');
        const floor = grid.querySelector<HTMLElement>('.diamond-floor');

        if (gridItems.length && floor) {
          gridItems.forEach((item, index) => {
            const tiltX = 0;
            const tiltY = 0;

            const animateTilt = (isEnter: boolean) => {
              gsap.to(item, {
                duration: 0.6,
                ease: 'power3.out',
                scale: isEnter ? 1.15 : 1,
                zIndex: isEnter ? 100 : 1,
                boxShadow: isEnter
                  ? '0 25px 50px rgba(0,0,0,0.5)'
                  : '0 5px 15px rgba(0,0,0,0.3)',
              });
            };

            const updateShadow = () => {
              let shadowString = '';
              gridItems.forEach((innerItem, innerIndex) => {
                if (innerIndex === index) return;
                const innerRect = innerItem.getBoundingClientRect();
                const gridRect = grid.getBoundingClientRect();
                const centerX = innerRect.left - gridRect.left + innerRect.width / 2;
                const centerY = floor!.offsetTop - gridRect.top + 15;
                const tiltedWidth = innerRect.width * 0.7;
                const blur = 10 + Math.abs(tiltX) * 0.3 + Math.abs(tiltY) * 0.3;
                const opacity = Math.max(
                  0,
                  0.3 - (Math.abs(tiltX) + Math.abs(tiltY)) * 0.002
                );
                if (shadowString) shadowString += ', ';
                if (innerIndex < index) {
                  shadowString += `${centerX - tiltedWidth / 2}px ${centerY}px ${blur}px rgba(0, 0, 0, ${opacity})`;
                } else {
                  shadowString += `${centerX + tiltedWidth / 2}px ${centerY}px ${blur}px rgba(0, 0, 0, ${opacity})`;
                }
              });
              floor!.style.boxShadow = shadowString;
            };

            item.addEventListener('mouseenter', () => {
              item.style.zIndex = '100';
              animateTilt(true);
            });

            item.addEventListener('mouseleave', () => {
              animateTilt(false);
              setTimeout(() => {
                item.style.zIndex = '1';
              }, 200);
            });

            item.addEventListener('mousemove', (e) => {
              const rect = item.getBoundingClientRect();
              const centerX = rect.left + rect.width / 2;
              const centerY = rect.top + rect.height / 2;
              const mouseX = e.clientX - centerX;
              const mouseY = e.clientY - centerY;
              const targetTiltY = (mouseX / (rect.width / 2)) * 70;
              const targetTiltX = -(mouseY / (rect.height / 2)) * 70;

              gsap.to(item, {
                tiltX: targetTiltX,
                tiltY: targetTiltY,
                duration: 0.4,
                ease: 'power2.out',
                onUpdate: updateShadow,
              });
            });
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        id="projects"
        ref={sectionRef}
        style={{ background: '#0a0a0c', padding: '120px 48px' }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 80px' }}>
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
              02 - Creations
            </div>

            <BlurRevealText
              tag="h2"
            >
              THE COLLECTION
            </BlurRevealText>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(16px, 1.5vw, 18px)',
                fontWeight: 400,
                lineHeight: 1.7,
                color: '#a1a1aa',
                marginTop: '16px',
              }}
            >
              Five signature works - each a focused expression of full-stack development,
              API integration, and problem solving.
            </p>
          </div>

          {/* Diamond Grid */}
          <div ref={gridRef} className="diamond-grid" style={{ justifyItems: 'center' }}>
            {projects.map((project) => (
              <div
                key={project.id}
                className="diamond-item"
                onClick={() => setModalProject(project)}
                style={{ transform: 'rotate(45deg)' }}
              >
                <div className="diamond-item-content">
                  <img
                    src={project.image}
                    alt={project.name}
                    style={{
                      width: '80%',
                      height: '50%',
                      objectFit: 'cover',
                      borderRadius: '4px',
                      marginBottom: '8px',
                    }}
                  />
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.625rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#a67c00',
                      marginBottom: '4px',
                    }}
                  >
                    {project.category}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '0.875rem',
                      fontWeight: 400,
                      letterSpacing: '0.02em',
                      textTransform: 'uppercase',
                      color: '#ffffff',
                    }}
                  >
                    {project.name}
                  </div>
                </div>
              </div>
            ))}
            <div className="diamond-floor" />
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {modalProject && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10, 10, 12, 0.95)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            animation: 'fadeIn 0.4s ease',
          }}
          onClick={() => setModalProject(null)}
        >
          <div
            style={{
              maxWidth: '900px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: '#111113',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.08)',
              padding: '48px',
              position: 'relative',
              animation: 'scaleIn 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setModalProject(null)}
              style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                background: 'none',
                border: 'none',
                color: '#a1a1aa',
                cursor: 'pointer',
                padding: '8px',
              }}
            >
              <X size={24} />
            </button>

            {/* Image */}
            <img
              src={modalProject.image}
              alt={modalProject.name}
              style={{
                width: '100%',
                maxHeight: '400px',
                objectFit: 'cover',
                borderRadius: '12px',
                marginBottom: '32px',
              }}
            />

            {/* Category */}
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.6875rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#a67c00',
                marginBottom: '8px',
              }}
            >
              {modalProject.category}
            </div>

            {/* Name */}
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '2.5rem',
                fontWeight: 400,
                color: '#ffffff',
                marginBottom: '16px',
              }}
            >
              {modalProject.name}
            </h2>

            {/* Description */}
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.125rem',
                lineHeight: 1.7,
                color: '#f4f4f5',
                marginBottom: '24px',
              }}
            >
              {modalProject.description}
            </p>

            {/* Tech Stack */}
            <div style={{ marginBottom: '24px' }}>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.625rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#a1a1aa',
                  marginBottom: '12px',
                }}
              >
                Tech Stack
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {modalProject.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      padding: '6px 14px',
                      background: 'rgba(166, 124, 0, 0.15)',
                      border: '1px solid rgba(166, 124, 0, 0.3)',
                      borderRadius: '20px',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.75rem',
                      color: '#c49a1f',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Features */}
            <div style={{ marginBottom: '32px' }}>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.625rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#a1a1aa',
                  marginBottom: '12px',
                }}
              >
                Key Features
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {modalProject.features.map((feature, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      marginBottom: '10px',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.9375rem',
                      color: '#f4f4f5',
                      lineHeight: 1.5,
                    }}
                  >
                    <span
                      style={{
                        width: '4px',
                        height: '4px',
                        borderRadius: '50%',
                        background: '#a67c00',
                        marginTop: '8px',
                        flexShrink: 0,
                      }}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Links */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a
                href={modalProject.github}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  color: '#ffffff',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#a67c00';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                }}
              >
                <Github size={16} />
                View GitHub
              </a>
              <a
                href={modalProject.demo}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  background: '#a67c00',
                  borderRadius: '8px',
                  color: '#ffffff',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'background 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#c49a1f';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#a67c00';
                }}
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  );
}
