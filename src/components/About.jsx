import "./About.css";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* Heading */}
        <div className="about-heading">
          <span className="section-tag">ABOUT ME</span>
          <h2 className="section-title">
            Building AI for <strong>Real-World Problems</strong>
          </h2>
        </div>

        {/* Content */}
        <div className="about-content">
          <div className="about-intro">
            <p>
              I work with Artificial Intelligence, Machine Learning, algorithms,
              and Deep Learning to build practical AI applications and intelligent
              models.
            </p>

            <p>
              I have a keen interest in developing AI agents, fine-tuning models,
              and solving complex data problems with practical engineering. I enjoy
              turning ideas into reliable applications that can address real-world
              challenges.
            </p>

            <p>
              I transitioned from Mechanical Engineering to B.Tech in Artificial
              Intelligence &amp; Machine Learning, driven by a deep fascination
              with algorithms, data, and intelligent systems.
            </p>

            <p>
              Currently, I am looking for AI/ML opportunities where I can work on
              meaningful projects, learn from real-world challenges, and
              contribute to impactful AI solutions.
            </p>
          </div>

          <div className="about-highlights">
            <div className="about-highlight-card glass-box">
              <span className="highlight-number">01</span>
              <div>
                <h3>Artificial Intelligence</h3>
                <p>Building practical AI applications and intelligent agents.</p>
              </div>
            </div>

            <div className="about-highlight-card glass-box">
              <span className="highlight-number">02</span>
              <div>
                <h3>Machine Learning</h3>
                <p>Working with algorithms, feature engineering, and predictive models.</p>
              </div>
            </div>

            <div className="about-highlight-card glass-box">
              <span className="highlight-number">03</span>
              <div>
                <h3>Deep Learning</h3>
                <p>Developing neural network architectures and vision systems.</p>
              </div>
            </div>

            <div className="about-highlight-card glass-box">
              <span className="highlight-number">04</span>
              <div>
                <h3>Problem Solving</h3>
                <p>Turning real-world problems into clean, practical solutions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
