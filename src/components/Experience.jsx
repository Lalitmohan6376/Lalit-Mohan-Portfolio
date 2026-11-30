import "./Experience.css";

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        {/* Heading */}
        <div className="experience-heading">
          <span className="section-tag">EXPERIENCE</span>
          <h2 className="section-title">
            My <strong>Experience</strong>
          </h2>
          <p className="section-desc">
            Practical experience building AI solutions, developing intelligent
            models, and shipping real-world applications.
          </p>
        </div>

        {/* Timeline */}
        <div className="experience-timeline">
          <div className="timeline-line"></div>

          <div className="experience-item">
            <div className="timeline-dot"></div>

            <div className="experience-card glass-box shine-effect">
              <div className="experience-header">
                <div>
                  <span className="experience-type">AI ENGINEER INTERN</span>
                  <h3 className="experience-company">Macenza</h3>
                  <p className="experience-role">
                    Artificial Intelligence &amp; Machine Learning
                  </p>
                </div>

                <div className="experience-duration">
                  <span>04</span>
                  <small>MONTHS</small>
                </div>
              </div>

              <div className="experience-divider"></div>

              {/* 4 Strong Points on Models and Projects Developed */}
              <div className="experience-points">
                <div className="exp-point-item">
                  <span className="point-icon">▹</span>
                  <div>
                    <strong>Machine Learning &amp; Predictive Models:</strong>
                    <p>
                      Engineered classification and regression models using
                      Scikit-learn, XGBoost, and CatBoost, applying rigorous feature
                      engineering and cross-validation to optimize prediction accuracy.
                    </p>
                  </div>
                </div>

                <div className="exp-point-item">
                  <span className="point-icon">▹</span>
                  <div>
                    <strong>Deep Learning Architectures:</strong>
                    <p>
                      Developed and fine-tuned deep neural networks (ANNs, CNNs)
                      using PyTorch and TensorFlow for automated classification,
                      image processing, and complex pattern recognition.
                    </p>
                  </div>
                </div>

                <div className="exp-point-item">
                  <span className="point-icon">▹</span>
                  <div>
                    <strong>Intelligent Chatbots &amp; NLP Systems:</strong>
                    <p>
                      Built context-aware conversational bots, utilizing text
                      embeddings, sentence transformers, and semantic search to
                      automate customer query resolution workflows.
                    </p>
                  </div>
                </div>

                <div className="exp-point-item">
                  <span className="point-icon">▹</span>
                  <div>
                    <strong>Production APIs &amp; Client Solutions:</strong>
                    <p>
                      Packaged machine learning pipelines into high-performance
                      RESTful microservices (FastAPI / Flask) to deliver end-to-end
                      client applications meeting production requirements.
                    </p>
                  </div>
                </div>
              </div>

              <div className="experience-skills">
                <span>Predictive ML Models</span>
                <span>Deep Neural Networks</span>
                <span>Chatbots &amp; NLP</span>
                <span>FastAPI / Flask</span>
                <span>Feature Engineering</span>
              </div>

              <div className="experience-footer">
                <div className="experience-status">
                  <span className="status-dot-amber"></span>
                  Internship Experience
                </div>

                <a
                  href="https://github.com/Lalitmohan6376/Certificates-and-Achievements"
                  target="_blank"
                  rel="noreferrer"
                  className="experience-link"
                >
                  View Credentials
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
