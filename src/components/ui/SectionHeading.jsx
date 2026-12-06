import React from 'react';
import Reveal from './Reveal';

const SectionHeading = ({ title, subtitle, align = 'left' }) => {
  const alignment =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <Reveal className={`flex flex-col gap-3 mb-12 md:mb-14 max-w-2xl ${alignment}`}>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-fg leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted text-base sm:text-lg leading-relaxed">{subtitle}</p>
      )}
    </Reveal>
  );
};

export default SectionHeading;
