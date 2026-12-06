import React, { useRef } from 'react';
import { motion as Motion, useScroll, useSpring } from 'framer-motion';
import { experienceList } from '../data/experience';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const Experience = () => {
  const timelineRef = useRef(null);
  const { reducedMotion } = useDeviceCapabilities();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-line/60"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Experience"
          subtitle="Hands-on professional experience through internships."
        />

        <div ref={timelineRef} className="relative">
          {/* Track Line (left on mobile, centered on desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-line"
          />

          {/* Animated Progress Line */}
          <Motion.div
            aria-hidden="true"
            style={reducedMotion ? undefined : { scaleY }}
            className="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-1/2 w-[2px] origin-top bg-gradient-to-b from-accent1 to-accent2"
          />

          <div className="space-y-10 md:space-y-14">
            {experienceList.map((exp, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={exp.company}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start"
                >
                  {/* Timeline Marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 md:left-1/2 -translate-x-1/2 top-7 w-4 h-4 rounded-full bg-bg border-[3px] border-accent1 shadow-[0_0_0_4px_rgb(var(--accent1)/0.18)] z-10"
                  />

                  {/* Card */}
                  <Reveal
                    delay={idx * 0.12}
                    className={`pl-11 md:pl-0 ${
                      isLeft
                        ? 'md:col-start-1 md:pr-4'
                        : 'md:col-start-2 md:pl-4'
                    }`}
                  >
                    <article className="surface-card p-6 sm:p-8 hover:border-accent1/45 transition-colors duration-300">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-gradient">
                          {exp.company}
                        </h3>
                        <span className="text-xs font-medium px-3.5 py-1 rounded-full border border-line bg-bg/70 text-muted">
                          {exp.duration}
                        </span>
                      </div>

                      <p className="font-display text-base sm:text-lg font-semibold text-fg mb-4">
                        {exp.role}
                      </p>

                      <ul className="space-y-2.5 text-sm sm:text-[15px] text-muted leading-relaxed">
                        {exp.points.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-accent1 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
