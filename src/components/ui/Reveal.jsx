import React from 'react';
import { motion as Motion } from 'framer-motion';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const Reveal = ({
  children,
  className = '',
  delay = 0,
  y = 24,
  duration = 0.55,
}) => {
  const { reducedMotion } = useDeviceCapabilities();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <Motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </Motion.div>
  );
};

export default Reveal;
