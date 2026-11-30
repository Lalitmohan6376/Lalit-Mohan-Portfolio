import "./Education.css";

function Education() {
  return (
    <section id="education" className="education-section">
      <div className="education-container">
        {/* Heading */}
        <div className="education-heading">
          <span className="section-tag">EDUCATION</span>
          <h2 className="section-title">
            Academic <strong>Performance</strong>
          </h2>
          <p className="section-desc">
            My academic journey from mechanical engineering to artificial
            intelligence and machine learning.
          </p>
        </div>

        {/* Timeline */}
        <div className="education-timeline">
          <div className="education-line"></div>

          {/* Diploma */}
          <div className="education-item">
            <div className="education-dot"></div>

            <div className="education-card glass-box shine-effect">
              <div className="education-top">
                <div>
                  <span className="education-badge">DIPLOMA</span>
                  <h3 className="education-degree">Mechanical Engineering</h3>
                  <p className="education-institute">
                    Government Polytechnic College, Alwar
                  </p>
                </div>

                <div className="education-number">01</div>
              </div>

              <div className="education-divider"></div>

              <div className="education-details">
                <div className="detail-box">
                  <span className="detail-label">PROGRAM</span>
                  <strong className="detail-value">Diploma</strong>
                </div>

                <div className="detail-box">
                  <span className="detail-label">FIELD</span>
                  <strong className="detail-value">Mechanical Engineering</strong>
                </div>

                <div className="detail-box">
                  <span className="detail-label">CGPA</span>
                  <strong className="detail-value cgpa-score">7.54 / 10</strong>
                </div>
              </div>
            </div>
          </div>

          {/* B.Tech */}
          <div className="education-item">
            <div className="education-dot dot-btech"></div>

            <div className="education-card glass-box btech-card shine-effect">
              <div className="education-top">
                <div>
                  <span className="education-badge badge-btech">B.TECH</span>
                  <h3 className="education-degree">
                    Artificial Intelligence &amp; Machine Learning
                  </h3>
                  <p className="education-institute">
                    Modern Institute of Technology and Research Centre
                  </p>
                </div>

                <div className="education-number">02</div>
              </div>

              <div className="education-divider"></div>

              <div className="education-details">
                <div className="detail-box">
                  <span className="detail-label">PROGRAM</span>
                  <strong className="detail-value">B.Tech</strong>
                </div>

                <div className="detail-box">
                  <span className="detail-label">FIELD</span>
                  <strong className="detail-value">AI &amp; Machine Learning</strong>
                </div>

                <div className="detail-box">
                  <span className="detail-label">CGPA</span>
                  <strong className="detail-value cgpa-score highlight">7.88 / 10</strong>
                </div>
              </div>

              <div className="education-status-pill">
                <span className="status-live-beacon"></span>
                <span>Currently Pursuing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
