import { motion, useReducedMotion } from 'framer-motion';
import { FaBookOpen, FaBriefcase, FaCode, FaTrophy, FaUsers } from 'react-icons/fa6';
import { ACHIEVEMENTS } from '../data/projects';

const ICON_MAP = {
  users: FaUsers,
  briefcase: FaBriefcase,
  trophy: FaTrophy,
  book: FaBookOpen,
  code: FaCode,
};

export default function Achievements() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="achievements" className="section-band section-band--alt">
      <div className="site-container">
        <div className="section-header section-header--split">
          <div>
            <p className="section-kicker">07. Activities</p>
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Achievements &amp; Activities
            </h2>
          </div>
          <p className="section-lead">
            Active involvement across student coordination, internship tasks, technical events, learning, and coding practice.
          </p>
        </div>

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconKey] || FaBookOpen;
            const useCyan = idx % 2 === 1;
            const isWide = idx < 2;

            return (
              <motion.article
                key={item.id}
                className={`glass-card glass-card--interactive achievement-card ${
                  isWide ? 'achievement-card--wide' : ''
                }`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="achievement-header">
                  <span
                    className={`icon-tile ${useCyan ? 'icon-tile--cyan' : ''}`}
                    aria-hidden="true"
                  >
                    <Icon />
                  </span>
                  <div>
                    <h3 className="achievement-title">{item.title}</h3>
                    <p className="achievement-subtitle">{item.subtitle}</p>
                  </div>
                </div>
                <p className="achievement-description">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
