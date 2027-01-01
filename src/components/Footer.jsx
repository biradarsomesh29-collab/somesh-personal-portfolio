import { FaGithub, FaLaptopCode, FaLinkedinIn } from 'react-icons/fa6';
import { FiArrowUp } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { PROFILE, SOCIAL_LINKS } from '../data/socialLinks';

const ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  leetcode: SiLeetcode,
  takeuforward: FaLaptopCode,
};

export default function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <div>
          <p className="footer-credit">Designed &amp; Developed by Somesh Biradar</p>
          <p className="footer-copyright">
            &copy; {year} {PROFILE.fullName}. All rights reserved.
          </p>
        </div>

        <div className="footer-actions">
          <div className="footer-socials" aria-label="Footer social links">
            {SOCIAL_LINKS.map((link) => {
              const Icon = ICON_MAP[link.iconKey];
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label={`${PROFILE.fullName} on ${link.title}`}
                >
                  {Icon ? <Icon size={17} aria-hidden="true" /> : null}
                </a>
              );
            })}
          </div>

          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
          >
            <FiArrowUp size={15} aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
