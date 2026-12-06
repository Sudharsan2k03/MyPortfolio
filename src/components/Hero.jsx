import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { TypeAnimation } from 'react-type-animation';
import { FaArrowRight, FaFileDownload } from 'react-icons/fa';
import { profile } from '../data/profile';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import MagneticButton from './ui/MagneticButton';

const Hero = () => {
  const containerRef = useRef(null);
  const { reducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[100dvh] w-full flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      {/* Lightweight CSS-only decorative gradient blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center -z-10"
      >
        <div
          className={`w-[280px] h-[280px] sm:w-[440px] sm:h-[440px] rounded-full bg-gradient-to-tr from-accent1/25 via-accent2/20 to-accent1/10 blur-[80px] sm:blur-[110px] ${
            reducedMotion ? 'hidden' : 'animate-blob-drift'
          }`}
        />
      </div>

      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center">
        <h1 className="hero-stagger font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-5">
          <span className="text-gradient">{profile.name}</span>
        </h1>

        <div className="hero-stagger font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-fg/90 min-h-[2.25rem] sm:min-h-[2.75rem] mb-5">
          {reducedMotion ? (
            <span>{profile.headline}</span>
          ) : (
            <TypeAnimation
              sequence={profile.roles}
              wrapper="span"
              cursor={true}
              repeat={Infinity}
              className="inline-block text-gradient"
            />
          )}
        </div>

        <p className="hero-stagger text-muted text-base sm:text-lg max-w-xl leading-relaxed mb-9">
          {profile.valueProp}
        </p>

        <div className="hero-stagger flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <MagneticButton
            href="#projects"
            onClick={scrollToProjects}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full font-medium text-white bg-gradient-to-r from-[#2563eb] to-[#7c3aed] shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transition-shadow duration-300 gap-2.5"
          >
            <span>View Projects</span>
            <FaArrowRight className="text-sm" aria-hidden="true" />
          </MagneticButton>

          <MagneticButton
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full font-medium text-fg border border-line bg-card/70 hover:border-accent1/60 hover:bg-card transition-colors duration-300 gap-2.5"
          >
            <FaFileDownload className="text-sm text-accent1" aria-hidden="true" />
            <span>Download Resume</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

export default Hero;
