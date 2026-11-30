import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isWhiteGlass, setIsWhiteGlass] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("portfolio_theme_mode") === "white-glass";
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isWhiteGlass) {
      root.setAttribute("data-theme", "white-glass");
      localStorage.setItem("portfolio_theme_mode", "white-glass");
    } else {
      root.removeAttribute("data-theme");
      localStorage.setItem("portfolio_theme_mode", "dark");
    }
  }, [isWhiteGlass]);

  const toggleTheme = () => {
    setIsWhiteGlass((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar-container">
      <nav className="navbar">
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          Lalit <span className="logo-dot">AI</span>
        </a>

        <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#github-pulse" onClick={closeMenu}>Pulse</a>
          <a href="#engineering-journey" onClick={closeMenu}>Journey</a>
          <a href="#terminal" onClick={closeMenu}>CLI</a>

          {/* Mobile Theme Toggle Button inside drawer */}
          <button
            type="button"
            className="mobile-theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme mode"
          >
            <span>{isWhiteGlass ? "🌙 Dark Obsidian UI" : "☀️ Frosted Light UI"}</span>
          </button>

          <a href="#contact" className="mobile-talk-btn" onClick={closeMenu}>
            Let's Talk
          </a>
        </div>

        <div className="navbar-right-group">
          {/* Header Theme Toggle Button - Clean & Never Blocks Cards */}
          <button
            type="button"
            className="navbar-theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme mode"
            title={isWhiteGlass ? "Switch to Dark Obsidian UI" : "Switch to Frosted Light UI"}
          >
            <span className="navbar-theme-icon">{isWhiteGlass ? "🌙" : "☀️"}</span>
            <span className="navbar-theme-text">{isWhiteGlass ? "Dark UI" : "Light UI"}</span>
          </button>

          <a href="#contact" className="navbar-button">
            Let's Talk
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
