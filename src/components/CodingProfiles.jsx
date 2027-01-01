import { motion, useReducedMotion } from 'framer-motion';
import { FaGithub, FaLaptopCode, FaLinkedinIn } from 'react-icons/fa6';
import { FiExternalLink } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { SOCIAL_LINKS } from '../data/socialLinks';

const PROFILE_ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  leetcode: SiLeetcode,
  takeuforward: FaLaptopCode,
};

export default function CodingProfiles() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="profiles" className="section-band">
      <div className="site-container">
        <div className="section-header section-header--center">
          <p className="section-kicker">06. Coding Profiles</p>
          <h2 className="section-title">Find Me Online</h2>
          <p className="section-lead">
            Explore my repositories, connect professionally, or follow my problem-solving practice across developer platforms.
          </p>
        </div>

        <div className="profiles-grid">
          {SOCIAL_LINKS.map((profile, idx) => {
            const Icon = PROFILE_ICON_MAP[profile.iconKey];
            return (
              <motion.article
                key={profile.id}
                className="glass-card glass-card--interactive profile-card"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="profile-card-top">
                  <span className="profile-card-icon" aria-hidden="true">
                    {Icon ? <Icon /> : null}
                  </span>
                  <FiExternalLink size={18} style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                </div>

                <div>
                  <h3 className="profile-card-title">{profile.title}</h3>
                  <p className="profile-card-handle">{profile.displayUrl}</p>
                </div>

                <p className="profile-card-description">{profile.description}</p>

                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={idx === 0 ? 'btn-primary btn-sm btn-block' : 'btn-secondary btn-sm btn-block'}
                >
                  <span>{profile.buttonLabel}</span>
                  <FiExternalLink size={14} aria-hidden="true" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
