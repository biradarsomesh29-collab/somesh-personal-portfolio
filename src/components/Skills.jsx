import { motion, useReducedMotion } from 'framer-motion';
import {
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJs,
  FaReact,
} from 'react-icons/fa6';
import { SiCplusplus, SiNextdotjs } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { SKILL_GROUPS } from '../data/skills';

const SKILL_ICON_MAP = {
  java: FaJava,
  cpp: SiCplusplus,
  javascript: FaJs,
  html5: FaHtml5,
  css3: FaCss3Alt,
  react: FaReact,
  nextjs: SiNextdotjs,
  sql: FaDatabase,
  git: FaGitAlt,
  github: FaGithub,
  vscode: VscVscode,
};

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="section-band">
      <div className="site-container">
        <div className="section-header section-header--split">
          <div>
            <p className="section-kicker">02. Technical Skills</p>
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Technical Skills
            </h2>
          </div>
          <p className="section-lead">
            Programming languages, frontend technologies, database fundamentals, and developer tools I work with regularly.
          </p>
        </div>

        <div className="skills-matrix">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.category}
              className="skills-matrix-row"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="skills-matrix-meta">
                <h3 className="skills-matrix-title">{group.category}</h3>
                <span className="skills-matrix-count">
                  {String(group.items.length).padStart(2, '0')}{' '}
                  {group.items.length === 1 ? 'skill' : 'skills'}
                </span>
              </div>

              <div className="skills-row-tiles">
                {group.items.map((skill) => {
                  const Icon = SKILL_ICON_MAP[skill.iconKey];
                  return (
                    <div key={skill.name} className="skill-tile">
                      <span className="skill-icon" aria-hidden="true">
                        {Icon ? <Icon /> : null}
                      </span>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
