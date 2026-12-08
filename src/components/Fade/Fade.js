import { useEffect, useRef, useState } from 'react';
import './Fade.css';

/**
 * Drop-in replacement for react-reveal/Fade (scroll-triggered fade).
 * Supports boolean direction props: left, right, top, bottom.
 */
export default function Fade({ children, left, right, top, bottom, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  let direction = 'up';
  if (left) direction = 'left';
  else if (right) direction = 'right';
  else if (top) direction = 'top';
  else if (bottom) direction = 'bottom';

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`fade-reveal fade-${direction}${visible ? ' fade-visible' : ''}`}
      {...rest}
    >
      {children}
    </div>
  );
}
