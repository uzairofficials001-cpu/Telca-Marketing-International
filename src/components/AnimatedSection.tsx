import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

interface AnimatedSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  immediate?: boolean;
  className?: string;
}

const getInitialTransform = (direction: AnimatedSectionProps['direction']): string => {
  switch (direction) {
    case 'down':
      return 'translate3d(0, -14px, 0)';
    case 'left':
      return 'translate3d(14px, 0, 0)';
    case 'right':
      return 'translate3d(-14px, 0, 0)';
    case 'none':
      return 'translate3d(0, 0, 0)';
    case 'up':
    default:
      return 'translate3d(0, 14px, 0)';
  }
};

const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  delay = 0,
  direction = 'up',
  immediate = false,
  className = '',
  style,
  ...props
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => immediate || prefersReducedMotion());

  // Synchronously reveal elements already within or near the initial viewport before paint
  useIsomorphicLayoutEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof window === 'undefined') {
      setVisible(true);
      return;
    }
    const rect = node.getBoundingClientRect();
    if (rect.top <= (window.innerHeight || 800) + 220) {
      setVisible(true);
    }
  }, [visible]);

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const reveal = () => {
      setVisible(true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 250) {
            reveal();
            observer.unobserve(entry.target);
            break;
          }
        }
      },
      { rootMargin: '320px 0px 320px 0px', threshold: 0 }
    );

    observer.observe(node);

    // Safety fallback: ensure no section or image ever remains stuck hidden on any viewport/route
    const safetyTimer = window.setTimeout(() => {
      reveal();
      observer.disconnect();
    }, 550);

    return () => {
      window.clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, [visible]);

  const initialTransform = getInitialTransform(direction);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : initialTransform,
        transitionProperty: 'opacity, transform',
        transitionDuration: '480ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: visible ? `${Math.round(Math.min(delay, 0.18) * 1000)}ms` : '0ms',
        willChange: visible ? 'auto' : 'opacity, transform',
        ...style
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export const StaggerContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  return <div className={className}>{children}</div>;
};

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  return (
    <AnimatedSection direction="up" className={className}>
      {children}
    </AnimatedSection>
  );
};
