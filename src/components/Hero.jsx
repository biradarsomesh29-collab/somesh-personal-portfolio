import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaGithub, FaLaptopCode, FaLinkedinIn } from 'react-icons/fa6';
import { FiArrowRight, FiDownload, FiUser } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { PROFILE, SOCIAL_LINKS } from '../data/socialLinks';

const SOCIAL_ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  leetcode: SiLeetcode,
  takeuforward: FaLaptopCode,
};

function downloadResumeDraft() {
  const resumeHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Somesh Biradar — Resume Summary</title>
  <style>
    body { font-family: Arial, sans-serif; color: #0f172a; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
    h1 { margin-bottom: 4px; font-size: 28px; }
    h2 { margin-top: 24px; font-size: 16px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; text-transform: uppercase; letter-spacing: 0.04em; color: #1d4ed8; }
    .meta { color: #475569; margin: 0 0 8px; }
    ul { margin: 8px 0; padding-left: 20px; }
    li { margin-bottom: 6px; }
    a { color: #2563eb; text-decoration: none; }
    .note { margin-top: 28px; padding: 12px; background: #eff6ff; border: 1px solid #bfdbfe; font-size: 12px; color: #1e3a8a; }
  </style>
</head>
<body>
  <h1>Somesh Biradar</h1>
  <p class="meta">Information Technology Student | Aspiring Software Developer</p>
  <p class="meta">
    Email: <a href="mailto:biradarsomesh29@gmail.com">biradarsomesh29@gmail.com</a> |
    GitHub: <a href="https://github.com/biradarsomesh29-collab">github.com/biradarsomesh29-collab</a> |
    LinkedIn: <a href="https://www.linkedin.com/in/somesh-biradar-017339395/">linkedin.com/in/somesh-biradar-017339395</a> |
    LeetCode: <a href="https://leetcode.com/u/Somesh_8/">leetcode.com/u/Somesh_8</a> |
    takeUforward: <a href="https://takeuforward.org/profile/somesh_biradar">takeuforward.org/profile/somesh_biradar</a>
  </p>

  <h2>Summary</h2>
  <p>I am an Information Technology engineering student with a minor in Cyber Security. I am interested in software development, web technologies, problem-solving and emerging technologies.</p>

  <h2>Education</h2>
  <p><strong>Information Technology Engineering</strong> (Minor: Cyber Security)<br />GHRCEM Pune &mdash; Currently in 6th Semester | CGPA: 9.29</p>

  <h2>Experience</h2>
  <ul>
    <li><strong>AI Web Developer Intern</strong>, InAmigos Foundation (December 2026 &ndash; Present)<br />Working on website development, website improvement analysis and AI-powered website creation tasks.</li>
    <li><strong>Technical Coordinator</strong>, Computer Society of India (CSI), GHRCEM Pune<br />Participating in technical club activities, coordinating student initiatives and contributing to technical community activities.</li>
  </ul>

  <h2>Technical Skills</h2>
  <ul>
    <li><strong>Programming Languages:</strong> Java, C++, JavaScript</li>
    <li><strong>Frontend Development:</strong> HTML5, CSS3, React.js, Next.js</li>
    <li><strong>Database:</strong> SQL</li>
    <li><strong>Tools and Technologies:</strong> Git, GitHub, VS Code</li>
  </ul>

  <h2>Projects</h2>
  <ul>
    <li><strong>Hospital Management System</strong> (Frontend Project) &mdash; A hospital management web application designed to provide an organized interface for managing hospital-related information and operations.</li>
    <li><strong>NGO Awareness Website</strong> (Frontend Project) &mdash; A responsive NGO awareness website developed to showcase social initiatives, organizational information, ongoing projects and volunteer opportunities.</li>
    <li><strong>ExpenseHub</strong> (Full-Stack Project) &mdash; A personal expense tracking and reporting web application featuring user authentication, spending overview dashboard, category breakdowns, and monthly spending charts.</li>
    <li><strong>Smart Gallery</strong> (Upcoming Project) &mdash; An upcoming intelligent photo organization and memory management platform designed to organize photos based on location, date and special events.</li>
  </ul>

  <p class="note">Printable resume summary generated from portfolio data. Replace with your final formatted PDF resume before sharing publicly.</p>
</body>
</html>`;

  const blob = new Blob([resumeHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Somesh_Biradar_Resume.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const roles = PROFILE.typingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(prefersReducedMotion ? roles[0].length : 0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      return undefined;
    }

    const currentRole = roles[roleIndex];
    let timeoutId;

    if (!isDeleting && charCount < currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, 72);
    } else if (!isDeleting && charCount === currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1700);
    } else if (isDeleting && charCount > 0) {
      timeoutId = window.setTimeout(() => {
        setCharCount((prev) => prev - 1);
      }, 42);
    } else {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 240);
    }

    return () => window.clearTimeout(timeoutId);
  }, [charCount, isDeleting, prefersReducedMotion, roleIndex, roles]);

  const displayedRole = prefersReducedMotion ? roles[0] : roles[roleIndex].slice(0, charCount);

  return (
    <section id="home" className="hero-section">
      <div className="site-container">
        <div className="hero-grid">
          <motion.div
            className="hero-content"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="hero-eyebrow">{PROFILE.subtitle}</p>
            <h1 className="hero-title">
              Hi, I&apos;m <span className="hero-title-accent">Somesh Biradar</span>
            </h1>

            <p className="hero-typing-line" aria-live="polite">
              <span>{displayedRole}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </p>

            <p className="hero-description">{PROFILE.introduction}</p>

            <div className="hero-cta-row">
              <a href="#projects" className="btn-primary">
                <span>View My Projects</span>
                <FiArrowRight aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn-subtle"
                onClick={downloadResumeDraft}
                title="Downloads a printable HTML resume summary based on your portfolio details"
              >
                <FiDownload aria-hidden="true" />
                <span>Download Resume</span>
              </button>
              <a href="#contact" className="btn-secondary">
                Contact Me
              </a>
            </div>

            <div className="hero-social-row" aria-label="Coding and social profiles">
              {SOCIAL_LINKS.map((link) => {
                const Icon = SOCIAL_ICON_MAP[link.iconKey];
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={`${PROFILE.fullName} on ${link.title}`}
                  >
                    {Icon ? <Icon size={17} aria-hidden="true" /> : null}
                    <span>{link.title}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="hero-portrait-frame"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {portraitFailed ? (
              <div className="project-media-fallback">
                <FiUser size={56} aria-hidden="true" />
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    color: 'var(--text-primary)',
                  }}
                >
                  {PROFILE.fullName}
                </span>
              </div>
            ) : (
              <>
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                />
                <div className="hero-portrait-scrim" aria-hidden="true" />
              </>
            )}
          </motion.div>
        </div>

        <div className="hero-facts-row">
          {PROFILE.facts.map((fact) => (
            <div key={fact.label}>
              <p className="hero-fact-label">{fact.label}</p>
              <p className="hero-fact-value">{fact.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
