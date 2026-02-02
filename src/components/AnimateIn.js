import { useRef, useState, useEffect } from 'react';

const ANIMATION_CLASSES = {
  'fade-in-up': 'animate-fade-in-up',
  'fade-in': 'animate-fade-in',
  'fade-in-down': 'animate-fade-in-down',
  'scale-in': 'animate-scale-in',
  'slide-in-right': 'animate-slide-in-right',
};

const defaultOptions = {
  rootMargin: '0px 0px -40px 0px',
  threshold: 0.1,
  once: true,
};

export default function AnimateIn({
  children,
  className = '',
  animation = 'fade-in-up',
  delay = 0,
  as: Tag = 'div',
  options = {},
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const { rootMargin, threshold, once } = { ...defaultOptions, ...options };
  const animationClass = ANIMATION_CLASSES[animation] || ANIMATION_CLASSES['fade-in-up'];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once && el) observer.unobserve(el);
        }
      },
      { rootMargin, threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold, once]);

  const style = delay ? { animationDelay: `${delay}ms` } : undefined;

  return (
    <Tag
      ref={ref}
      className={`${visible ? `${animationClass} opacity-100` : 'opacity-0'} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}
