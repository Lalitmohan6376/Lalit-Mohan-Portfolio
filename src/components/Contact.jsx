import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [showResumes, setShowResumes] = useState(false);
  const [copied, setCopied] = useState(false);

  const resumes = [
    {
      title: "Data Analyst",
      subtitle: "SQL · Python · Power BI",
      icon: "DA",
      file: "/resumes/Lalit_Mohan_Data_Analyst_Resume.pdf",
      downloadName: "Lalit_Mohan_Data_Analyst_Resume.pdf",
    },
    {
      title: "Machine Learning Engineer",
      subtitle: "ML Models · Scikit-learn",
      icon: "ML",
      file: "/resumes/Lalit_Mohan_Machine_Learning_Engineer_Resume.pdf",
      downloadName: "Lalit_Mohan_Machine_Learning_Engineer_Resume.pdf",
    },
    {
      title: "Deep Learning Engineer",
      subtitle: "TensorFlow · Keras · PyTorch",
      icon: "DL",
      file: "/resumes/Lalit_Mohan_Deep_Learning_Engineer_Resume.pdf",
      downloadName: "Lalit_Mohan_Deep_Learning_Engineer_Resume.pdf",
    },
    {
      title: "AI Engineer",
      subtitle: "AI Applications · Agents · NLP",
      icon: "AI",
      file: "/resumes/Lalit_Mohan_AI_Engineer_Resume.pdf",
      downloadName: "Lalit_Mohan_AI_Engineer_Resume.pdf",
    },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("lalitg6376@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="contact section" id="contact">
      <div className="contact-container">
        <div className="contact-box glass-box">
          <div className="contact-glow contact-glow-one"></div>
          <div className="contact-glow contact-glow-two"></div>

          <div className="contact-content">
            <div className="contact-label">
              <span className="contact-dot"></span>
              GET IN TOUCH
            </div>

            <h2 className="contact-heading">
              Let's build something
              <strong> useful together.</strong>
            </h2>

            <p className="contact-description">
              I'm open to AI/ML internship opportunities, projects, and
              technical collaborations.
            </p>

            <div className="contact-buttons">
              {/* GitHub Button - Hovers Black */}
              <a
                href="https://github.com/Lalitmohan6376"
                target="_blank"
                rel="noreferrer"
                className="contact-button github-button shine-effect"
              >
                <span className="button-icon">GH</span>
                <span className="button-text">
                  <small>EXPLORE</small>
                  GitHub Profile
                </span>
                <span className="button-arrow">↗</span>
              </a>

              {/* LinkedIn Button - Hovers LinkedIn Blue */}
              <a
                href="https://www.linkedin.com/in/lalit-mohan-6396463a4/?isSelfProfile=true"
                target="_blank"
                rel="noreferrer"
                className="contact-button linkedin-button shine-effect"
              >
                <span className="button-icon">in</span>
                <span className="button-text">
                  <small>CONNECT</small>
                  LinkedIn Profile
                </span>
                <span className="button-arrow">↗</span>
              </a>

              {/* LeetCode Button - Hovers LeetCode Orange */}
              <a
                href="https://leetcode.com/u/SyaUrcQKMB/"
                target="_blank"
                rel="noreferrer"
                className="contact-button leetcode-button shine-effect"
              >
                <span className="button-icon">LC</span>
                <span className="button-text">
                  <small>PROBLEMS</small>
                  LeetCode Profile
                </span>
                <span className="button-arrow">↗</span>
              </a>

              {/* Resume Button */}
              <button
                type="button"
                className={`contact-button resume-button shine-effect ${
                  showResumes ? "active" : ""
                }`}
                onClick={() => setShowResumes(!showResumes)}
                aria-expanded={showResumes}
              >
                <span className="button-icon">{showResumes ? "−" : "+"}</span>
                <span className="button-text">
                  <small>CHOOSE RESUME</small>
                  Resume
                </span>
                <span className="button-arrow">{showResumes ? "▲" : "▼"}</span>
              </button>
            </div>

            {/* Resume Drawer */}
            {showResumes && (
              <div className="resume-graph">
                <div className="resume-graph-heading">
                  <span className="resume-graph-line"></span>
                  <span>SELECT YOUR RESUME</span>
                  <span className="resume-graph-line"></span>
                </div>

                <div className="resume-graph-grid">
                  {resumes.map((resume, index) => (
                    <a
                      href={resume.file}
                      download={resume.downloadName}
                      className={`resume-node resume-node-${index + 1} shine-effect`}
                      key={resume.title}
                    >
                      <span className="resume-node-icon">{resume.icon}</span>
                      <span className="resume-node-content">
                        <strong>{resume.title}</strong>
                        <small>{resume.subtitle}</small>
                      </span>
                      <span className="resume-node-arrow">↓</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="contact-footer">
              <div className="contact-email">
                <span className="email-icon">@</span>
                <div>
                  <small>EMAIL</small>
                  <a href="mailto:lalitg6376@gmail.com">
                    lalitg6376@gmail.com
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-btn shine-effect"
                  onClick={handleCopyEmail}
                >
                  {copied ? "✓ Copied" : "Copy"}
                </button>
              </div>

              <div className="contact-status">
                <span className="status-dot"></span>
                Open to opportunities
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
