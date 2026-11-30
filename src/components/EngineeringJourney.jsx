import { useState } from "react";
import "./EngineeringJourney.css";

const milestones = [
  {
    step: "01",
    phase: "Foundational Phase",
    title: "Mechanical Engineering & Applied Mechanics",
    institution: "Govt. Polytechnic College, Alwar",
    grade: "7.54 / 10 CGPA",
    icon: "⚙️",
    summary:
      "Built rigorous engineering foundations in applied mathematics, structural mechanics, thermodynamics, and analytical problem-solving.",
    skillsConquered: ["Engineering Mathematics", "Analytical Logic", "Applied Physics", "Technical Drawing"],
    keyMilestone: "Developed strong quantitative logic and disciplined engineering methodologies.",
  },
  {
    step: "02",
    phase: "Programming Transition",
    title: "Python, Algorithms & Data Structures",
    institution: "Self-Directed Technical Mastery",
    grade: "Technical Core",
    icon: "💻",
    summary:
      "Transitioned into software engineering, mastering Python syntax, object-oriented programming, data structures, and SQL database design.",
    skillsConquered: ["Python Core", "Data Structures", "SQL Queries", "Git & GitHub", "Object-Oriented Programming"],
    keyMilestone: "Built foundational CLI tools and database interaction pipelines in Python.",
  },
  {
    step: "03",
    phase: "Predictive Intelligence",
    title: "Machine Learning & Statistical Modeling",
    institution: "Modern Institute of Technology (MITRC)",
    grade: "7.88 / 10 CGPA",
    icon: "📊",
    summary:
      "Pivoted into B.Tech Artificial Intelligence & Machine Learning. Mastered tabular ML algorithms, cross-validation, feature engineering, and predictive pipelines.",
    skillsConquered: ["Scikit-learn", "XGBoost", "CatBoost", "Pandas & NumPy", "Feature Engineering", "Model Evaluation"],
    keyMilestone: "Built AI Support Ticket System and database query latency prediction models.",
  },
  {
    step: "04",
    phase: "Deep Architectures",
    title: "Deep Learning, CNNs & Neural Networks",
    institution: "Advanced Neural Modeling",
    grade: "Specialization",
    icon: "🧠",
    summary:
      "Trained artificial and convolutional neural networks for computer vision satellite imagery classification and handling extreme class imbalance in fraud detection.",
    skillsConquered: ["PyTorch", "TensorFlow & Keras", "Convolutional Nets (CNN)", "Computer Vision", "ANNs"],
    keyMilestone: "Developed Landslide Detection AI from satellite imagery and Credit Card Fraud Detection.",
  },
  {
    step: "05",
    phase: "Agentic Frontier",
    title: "Autonomous AI Agents & LLM Post-Training",
    institution: "GenAI & Agentic Systems",
    grade: "Current Focus",
    icon: "🤖",
    summary:
      "Pioneering autonomous multi-step decision agents and open-weight language model alignment using Supervised Fine-Tuning (SFT) and Direct Preference Optimization (DPO).",
    skillsConquered: ["Autonomous AI Agents", "Gemma 3 LoRA SFT", "DPO Alignment", "FastAPI", "Prompt Engineering"],
    keyMilestone: "Engineered Database-Optimizer-Agent and fine-tuned Gemma 3 1B Python Explainer.",
  },
];

function EngineeringJourney() {
  const [activeStep, setActiveStep] = useState(4); // Default to current phase

  return (
    <section id="engineering-journey" className="journey-section">
      <div className="journey-container">
        {/* Section Heading */}
        <div className="journey-heading">
          <span className="section-tag">GROWTH &amp; EVOLUTION</span>
          <h2 className="section-title">
            Engineering <strong>Journey</strong>
          </h2>
          <p className="section-desc">
            The technical progression from mechanical engineering fundamentals
            to machine learning, deep neural networks, and autonomous AI agents.
          </p>
        </div>

        {/* Timeline Canvas */}
        <div className="journey-canvas glass-box shine-effect">
          {/* Milestone Step Selector Track */}
          <div className="journey-step-bar">
            {milestones.map((m, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={m.step}
                  className={`journey-track-step ${isSelected ? "selected" : ""}`}
                  onClick={() => setActiveStep(idx)}
                >
                  <span className="step-bubble">{m.step}</span>
                  <span className="step-track-icon">{m.icon}</span>
                  <span className="step-track-phase">{m.phase}</span>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Highlight Card */}
          <div className="journey-detail-card">
            <div className="detail-header">
              <div className="detail-meta">
                <span className="detail-phase-tag">{milestones[activeStep].phase} • PHASE {milestones[activeStep].step}</span>
                <h3 className="detail-title">
                  {milestones[activeStep].icon} {milestones[activeStep].title}
                </h3>
                <p className="detail-institute">
                  {milestones[activeStep].institution} • <span className="highlight-grade">{milestones[activeStep].grade}</span>
                </p>
              </div>

              <div className="detail-step-badge">
                <span>{milestones[activeStep].step} / 05</span>
              </div>
            </div>

            <p className="detail-summary-text">{milestones[activeStep].summary}</p>

            <div className="detail-body-grid">
              <div className="detail-body-col">
                <span className="col-label">TOOLS &amp; CONCEPTS MASTERED</span>
                <div className="skills-pill-wrap">
                  {milestones[activeStep].skillsConquered.map((skill) => (
                    <span key={skill} className="journey-skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="detail-body-col milestone-highlight-box">
                <span className="col-label">KEY TECHNICAL OUTCOME</span>
                <p className="outcome-text">
                  <span className="outcome-icon">⭐</span>
                  {milestones[activeStep].keyMilestone}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EngineeringJourney;
