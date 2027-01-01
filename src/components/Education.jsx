import { motion, useReducedMotion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa6';
import { EDUCATION } from '../data/projects';

export default function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="section-band section-band--alt">
      <div className="site-container">
        <div className="section-header section-header--center">
          <p className="section-kicker">05. Education</p>
          <h2 className="section-title">Education</h2>
          <p className="section-lead">
            Academic foundation pairing Information Technology engineering with a specialized minor in Cyber Security.
          </p>
        </div>

        {EDUCATION.map((edu) => (
          <motion.article
            key={edu.degree}
            className="glass-card glass-card--interactive education-feature-card"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="education-feature-top">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }}>
                <span className="icon-tile" style={{ width: '3.25rem', height: '3.25rem', fontSize: '1.45rem' }} aria-hidden="true">
                  <FaGraduationCap />
                </span>
                <div>
                  <h3 className="education-degree-title">{edu.degree}</h3>
                  <p className="education-institution">{edu.institution}</p>
                </div>
              </div>
              <span className="timeline-duration">{edu.currentSemester}</span>
            </div>

            <p className="education-summary">{edu.summary}</p>

            <div className="education-meta-grid">
              <div>
                <p className="education-meta-label">Degree</p>
                <p className="education-meta-value">{edu.degree}</p>
              </div>
              <div>
                <p className="education-meta-label">Minor</p>
                <p className="education-meta-value">{edu.minor}</p>
              </div>
              <div>
                <p className="education-meta-label">Current Semester</p>
                <p className="education-meta-value">{edu.currentSemester}</p>
              </div>
              <div>
                <p className="education-meta-label">CGPA</p>
                <p className="education-meta-value" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {edu.cgpa}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
