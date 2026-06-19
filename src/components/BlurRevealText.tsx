import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BlurRevealTextProps {
  children: React.ReactNode;
  tag?: 'h1' | 'h2' | 'h3';
  className?: string;
  stagger?: number;
  duration?: number;
  scrollStart?: string;
}

export default function BlurRevealText({
  children,
  tag = 'h2',
  className = '',
  stagger = 0.03,
  duration = 0.8,
  scrollStart = 'top 80%',
}: BlurRevealTextProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const text = container.textContent || '';
    const words = text.split(' ');
    container.innerHTML = '';

    words.forEach((word, wordIndex) => {
      const wordSpan = document.createElement('span');
      wordSpan.style.display = 'inline-block';

      for (const char of word) {
        const charSpan = document.createElement('span');
        charSpan.textContent = char;
        charSpan.style.display = 'inline-block';
        charSpan.style.filter = 'blur(10px)';
        charSpan.style.opacity = '0';
        wordSpan.appendChild(charSpan);
      }

      container.appendChild(wordSpan);

      if (wordIndex < words.length - 1) {
        container.appendChild(document.createTextNode(' '));
      }
    });

    const chars = container.querySelectorAll('span span');

    gsap.to(chars, {
      opacity: 1,
      filter: 'blur(0px)',
      duration,
      ease: 'power2.out',
      stagger,
      scrollTrigger: {
        trigger: container,
        start: scrollStart,
        toggleActions: 'play none none none',
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === container) t.kill();
      });
    };
  }, [stagger, duration, scrollStart]);

  const Tag = tag;

  return (
    <Tag ref={containerRef} className={`blur-reveal ${className}`}>
      {children}
    </Tag>
  );
}
