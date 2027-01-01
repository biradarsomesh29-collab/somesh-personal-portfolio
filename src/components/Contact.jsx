import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaGithub, FaLaptopCode, FaLinkedinIn } from 'react-icons/fa6';
import { FiCheck, FiCopy, FiMail, FiSend } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { PROFILE, SOCIAL_LINKS } from '../data/socialLinks';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  leetcode: SiLeetcode,
  takeuforward: FaLaptopCode,
};

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [draftNotice, setDraftNotice] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (draftNotice) {
      setDraftNotice('');
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setDraftNotice('');
      return;
    }

    const bodyText = `Hi Somesh,\n\n${formData.message.trim()}\n\nFrom: ${formData.name.trim()} (${formData.email.trim()})`;
    const mailtoUrl = `mailto:${encodeURIComponent(PROFILE.contactEmail)}?subject=${encodeURIComponent(
      formData.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    setDraftNotice(
      'Opening your default email client with a pre-filled draft. No backend server is configured, so this form does not store or send emails directly.'
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contactEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setDraftNotice(`Copy manually: ${PROFILE.contactEmail}`);
    }
  };

  return (
    <section id="contact" className="section-band">
      <div className="site-container">
        <div className="section-header">
          <p className="section-kicker">08. Contact</p>
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="section-lead">
            I&apos;m always interested in learning, collaborating and exploring new opportunities in technology.
          </p>
        </div>

        <div className="contact-grid">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="contact-info-list">
              {SOCIAL_LINKS.map((profile) => {
                const Icon = ICON_MAP[profile.iconKey];
                return (
                  <a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card glass-card--interactive contact-link-card"
                  >
                    <span className="icon-tile" aria-hidden="true">
                      {Icon ? <Icon /> : null}
                    </span>
                    <div>
                      <p className="contact-link-label">{profile.title}</p>
                      <p className="contact-link-value">{profile.displayUrl}</p>
                    </div>
                  </a>
                );
              })}

              <div className="glass-card contact-link-card" style={{ justifyContent: 'space-between' }}>
                <a
                  href={`mailto:${PROFILE.contactEmail}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: 0 }}
                >
                  <span className="icon-tile icon-tile--cyan" aria-hidden="true">
                    <FiMail />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <p className="contact-link-label">Email</p>
                    <p className="contact-link-value">{PROFILE.contactEmail}</p>
                  </div>
                </a>
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="contact-note" role="note">
              Submitting this form opens your default email client addressed to{' '}
              <code>{PROFILE.contactEmail}</code>. No backend server is configured.
            </div>
          </motion.div>

          <motion.form
            className="glass-card contact-form-card"
            onSubmit={handleSubmit}
            noValidate
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="form-grid-row">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="form-input"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject" className="form-label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className="form-input"
                placeholder="Internship inquiry, collaboration, or project question"
                value={formData.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <p className="form-error">{errors.subject}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="form-textarea"
                placeholder="Share a brief note about your opportunity or project..."
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <p className="form-error">{errors.message}</p>}
            </div>

            <div className="form-actions-row">
              <button type="submit" className="btn-primary">
                <FiSend aria-hidden="true" />
                <span>Send Message</span>
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setFormData(INITIAL_FORM);
                  setErrors({});
                  setDraftNotice('');
                }}
              >
                Clear
              </button>
            </div>

            {draftNotice && (
              <div className="form-feedback" role="status">
                {draftNotice}
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
