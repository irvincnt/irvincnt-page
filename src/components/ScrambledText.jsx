import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

import './ScrambledText.css';

gsap.registerPlugin(SplitText, ScrambleTextPlugin);

const ScrambledText = ({
  radius = 100,
  duration = 1.2,
  speed = 0.5,
  scrambleChars = '.:',
  className = '',
  style = {},
  children
}) => {
  const rootRef = useRef(null);
  const charsRef = useRef([]);
  const rectsCache = useRef([]);
  const rafId = useRef(null);
  const lastEvent = useRef(null);

  useEffect(() => {
    if (!rootRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const split = SplitText.create(rootRef.current.querySelector('p'), {
      type: 'chars',
      charsClass: 'char'
    });
    charsRef.current = split.chars;

    charsRef.current.forEach(c => {
      gsap.set(c, {
        display: 'inline-block',
        attr: { 'data-content': c.innerHTML }
      });
    });

    // Cache bounding rects — recompute on resize only
    const cacheRects = () => {
      rectsCache.current = charsRef.current.map(c => {
        const { left, top, width, height } = c.getBoundingClientRect();
        return { cx: left + width / 2, cy: top + height / 2 };
      });
    };
    cacheRects();

    const processMove = () => {
      const e = lastEvent.current;
      if (!e) return;
      rafId.current = null;

      charsRef.current.forEach((c, i) => {
        const rect = rectsCache.current[i];
        if (!rect) return;
        const dx = e.clientX - rect.cx;
        const dy = e.clientY - rect.cy;
        const dist = Math.hypot(dx, dy);

        if (dist < radius) {
          gsap.to(c, {
            overwrite: true,
            duration: duration * (1 - dist / radius),
            scrambleText: {
              text: c.dataset.content || '',
              chars: scrambleChars,
              speed
            },
            ease: 'none'
          });
        }
      });
    };

    const handleMove = e => {
      lastEvent.current = e;
      if (!rafId.current) {
        rafId.current = requestAnimationFrame(processMove);
      }
    };

    const el = rootRef.current;
    el.addEventListener('pointermove', handleMove);
    window.addEventListener('resize', cacheRects);

    return () => {
      el.removeEventListener('pointermove', handleMove);
      window.removeEventListener('resize', cacheRects);
      if (rafId.current) cancelAnimationFrame(rafId.current);
      split.revert();
    };
  }, [radius, duration, speed, scrambleChars]);

  return (
    <div ref={rootRef} className={`text-block ${className}`} style={style}>
      <p>{children}</p>
    </div>
  );
};

export default ScrambledText;
