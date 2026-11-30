import { useState, useMemo, useEffect } from "react";
import { projects, categories } from "../data/projectsData";
import "./Projects.css";

const STORAGE_KEY = "portfolio_project_live_urls";

function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");

  // Load configured live URLs from localStorage
  const [liveUrls, setLiveUrls] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Modal State for URL configuration
  const [modalOpen, setModalOpen] = useState(false);
  const [targetProject, setTargetProject] = useState(null);
  const [inputUrl, setInputUrl] = useState("");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter(
      (p) =>
        p.category === activeCategory || p.secondaryCategory === activeCategory
    );
  }, [activeCategory]);

  const openConfigModal = (project) => {
    setTargetProject(project);
    setInputUrl(liveUrls[project.title] || project.liveUrl || "");
    setModalOpen(true);
  };

  const handleSaveUrl = (e) => {
    e.preventDefault();
    if (!targetProject) return;

    const trimmed = inputUrl.trim();
    const updated = {
      ...liveUrls,
      [targetProject.title]: trimmed,
    };

    setLiveUrls(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.error("Could not save to localStorage", err);
    }

    setModalOpen(false);
    setTargetProject(null);
    setInputUrl("");
  };

  const handleRemoveUrl = () => {
    if (!targetProject) return;
    const updated = { ...liveUrls };
    delete updated[targetProject.title];
    setLiveUrls(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
    setModalOpen(false);
  };

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && modalOpen) {
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        {/* Section Heading */}
        <div className="projects-heading">
          <span className="section-tag">MY WORK</span>
          <h2 className="section-title">
            Featured <strong>Projects</strong>
          </h2>
          <p className="section-desc">
            A selection of projects where I apply programming, machine learning,
            deep learning, and AI concepts to build practical solutions.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="projects-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`project-tab-btn ${
                activeCategory === cat.id ? "active" : ""
              }`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid" key={activeCategory}>
          {filteredProjects.map((project, index) => {
            const isPowerBI =
              project.title.toLowerCase().includes("powerbi") ||
              project.technologies.some((t) => t.toLowerCase().includes("power bi"));

            const configuredUrl = !isPowerBI ? (liveUrls[project.title] || project.liveUrl) : null;
            const hasLiveUrl = !!configuredUrl;

            return (
              <article
                className="project-card glass-box"
                key={project.title}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="project-top">
                  <span className="project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-icon-link"
                    aria-label="View on GitHub"
                  >
                    ↗
                  </a>
                </div>

                <div className="project-content">
                  <h3 className="project-title">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      {project.title}
                    </a>
                  </h3>

                  <p className="project-desc">{project.description}</p>
                </div>

                <div className="project-technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card Action Buttons: View on GitHub & Configurable View Live (Excluded for Power BI) */}
                <div className="project-footer">
                  <div className="footer-status-row">
                    <span className="project-status">
                      <i className="status-dot-inner"></i>
                      Project
                    </span>
                    {!isPowerBI && hasLiveUrl && (
                      <span className="live-deployed-badge">
                        <span className="live-dot-beacon"></span>
                        Deployed
                      </span>
                    )}
                  </div>

                  <div className={`project-actions-row ${isPowerBI ? "single-action" : ""}`}>
                    {/* View on GitHub Button */}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-github-action shine-effect"
                    >
                      <span>View on GitHub</span>
                      <span className="btn-arrow-motion">↗</span>
                    </a>

                    {/* View Live / Secure Locked Live Button - Power BI dashboards NEVER have live option */}
                    {!isPowerBI && (
                      hasLiveUrl ? (
                        <a
                          href={configuredUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-live-action active shine-effect"
                          title={`View live demo of ${project.title}`}
                          onClick={(e) => {
                            if (e.altKey) {
                              e.preventDefault();
                              openConfigModal(project);
                            }
                          }}
                        >
                          <span className="live-globe">🌐</span>
                          <span>View Live</span>
                          <span className="btn-arrow-motion">↗</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="btn-live-action configure shine-effect"
                          onClick={() => openConfigModal(project)}
                          title="Configure and lock live demo URL"
                        >
                          <span className="live-globe">🌐</span>
                          <span>View Live</span>
                          <span className="config-lock-icon">🔒</span>
                        </button>
                      )
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Configurable Live URL Modal Popup (Secure & Locked) */}
      {modalOpen && (
        <div className="url-modal-overlay" onClick={() => setModalOpen(false)}>
          <div
            className="url-modal-box glass-box shine-effect"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="modal-header">
              <div className="modal-title-wrap">
                <span className="modal-icon">🌐</span>
                <div>
                  <h3>Configure Live Demo URL</h3>
                  <p className="modal-project-name">{targetProject?.title}</p>
                </div>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalOpen(false)}
                aria-label="Close dialog"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveUrl} className="modal-form">
              <label htmlFor="live-url-input" className="modal-label">
                Enter your live deployed application URL:
              </label>

              <div className="modal-input-wrap">
                <input
                  id="live-url-input"
                  type="url"
                  required
                  placeholder="https://your-deployed-app.vercel.app"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  autoFocus
                />
              </div>

              <div className="modal-security-badge">
                <span className="security-icon">🔒</span>
                <span>
                  <strong>Locked &amp; Tamper-Proof:</strong> Once saved, this URL
                  is locked permanently and visitors cannot edit or remove it.
                </span>
              </div>

              <div className="modal-actions">
                {liveUrls[targetProject?.title] && (
                  <button
                    type="button"
                    className="modal-btn-remove"
                    onClick={handleRemoveUrl}
                  >
                    Remove URL
                  </button>
                )}

                <button
                  type="button"
                  className="modal-btn-cancel"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="modal-btn-save">
                  Save &amp; Lock URL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
