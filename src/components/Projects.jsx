import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa6';
import {
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiExternalLink,
  FiInfo,
  FiLayers,
  FiX,
} from 'react-icons/fi';
import { PROJECTS } from '../data/projects';

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedImages, setFailedImages] = useState({});

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setActiveSlide(0);
  };

  useEffect(() => {
    if (!selectedProject) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      } else if (event.key === 'ArrowRight' && selectedProject.gallery?.length > 1) {
        setActiveSlide((prev) => (prev + 1) % selectedProject.gallery.length);
      } else if (event.key === 'ArrowLeft' && selectedProject.gallery?.length > 1) {
        setActiveSlide(
          (prev) => (prev - 1 + selectedProject.gallery.length) % selectedProject.gallery.length
        );
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const handleImageError = (key) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const modalGallery = selectedProject?.gallery?.length
    ? selectedProject.gallery
    : selectedProject
      ? [
          {
            src: selectedProject.thumbnail,
            alt: selectedProject.thumbnailAlt,
            caption: selectedProject.name,
          },
        ]
      : [];

  const currentSlide = modalGallery[activeSlide] || modalGallery[0];

  return (
    <section id="projects" className="section-band section-band--alt">
      <div className="site-container">
        <div className="section-header section-header--split">
          <div>
            <p className="section-kicker">03. Featured Projects</p>
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Featured Projects
            </h2>
          </div>
          <p className="section-lead">
            Web applications, frontend projects, and upcoming concepts clearly labeled by status. Click any preview to inspect screenshots.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) => {
            const hasFailed = Boolean(failedImages[project.thumbnail]);
            const screenshotCount = project.gallery?.length || 1;
            return (
              <motion.article
                key={project.id}
                className={`glass-card glass-card--interactive project-card ${
                  project.isUpcoming ? 'project-card--upcoming' : ''
                }`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  type="button"
                  className="project-media-btn"
                  onClick={() => openProjectModal(project)}
                  aria-label={`Preview ${project.name}`}
                >
                  {hasFailed ? (
                    <div className="project-media-fallback">
                      <FiLayers size={34} aria-hidden="true" />
                      <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                        {project.name}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={project.thumbnail}
                      alt={project.thumbnailAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.thumbnail)}
                    />
                  )}
                  <div className="project-media-scrim" aria-hidden="true">
                    <span className="project-preview-hint">
                      {screenshotCount > 1
                        ? `View ${screenshotCount} Screenshots`
                        : 'View Details'}
                    </span>
                  </div>
                </button>

                <div className="project-body">
                  <div className="project-status-row">
                    <span
                      className={`project-status-badge ${
                        project.isUpcoming
                          ? 'project-status-badge--upcoming'
                          : 'project-status-badge--frontend'
                      }`}
                    >
                      {project.isUpcoming ? (
                        <FiClock size={12} aria-hidden="true" />
                      ) : (
                        <FiLayers size={12} aria-hidden="true" />
                      )}
                      <span>{project.status}</span>
                    </span>
                    <span className="project-index">
                      {screenshotCount > 1 ? `${screenshotCount} screens · ` : ''}
                      {project.index}
                    </span>
                  </div>

                  <p className="project-category">{project.category}</p>
                  <h3 className="project-title">{project.name}</h3>
                  <p className="project-description">{project.description}</p>

                  <p className="project-tech">{project.technologies.join(' · ')}</p>

                  <div className="project-actions">
                    {project.isUpcoming ? (
                      <div className="project-upcoming-note">
                        <FiInfo size={15} aria-hidden="true" />
                        <span>Upcoming concept &mdash; links pending release</span>
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="btn-secondary btn-sm"
                          onClick={() => openProjectModal(project)}
                        >
                          <FaGithub size={15} aria-hidden="true" />
                          <span>GitHub</span>
                        </button>
                        <button
                          type="button"
                          className="btn-primary btn-sm"
                          onClick={() => openProjectModal(project)}
                        >
                          <FiExternalLink size={15} aria-hidden="true" />
                          <span>Live Demo</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && currentSlide && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="modal-panel"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="modal-media">
                {failedImages[currentSlide.src] ? (
                  <div className="project-media-fallback">
                    <FiLayers size={42} aria-hidden="true" />
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                      {selectedProject.name}
                    </span>
                  </div>
                ) : (
                  <img
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(currentSlide.src)}
                  />
                )}

                {modalGallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="modal-nav-btn modal-nav-btn--prev"
                      aria-label="Previous screenshot"
                      onClick={() =>
                        setActiveSlide(
                          (prev) => (prev - 1 + modalGallery.length) % modalGallery.length
                        )
                      }
                    >
                      <FiChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      className="modal-nav-btn modal-nav-btn--next"
                      aria-label="Next screenshot"
                      onClick={() =>
                        setActiveSlide((prev) => (prev + 1) % modalGallery.length)
                      }
                    >
                      <FiChevronRight size={20} />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  className="modal-close"
                  aria-label="Close project preview"
                  onClick={() => setSelectedProject(null)}
                >
                  <FiX size={20} />
                </button>
              </div>

              {modalGallery.length > 1 && (
                <div className="modal-tabs" role="tablist" aria-label="Project screenshots">
                  {modalGallery.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSlide}
                      className={`modal-tab-btn ${
                        idx === activeSlide ? 'modal-tab-btn--active' : ''
                      }`}
                      onClick={() => setActiveSlide(idx)}
                    >
                      {slide.caption}
                    </button>
                  ))}
                </div>
              )}

              <div className="modal-content">
                <div className="project-status-row" style={{ justifyContent: 'flex-start' }}>
                  <span
                    className={`project-status-badge ${
                      selectedProject.isUpcoming
                        ? 'project-status-badge--upcoming'
                        : 'project-status-badge--frontend'
                    }`}
                  >
                    {selectedProject.isUpcoming ? (
                      <FiClock size={12} aria-hidden="true" />
                    ) : (
                      <FiLayers size={12} aria-hidden="true" />
                    )}
                    <span>{selectedProject.status}</span>
                  </span>
                  <span className="project-index">{selectedProject.category}</span>
                </div>

                <h3
                  id="project-modal-title"
                  style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.25rem 0 0.75rem' }}
                >
                  {selectedProject.name}
                </h3>
                <p style={{ color: '#e2e8f0', margin: '0 0 0.85rem', lineHeight: 1.7 }}>
                  {selectedProject.description}
                </p>
                <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.25rem', lineHeight: 1.7 }}>
                  {selectedProject.details}
                </p>
                <p className="project-tech" style={{ marginBottom: '1.25rem' }}>
                  {selectedProject.technologies.join(' · ')}
                </p>
                <div className="contact-note" style={{ marginTop: 0, marginBottom: '1.25rem' }}>
                  {selectedProject.isUpcoming ? (
                    <>
                      Smart Gallery is an <strong>upcoming project</strong> currently in planning. No repository or live demo link is published yet.
                    </>
                  ) : (
                    <>
                      Repository and live demo links are placeholders. Add the real URLs in{' '}
                      <code>src/data/projects.js</code> once published.
                    </>
                  )}
                </div>
                <button
                  type="button"
                  className="btn-secondary btn-sm"
                  onClick={() => setSelectedProject(null)}
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
