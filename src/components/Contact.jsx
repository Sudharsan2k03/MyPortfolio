import React from 'react';
import {
  FaEnvelope,
  FaFileDownload,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from 'react-icons/fa';
import { profile } from '../data/profile';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import MagneticButton from './ui/MagneticButton';

const SOCIAL_ICONS = {
  email: <FaEnvelope size={24} />,
  github: <FaGithub size={24} />,
  linkedin: <FaLinkedin size={24} />,
  whatsapp: <FaWhatsapp size={24} />,
  instagram: <FaInstagram size={24} />,
};

const SOCIAL_HOVER = {
  email: 'hover:text-rose-500 hover:border-rose-500/40',
  github: 'hover:text-fg hover:border-fg/40',
  linkedin: 'hover:text-blue-500 hover:border-blue-500/40',
  whatsapp: 'hover:text-emerald-500 hover:border-emerald-500/40',
  instagram: 'hover:text-pink-500 hover:border-pink-500/40',
};

const Contact = () => {
  return (
    <section
      id="contact"
      className="w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-line/60"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Contact"
          subtitle="Let's connect and create something meaningful together."
          align="center"
        />

        <Reveal className="surface-card max-w-2xl mx-auto p-6 sm:p-10 flex flex-col items-center gap-8">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {profile.socialLinks.map((item) => {
              const isMail = item.id === 'email';
              return (
                <MagneticButton
                  key={item.id}
                  href={item.href}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noopener noreferrer'}
                  ariaLabel={item.label}
                  className={`w-14 h-14 rounded-2xl border border-line bg-bg/70 text-muted transition-colors duration-200 ${SOCIAL_HOVER[item.id]}`}
                >
                  <span aria-hidden="true">{SOCIAL_ICONS[item.id]}</span>
                </MagneticButton>
              );
            })}
          </div>

          <MagneticButton
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-full font-medium text-white bg-gradient-to-r from-[#2563eb] to-[#7c3aed] shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transition-shadow duration-300 gap-2.5"
          >
            <FaFileDownload className="text-sm" aria-hidden="true" />
            <span>Download Resume</span>
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
