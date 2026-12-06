import React from 'react';
import {
  FaBootstrap,
  FaGitAlt,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaPython,
  FaReact,
  FaVuejs,
} from 'react-icons/fa';
import {
  SiExpress,
  SiFrappe,
  SiMariadb,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
} from 'react-icons/si';
import { marqueeSkills, skillCategories } from '../data/skills';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const ICON_MAP = {
  react: <FaReact className="text-[#61DAFB]" />,
  reactNative: <FaReact className="text-[#38BDF8]" />,
  vue: <FaVuejs className="text-[#4FC08D]" />,
  javascript: <FaJs className="text-[#F7DF1E]" />,
  html: <FaHtml5 className="text-[#E34F26]" />,
  tailwind: <SiTailwindcss className="text-[#06B6D4]" />,
  bootstrap: <FaBootstrap className="text-[#7952B3]" />,
  node: <FaNodeJs className="text-[#339933]" />,
  express: <SiExpress className="text-fg" />,
  python: <FaPython className="text-[#3776AB]" />,
  frappe: <SiFrappe className="text-[#0089FF]" />,
  mongodb: <SiMongodb className="text-[#47A248]" />,
  mysql: <SiMysql className="text-[#4479A1]" />,
  mariadb: <SiMariadb className="text-[#003545] dark:text-[#7dd3fc]" />,
  git: <FaGitAlt className="text-[#F05032]" />,
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-line/60"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Skills"
          subtitle="A practical toolkit spanning frontend interfaces, backend APIs, databases, and version control."
        />

        {/* Infinite Marquee */}
        <div
          aria-label="Technology marquee"
          className="relative overflow-hidden rounded-2xl border border-line/80 bg-card/60 backdrop-blur-md py-4 mb-12"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-bg to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-bg to-transparent z-10" />

          <div className="flex w-max animate-marquee marquee-track">
            {[...marqueeSkills, ...marqueeSkills].map((skill, idx) => (
              <div
                key={`${skill.name}-${idx}`}
                className="flex items-center gap-2.5 px-5 py-1.5 mx-2 rounded-full border border-line/70 bg-bg/60 whitespace-nowrap"
              >
                <span className="text-lg" aria-hidden="true">
                  {ICON_MAP[skill.iconKey]}
                </span>
                <span className="text-xs sm:text-sm font-medium text-fg">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Categorized Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => (
            <Reveal
              key={category.title}
              delay={idx * 0.08}
              className="surface-card p-6 sm:p-7 flex flex-col gap-5"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-fg">
                  {category.title}
                </h3>
                <p className="text-sm text-muted mt-1">{category.description}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border border-line/80 bg-bg/70 hover:border-accent1/50 transition-colors duration-200"
                  >
                    <span className="text-xl" aria-hidden="true">
                      {ICON_MAP[skill.iconKey]}
                    </span>
                    <span className="text-sm font-medium text-fg">{skill.name}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
