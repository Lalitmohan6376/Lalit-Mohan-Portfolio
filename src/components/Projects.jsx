import { useState, useMemo, useEffect } from "react";
import { projects, categories } from "../data/projectsData";
import "./Projects.css";

const GITHUB_REPOS_API =
  "https://api.github.com/users/Lalitmohan6376/repos?per_page=100";

function isValidHttpUrl(url) {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  return trimmed.startsWith("https://") || trimmed.startsWith("http://");
}

function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [githubHomepages, setGithubHomepages] = useState({});

  // Sync admin-controlled live URLs directly from GitHub repository "Website" metadata.
  // Only the GitHub repo owner (admin) can set or modify a repository's homepage URL.
  useEffect(() => {
    const controller = new AbortController();

    async function fetchRepoHomepages() {
      try {
        const res = await fetch(GITHUB_REPOS_API, { signal: controller.signal });
        if (!res.ok) return;
        const repos = await res.json();
        if (!Array.isArray(repos)) return;

        const map = {};
        for (const repo of repos) {
          if (repo?.name && isValidHttpUrl(repo.homepage)) {
            map[repo.name.toLowerCase()] = repo.homepage.trim();
          }
        }
        setGithubHomepages(map);
      } catch {
        // Fallback silently to static liveUrl entries in projectsData.js
      }
    }

    fetchRepoHomepages();
    return () => controller.abort();
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter(
      (p) =>
        p.category === activeCategory || p.secondaryCategory === activeCategory
    );
  }, [activeCategory]);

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
              project.technologies.some((t) =>
                t.toLowerCase().includes("power bi")
              );

            const liveUrl = !isPowerBI
              ? project.liveUrl ||
                githubHomepages[project.title.toLowerCase()] ||
                null
              : null;
            const hasLiveUrl = isValidHttpUrl(liveUrl);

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

                {/* Card Action Buttons: Read-only direct links for visitors (no public editing) */}
                <div className="project-footer">
                  <div className="footer-status-row">
                    <span className="project-status">
                      <i className="status-dot-inner"></i>
                      Project
                    </span>
                    {hasLiveUrl && (
                      <span className="live-deployed-badge">
                        <span className="live-dot-beacon"></span>
                        Deployed
                      </span>
                    )}
                  </div>

                  <div
                    className={`project-actions-row ${
                      !hasLiveUrl ? "single-action" : ""
                    }`}
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-github-action shine-effect"
                    >
                      <span>View on GitHub</span>
                      <span className="btn-arrow-motion">↗</span>
                    </a>

                    {hasLiveUrl && (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-live-action active shine-effect"
                        title={`View live demo of ${project.title}`}
                      >
                        <span className="live-globe">🌐</span>
                        <span>View Live</span>
                        <span className="btn-arrow-motion">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
