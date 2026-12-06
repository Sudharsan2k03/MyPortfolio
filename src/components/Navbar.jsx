import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion, useScroll, useSpring } from 'framer-motion';
import { HiOutlineMenuAlt3, HiOutlineMoon, HiOutlineSun, HiOutlineX } from 'react-icons/hi';
import { navLinks, profile } from '../data/profile';
import { useTheme } from '../context/ThemeContext';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, toggleTheme } = useTheme();
  const { reducedMotion } = useDeviceCapabilities();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <Motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-accent1 to-accent2 z-[120]"
      />

      {/* Floating Pill Navbar */}
      <header className="fixed top-0 left-0 right-0 z-[100] px-4 pt-[max(0.85rem,env(safe-area-inset-top))] pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto max-w-5xl mx-auto flex items-center justify-between gap-2 px-4 sm:px-5 py-2 rounded-full border border-line/80 bg-card/75 backdrop-blur-xl shadow-lg shadow-black/5 dark:shadow-black/30"
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="inline-flex items-center gap-2 min-h-[44px] px-2 font-display font-bold text-lg tracking-tight text-fg"
          >
            <span className="text-gradient">{profile.initials}</span>
            <span className="hidden sm:inline text-sm font-medium text-muted">
              {profile.name}
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3.5 py-2 min-h-[44px] inline-flex items-center text-sm font-medium rounded-full transition-colors duration-200 ${
                      isActive ? 'text-fg' : 'text-muted hover:text-fg'
                    }`}
                  >
                    {isActive && (
                      <Motion.span
                        layoutId={reducedMotion ? undefined : 'nav-active-pill'}
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-accent1/12 border border-accent1/25 -z-10"
                      />
                    )}
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-line/80 bg-bg/70 text-fg hover:border-accent1/50 hover:text-accent1 transition-colors duration-200"
            >
              {theme === 'dark' ? <HiOutlineSun size={20} /> : <HiOutlineMoon size={20} />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-line/80 bg-bg/70 text-fg hover:border-accent1/50 transition-colors duration-200"
            >
              {menuOpen ? <HiOutlineX size={22} /> : <HiOutlineMenuAlt3 size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <Motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[95] lg:hidden bg-bg/95 backdrop-blur-2xl flex flex-col justify-center px-6 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
          >
            <ul className="flex flex-col items-center gap-3">
              {navLinks.map(({ id, label }, idx) => {
                const isActive = activeSection === id;
                return (
                  <Motion.li
                    key={id}
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: 8 }}
                    transition={{ delay: reducedMotion ? 0 : idx * 0.04, duration: 0.25 }}
                    className="w-full max-w-xs"
                  >
                    <a
                      href={`#${id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(id);
                      }}
                      className={`flex items-center justify-center w-full px-6 py-3.5 min-h-[48px] rounded-2xl text-xl font-display font-semibold transition-colors ${
                        isActive
                          ? 'bg-accent1/15 text-accent1 border border-accent1/30'
                          : 'text-fg hover:bg-card/80'
                      }`}
                    >
                      <span>{label}</span>
                    </a>
                  </Motion.li>
                );
              })}
            </ul>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
