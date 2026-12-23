'use client';

import React from 'react';
import {
  Briefcase,
  Cpu,
  ExternalLink,
  FileText,
  FolderGit2,
  GraduationCap,
  Laptop,
  Mail,
  MapPin,
  User,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { useOS } from '@/context/OSContext';
import shared from './AppsShared.module.css';
import styles from './AboutApp.module.css';

export function AboutApp() {
  const { openApp, aboutSection: section, setAboutSection: setSection } = useOS();
  const { identity, experience, education, socials } = PORTFOLIO_DATA;

  return (
    <div className={shared.splitApp}>
      <aside className={shared.sidebar}>
        <div>
          <div className={shared.sidebarSectionTitle}>Notes</div>
          <div className={shared.sidebarGroup}>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                section === 'overview' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => setSection('overview')}
            >
              <User size={15} />
              <span>Overview & Bio</span>
            </button>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                section === 'experience' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => setSection('experience')}
            >
              <Briefcase size={15} />
              <span>Experience</span>
            </button>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                section === 'education' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => setSection('education')}
            >
              <GraduationCap size={15} />
              <span>Education</span>
            </button>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                section === 'specs' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => setSection('specs')}
            >
              <Laptop size={15} />
              <span>About This Mac</span>
            </button>
          </div>
        </div>
      </aside>

      <div className={shared.mainPane}>
        <div className={`${shared.scrollBody} mac-scroll`}>
          {section === 'overview' && (
            <div className={styles.sectionStack}>
              <div className={`${styles.heroCard} liquid-card`}>
                <div className={styles.avatarWrap}>
                  <img
                    src={identity.avatarPath}
                    alt={identity.fullName}
                    className={styles.avatarImg}
                  />
                </div>
                <div className={styles.heroInfo}>
                  <div className={styles.badgeRow}>
                    <span className={styles.handlePill}>{identity.handle}</span>
                    {identity.availableForHire && (
                      <span className={styles.availBadge}>
                        {identity.availability}
                      </span>
                    )}
                  </div>
                  <h2 className={styles.nameHeading}>{identity.fullName}</h2>
                  <p className={styles.roleText}>{identity.role}</p>
                  <p className={styles.metaLine}>
                    <MapPin size={13} />
                    <span>
                      {identity.location} · {identity.timezone}
                    </span>
                  </p>
                </div>
              </div>

              <div className={`${styles.bioCard} liquid-card`}>
                <h3>Welcome &amp; Engineering Philosophy</h3>
                {identity.bio.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
                <div className={styles.ctaRow}>
                  <button
                    type="button"
                    className="liquid-btn liquid-btn-primary"
                    onClick={() => openApp('safari')}
                  >
                    <FolderGit2 size={14} />
                    <span>View Case Studies</span>
                  </button>
                  <button
                    type="button"
                    className="liquid-btn"
                    onClick={() => openApp('preview')}
                  >
                    <FileText size={14} />
                    <span>Resume PDF</span>
                  </button>
                  <button
                    type="button"
                    className="liquid-btn"
                    onClick={() => openApp('mail')}
                  >
                    <Mail size={14} />
                    <span>Get in Touch</span>
                  </button>
                </div>
              </div>

              <div className={styles.socialsGrid}>
                {socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`${styles.socialCard} liquid-card`}
                  >
                    <div>
                      <strong>{soc.label}</strong>
                      <span>{soc.handle}</span>
                    </div>
                    <ExternalLink size={14} />
                  </a>
                ))}
              </div>
            </div>
          )}

          {section === 'experience' && (
            <div className={styles.sectionStack}>
              <h2 className={styles.pageTitle}>Work Experience</h2>
              {experience.map((exp) => (
                <article key={exp.id} className={`${styles.expCard} liquid-card`}>
                  <div className={styles.expTop}>
                    <div>
                      <h3>{exp.role}</h3>
                      <p className={styles.companyLine}>
                        {exp.company} · {exp.type} · {exp.location}
                      </p>
                    </div>
                    <span className={styles.periodPill}>{exp.period}</span>
                  </div>
                  <p className={styles.expSummary}>{exp.summary}</p>
                  <ul className={styles.achieveList}>
                    {exp.achievements.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                  <div className={styles.stackRow}>
                    {exp.stack.map((tech) => (
                      <span key={tech} className={shared.tagChip}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {section === 'education' && (
            <div className={styles.sectionStack}>
              <h2 className={styles.pageTitle}>Education & Foundations</h2>
              {education.map((edu) => (
                <article key={edu.degree} className={`${styles.expCard} liquid-card`}>
                  <div className={styles.expTop}>
                    <div>
                      <h3>{edu.degree}</h3>
                      <p className={styles.companyLine}>{edu.institution}</p>
                    </div>
                    <span className={styles.periodPill}>{edu.period}</span>
                  </div>
                  <ul className={styles.achieveList}>
                    {edu.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {section === 'specs' && (
            <div className={styles.specsWrap}>
              <div className={`${styles.specsCard} liquid-card`}>
                <div className={styles.specsAvatar}>
                  <img
                    src={identity.avatarPath}
                    alt={identity.fullName}
                    className={styles.avatarImg}
                  />
                </div>
                <h2>{identity.fullName}</h2>
                <p className={styles.specsSub}>MacBook Pro Portfolio Edition</p>

                <div className={styles.specTable}>
                  <div className={styles.specRow}>
                    <span>Chip</span>
                    <strong>{identity.hardwareSpecs.chip}</strong>
                  </div>
                  <div className={styles.specRow}>
                    <span>Memory</span>
                    <strong>{identity.hardwareSpecs.memory}</strong>
                  </div>
                  <div className={styles.specRow}>
                    <span>Graphics</span>
                    <strong>{identity.hardwareSpecs.graphics}</strong>
                  </div>
                  <div className={styles.specRow}>
                    <span>macOS</span>
                    <strong>{identity.hardwareSpecs.os}</strong>
                  </div>
                  <div className={styles.specRow}>
                    <span>Serial</span>
                    <strong>{identity.hardwareSpecs.serial}</strong>
                  </div>
                </div>

                <div className={styles.specsButtons}>
                  <button
                    type="button"
                    className="liquid-btn liquid-btn-primary"
                    onClick={() => openApp('skills')}
                  >
                    <Cpu size={14} />
                    <span>Open Activity Monitor</span>
                  </button>
                  <button
                    type="button"
                    className="liquid-btn"
                    onClick={() => openApp('settings')}
                  >
                    <span>System Settings</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
