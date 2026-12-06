import React from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { projectsList } from '../data/projects';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import Tilt from './ui/Tilt';

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-line/60"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Projects"
          subtitle="Featured full-stack web and mobile applications I've built."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {projectsList.map((project, idx) => (
            <Reveal key={project.title} delay={idx * 0.1} className="h-full">
              <Tilt className="h-full">
                <article className="surface-card h-full flex flex-col p-6 group hover:-translate-y-1 hover:border-accent1/45 transition-all duration-300">
                  <h3 className="font-display text-xl font-bold text-fg group-hover:text-accent1 transition-colors duration-200 mb-4">
                    {project.title}
                  </h3>

                  <ul className="space-y-2.5 text-sm text-muted leading-relaxed mb-6 flex-1">
                    {project.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-accent1 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Chips */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-accent1/10 text-accent1 border border-accent1/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-4 border-t border-line/70 mt-auto">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-[#2563eb] to-[#7c3aed] hover:opacity-95 transition-opacity shadow-md shadow-blue-600/20"
                    >
                      <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-fg border border-line bg-bg/70 hover:border-accent1/50 transition-colors"
                    >
                      <FaGithub className="text-base" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
