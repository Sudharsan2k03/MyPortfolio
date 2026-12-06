import React from 'react';
import { aboutData } from '../data/about';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const About = () => {
  return (
    <section id="about" className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[720px] mx-auto">
        <SectionHeading title={aboutData.title} />

        <Reveal className="space-y-8">
          <p className="text-lg sm:text-xl text-fg/90 leading-relaxed">
            {aboutData.intro}
          </p>

          <article className="surface-card rounded-3xl border border-line bg-card/75 p-6 md:p-8 space-y-4">
            {aboutData.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-muted text-base md:text-lg leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </article>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
