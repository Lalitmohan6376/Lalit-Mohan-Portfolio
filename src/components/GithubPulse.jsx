import { useState, useEffect } from "react";
import "./GithubPulse.css";

const fallbackData = {
  login: "Lalitmohan6376",
  public_repos: 16,
  followers: 4,
  following: 5,
  html_url: "https://github.com/Lalitmohan6376",
};

const repoCategories = [
  {
    category: "AI Agents & LLM Post-Training",
    icon: "🤖",
    description: "Autonomous agent workflows and fine-tuning open-weights models.",
    repos: [
      {
        name: "Database-Optimizer-Agent",
        desc: "AI agent that analyzes SQL queries, suggests indexing optimizations, and improves execution speed.",
        tech: ["Python", "AI Agent", "SQL"],
        url: "https://github.com/Lalitmohan6376/Database-Optimizer-Agent",
      },
      {
        name: "gemma-3-1b-python-explainer-sft",
        desc: "Supervised fine-tuning (SFT) of Gemma 3 1B using LoRA on Hugging Face to explain code step-by-step.",
        tech: ["Python", "Gemma 3", "PyTorch", "LoRA"],
        url: "https://github.com/Lalitmohan6376/gemma-3-1b-python-explainer-sft",
      },
      {
        name: "LLM-Post-Training",
        desc: "Workflows implementing SFT and DPO preference alignment for custom language models.",
        tech: ["PyTorch", "SFT", "DPO"],
        url: "https://github.com/Lalitmohan6376/LLM-Post-Training",
      },
    ],
  },
  {
    category: "Machine Learning & Predictive Models",
    icon: "⚙️",
    description: "Tabular machine learning models with feature engineering and evaluation.",
    repos: [
      {
        name: "AI-Support-Ticket-System",
        desc: "Automated ticket triage system classifying support inquiries by priority and routing them with NLP.",
        tech: ["Python", "Scikit-learn", "Flask"],
        url: "https://github.com/Lalitmohan6376/AI-Support-Ticket-System",
      },
      {
        name: "Click-on-Ad-prediction",
        desc: "Classification model predicting digital ad click-through rates from visitor demographic data.",
        tech: ["Python", "Scikit-learn", "Pandas"],
        url: "https://github.com/Lalitmohan6376/Click-on-Ad-prediction",
      },
      {
        name: "Database-optimzer-models",
        desc: "Machine learning regression models predicting query execution latency and resource bottlenecks.",
        tech: ["Python", "XGBoost", "Scikit-learn"],
        url: "https://github.com/Lalitmohan6376/Database-optimzer-models",
      },
    ],
  },
  {
    category: "Deep Learning & Neural Networks",
    icon: "🧠",
    description: "Deep neural networks for image classification, tabular fraud detection, and NLP.",
    repos: [
      {
        name: "Credit-card-fraud-detection-",
        desc: "Deep learning models detecting fraudulent credit card transactions handling extreme class imbalance.",
        tech: ["Python", "PyTorch", "SMOTE"],
        url: "https://github.com/Lalitmohan6376/Credit-card-fraud-detection-",
      },
      {
        name: "Landslide-Detection-AI",
        desc: "Convolutional Neural Network (CNN) analyzing satellite imagery to predict high-risk landslide zones.",
        tech: ["Python", "PyTorch", "CNN"],
        url: "https://github.com/Lalitmohan6376/Landslide-Detection-AI",
      },
      {
        name: "Email-spam-Detection-Using-ANN",
        desc: "Artificial Neural Network (ANN) classifying inbound emails as spam or legitimate ham.",
        tech: ["Python", "TensorFlow", "Keras"],
        url: "https://github.com/Lalitmohan6376/Email-spam-Detection-Using-Artificial-Neural-Network-ANN",
      },
    ],
  },
  {
    category: "Data Analytics & Business Intelligence",
    icon: "📊",
    description: "Interactive Power BI dashboards, exploratory data analysis, and data cleaning agents.",
    repos: [
      {
        name: "PowerBI-Dashboards",
        desc: "Business intelligence reports and interactive KPI dashboards built in Power BI.",
        tech: ["Power BI", "Dashboards"],
        url: "https://github.com/Lalitmohan6376/PowerBI-Dashboards",
      },
      {
        name: "Data-Analyst-Agent",
        desc: "Autonomous agent automating data cleaning, exploratory data analysis (EDA), and summary reports.",
        tech: ["Python", "Pandas", "EDA"],
        url: "https://github.com/Lalitmohan6376/Data-Analyst-Agent",
      },
      {
        name: "Data-Science-ML-Projects",
        desc: "End-to-end data science projects covering feature engineering, data exploration, and visualization.",
        tech: ["Python", "Pandas", "Matplotlib"],
        url: "https://github.com/Lalitmohan6376/Data-Science-ML-Projects",
      },
    ],
  },
];

const languages = [
  { name: "Python", pct: 72, color: "#f97316" },
  { name: "Jupyter Notebook", pct: 18, color: "#a855f7" },
  { name: "SQL & Other", pct: 10, color: "#10b981" },
];

function GithubPulse() {
  const [profile, setProfile] = useState(fallbackData);
  const [selectedCategory, setSelectedCategory] = useState(0);

  useEffect(() => {
    fetch("https://api.github.com/users/Lalitmohan6376")
      .then((res) => {
        if (!res.ok) throw new Error("rate-limited");
        return res.json();
      })
      .then((data) => {
        if (data && data.public_repos !== undefined) {
          setProfile((prev) => ({
            ...prev,
            public_repos: data.public_repos,
            followers: data.followers,
            following: data.following,
          }));
        }
      })
      .catch(() => {
        // graceful offline fallback
      });
  }, []);

  const currentCategory = repoCategories[selectedCategory];

  return (
    <section id="github-pulse" className="pulse-section">
      <div className="pulse-container">
        {/* Section Heading */}
        <div className="pulse-heading">
          <span className="section-tag">CODE REPOSITORY PULSE</span>
          <h2 className="section-title">
            GitHub Technical <strong>Pulse</strong>
          </h2>
          <p className="section-desc">
            Direct overview of public repositories, programming languages, and verified
            skills across my active GitHub profile.
          </p>
        </div>

        {/* Pulse Glass Card */}
        <div className="pulse-card glass-box shine-effect">
          {/* Header Row */}
          <div className="pulse-header-row">
            <div className="pulse-user-meta">
              <div className="pulse-avatar-bubble">
                <span>LM</span>
                <span className="online-indicator"></span>
              </div>

              <div>
                <div className="pulse-name-row">
                  <h3 className="pulse-username">{profile.login}</h3>
                  <span className="verified-badge">✓ Active Profile</span>
                </div>
                <p className="pulse-role">AI &amp; Machine Learning Engineer</p>
              </div>
            </div>

            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="pulse-visit-btn shine-effect"
            >
              <span>View GitHub Profile</span>
              <span className="btn-arrow">↗</span>
            </a>
          </div>

          {/* Key KPI Highlights (Without code base status) */}
          <div className="pulse-kpi-grid">
            <div className="pulse-kpi-item">
              <span className="kpi-label">TOTAL REPOSITORIES</span>
              <strong className="kpi-value text-amber">{profile.public_repos} Public Repos</strong>
              <span className="kpi-sub">AI, ML, DL &amp; Data Analytics</span>
            </div>

            <div className="pulse-kpi-item">
              <span className="kpi-label">PRIMARY DOMAIN</span>
              <strong className="kpi-value text-emerald">AI &amp; Machine Learning</strong>
              <span className="kpi-sub">Tabular ML, Deep Learning &amp; Agents</span>
            </div>
          </div>

          {/* Primary Representative Language Bar */}
          <div className="language-meter-block">
            <div className="meter-label-row">
              <span className="meter-title">PRIMARY LANGUAGES USED</span>
              <div className="legend-items">
                {languages.map((l) => (
                  <span key={l.name} className="legend-tag">
                    <span className="legend-dot" style={{ background: l.color }}></span>
                    <span>{l.name} ({l.pct}%)</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="multi-progress-bar">
              {languages.map((l) => (
                <div
                  key={l.name}
                  className="progress-slice"
                  style={{
                    width: `${l.pct}%`,
                    backgroundColor: l.color,
                  }}
                  title={`${l.name}: ${l.pct}%`}
                ></div>
              ))}
            </div>
          </div>

          {/* Simple Information About Repositories */}
          <div className="repos-hub-block">
            <div className="hub-tabs-header">
              <span className="hub-title">EXPLORE REPOSITORIES BY CATEGORY:</span>
              <div className="category-tabs">
                {repoCategories.map((cat, idx) => (
                  <button
                    key={cat.category}
                    className={`category-tab-btn ${selectedCategory === idx ? "active" : ""}`}
                    onClick={() => setSelectedCategory(idx)}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.category}</span>
                  </button>
                ))}
              </div>
            </div>

            <p className="category-desc-text">{currentCategory.description}</p>

            {/* Repositories Cards Grid */}
            <div className="repo-cards-grid">
              {currentCategory.repos.map((repo) => (
                <div key={repo.name} className="simple-repo-card">
                  <div className="repo-card-top">
                    <h4 className="repo-name">{repo.name}</h4>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-link-btn"
                      title="Open repository on GitHub"
                    >
                      ↗
                    </a>
                  </div>

                  <p className="repo-desc">{repo.desc}</p>

                  <div className="repo-tech-tags">
                    {repo.tech.map((t) => (
                      <span key={t} className="repo-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GithubPulse;
