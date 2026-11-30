import { useState, useEffect } from "react";
import "./ThemeToggle.css";

function ThemeToggle() {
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

  return (
    <div className="theme-toggle-container">
      <button
        type="button"
        className={`theme-toggle-btn ${isWhiteGlass ? "white-mode" : "dark-mode"} shine-effect`}
        onClick={toggleTheme}
        aria-label="Toggle White Glassmorphism UI"
        title={
          isWhiteGlass
            ? "Switch back to Dark Glass UI"
            : "Switch to White Glassmorphism UI"
        }
      >
        <span className="toggle-mode-icon">
          {isWhiteGlass ? "🌙" : "☀️"}
        </span>
        <span className="toggle-mode-label">
          {isWhiteGlass ? "Dark Obsidian UI" : "Frosted Light UI"}
        </span>
        <span className="toggle-status-pip"></span>
      </button>
    </div>
  );
}

export default ThemeToggle;
