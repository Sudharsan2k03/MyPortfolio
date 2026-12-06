import React from 'react';
import { FaGraduationCap, FaTrophy } from 'react-icons/fa';
import { educationList } from '../data/education';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const Education = () => {
  return (
    <section
      id="education"
      className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-line/60"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Education"
          subtitle="Academic background and achievements."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationList.map((edu, idx) => (
            <Reveal key={edu.degree} delay={idx * 0.1}>
              <article className="surface-card h-full p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-accent1/45 transition-colors duration-300">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-accent1/12 text-accent1 border border-accent1/20 shrink-0">
                      <FaGraduationCap size={20} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-accent1/10 text-accent1 border border-accent1/20">
                      {edu.duration}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-gradient mb-2">
                    {edu.degree}
                  </h3>
                  <p className="text-base sm:text-lg font-medium text-fg">
                    {edu.institution}
                  </p>
                </div>

                {edu.achievement && (
                  <div className="pt-4 border-t border-line/70 flex items-start gap-3">
                    <FaTrophy
                      className="text-amber-500 mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-muted leading-relaxed">
                      {edu.achievement}
                    </p>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
