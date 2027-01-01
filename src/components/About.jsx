import { motion, useReducedMotion } from 'framer-motion';
import { FiUser } from 'react-icons/fi';
import { PROFILE } from '../data/socialLinks';

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="section-band section-band--alt">
      <div className="site-container">
        <div className="section-header">
          <p className="section-kicker">01. About Me</p>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-editorial-grid">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="about-statement">{PROFILE.aboutStatement}</p>
            <p className="about-copy">{PROFILE.aboutParagraph}</p>
          </motion.div>

          <motion.aside
            className="glass-card glass-card--interactive profile-info-card"
            aria-label="Profile Information"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="profile-info-header">
              <span className="icon-tile icon-tile--cyan" aria-hidden="true">
                <FiUser />
              </span>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700 }}>
                  Profile Snapshot
                </h3>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Academic &amp; Engineering Overview
                </p>
              </div>
            </div>

            <ul className="profile-info-list">
              {PROFILE.profileCard.map((row) => (
                <li key={row.label} className="profile-info-row">
                  <span className="profile-info-label">{row.label}</span>
                  <span className="profile-info-value">{row.value}</span>
                </li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
