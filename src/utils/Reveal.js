import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const RevealWrapper = styled.div`
  opacity: ${({ visible }) => (visible ? 1 : 0)};
  transform: ${({ visible }) => (visible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.985)')};
  filter: ${({ visible }) => (visible ? 'blur(0px)' : 'blur(4px)')};
  transition:
    opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${({ delay }) => delay}ms,
    transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${({ delay }) => delay}ms,
    filter 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${({ delay }) => delay}ms;
  will-change: opacity, transform, filter;
  width: ${({ fullWidth }) => (fullWidth ? '100%' : 'auto')};
  height: ${({ fullHeight }) => (fullHeight ? '100%' : 'auto')};

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    filter: none;
    transition: none;
  }
`;

const Reveal = ({ children, delay = 0, fullWidth = false, fullHeight = false, threshold = 0.08 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <RevealWrapper ref={ref} visible={visible} delay={delay} fullWidth={fullWidth} fullHeight={fullHeight}>
      {children}
    </RevealWrapper>
  );
};

export default Reveal;

