import { motion, useReducedMotion } from 'framer-motion';
import { EXPERIENCES } from '../data/projects';

export default function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="section-band">
      <div className="site-container">
        <div className="experience-layout">
          <div className="section-header">
            <p className="section-kicker">04. Experience</p>
            <h2 className="section-title">Experience</h2>
            <p className="section-lead">
              Internship exposure and technical club leadership contributing to real websites and campus engineering initiatives.
            </p>
          </div>

          <ol className="timeline" style={{ listStyle: 'none', margin: 0 }}>
            {EXPERIENCES.map((exp, idx) => (
              <motion.li
                key={exp.id}
                className="timeline-item"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="timeline-marker" aria-hidden="true" />
                <article className="glass-card glass-card--interactive timeline-card">
                  <div className="timeline-top">
                    <h3 className="timeline-role">{exp.role}</h3>
                    <span className="timeline-duration">{exp.duration}</span>
                  </div>
                  <p className="timeline-org">
                    {exp.organization}
                    {exp.institution ? ` · ${exp.institution}` : ''}
                  </p>
                  <p className="timeline-description">{exp.description}</p>
                </article>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
