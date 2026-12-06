import React from 'react';
import { FaArrowUp } from 'react-icons/fa';
import { profile } from '../data/profile';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

const Footer = () => {
  const { reducedMotion } = useDeviceCapabilities();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="w-full border-t border-line/70 py-8 px-4 sm:px-6 lg:px-10 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border border-line bg-card/70 text-fg hover:border-accent1/50 hover:text-accent1 transition-colors duration-200"
        >
          <span>Back to top</span>
          <FaArrowUp className="text-xs" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
