import profileImage from "../assets/lalit.jpeg";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      {/* Warm Ambient Orbs */}
      <div className="hero-orb hero-orb-amber"></div>
      <div className="hero-orb hero-orb-violet"></div>

      <div className="hero-content">
        {/* Left: Text */}
        <div className="hero-text">
          <div className="hero-intro">
            <span className="intro-line"></span>
            <span>HELLO, I'M</span>
          </div>

          <h1 className="hero-name">
            Lalit <span>Mohan</span>
          </h1>

          <div className="hero-role-badge">
            <span className="role-pulse-dot"></span>
            <span>AI / ML Engineer</span>
          </div>

          <p className="hero-description">
            I build machine learning, deep learning and AI applications focused
            on solving real-world problems.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-btn-primary shine-effect">
              <span>View Projects</span>
              <span className="btn-arrow">↓</span>
            </a>

            <a href="#contact" className="hero-btn-secondary shine-effect">
              Let's Talk
            </a>

            <div className="hero-links">
              <a
                href="https://github.com/Lalitmohan6376"
                target="_blank"
                rel="noreferrer"
                className="hero-link-item"
              >
                GitHub ↗
              </a>
              <a
                href="mailto:lalitg6376@gmail.com"
                className="hero-link-item"
              >
                Email ↗
              </a>
            </div>
          </div>
        </div>

        {/* Right: Large Prominent Visual */}
        <div className="hero-visual">
          <div className="hero-glow-aura"></div>

          <div className="hero-image-wrapper">
            <img
              src={profileImage}
              alt="Lalit Mohan"
              className="hero-profile-img"
            />
            <div className="image-shine-overlay"></div>
          </div>

          {/* Animated Floating Glass Badges */}
          <div className="floating-badge badge-ai">
            <span className="badge-icon">🤖</span>
            <div>
              <strong>Artificial</strong>
              <small>Intelligence</small>
            </div>
          </div>

          <div className="floating-badge badge-ml">
            <span className="badge-icon">⚡</span>
            <div>
              <strong>Machine</strong>
              <small>Learning</small>
            </div>
          </div>

          <div className="floating-badge badge-dl">
            <span className="badge-icon">🧠</span>
            <div>
              <strong>Deep</strong>
              <small>Learning</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
