import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const MagneticButton = ({
  children,
  href,
  onClick,
  className = '',
  target,
  rel,
  ariaLabel,
  type = 'button',
}) => {
  const ref = useRef(null);
  const { reducedMotion } = useDeviceCapabilities();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handlePointerMove = (e) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      type={href ? undefined : type}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      whileHover={reducedMotion ? undefined : { y: -2 }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] cursor-pointer select-none ${className}`}
    >
      {children}
    </Component>
  );
};

export default MagneticButton;
