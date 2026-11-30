import { useState } from "react";
import "./Skills.css";

const skillBranches = [
  {
    id: "machine-learning",
    title: "Machine Learning",
    short: "ML",
    icon: "⚙",
    badge: "Predictive & Tabular",
    subgroups: [
      {
        title: "Algorithms & Models",
        items: [
          "XGBoost & CatBoost",
          "Classification Models",
          "Regression Models",
        ],
      },
      {
        title: "Pipelines & Evaluation",
        items: [
          "Scikit-learn",
          "Feature Engineering",
          "Model Evaluation",
        ],
      },
    ],
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    short: "DL",
    icon: "🧠",
    badge: "Neural Architectures",
    subgroups: [
      {
        title: "Deep Frameworks",
        items: [
          "PyTorch",
          "TensorFlow",
          "Keras",
        ],
      },
      {
        title: "Architectures & Vision",
        items: [
          "Neural Networks (ANN)",
          "Convolutional Nets (CNN)",
          "Computer Vision (OpenCV)",
        ],
      },
    ],
  },
  {
    id: "nlp-llm",
    title: "NLP & LLM",
    short: "NLP",
    icon: "💬",
    badge: "GenAI & Language Models",
    subgroups: [
      {
        title: "Embeddings & Search",
        items: [
          "Sentence Transformers",
          "Text Embeddings",
          "Semantic Search",
        ],
      },
      {
        title: "LLMs & AI Agents",
        items: [
          "SFT & DPO",
          "Autonomous AI Agents",
          "Prompt Engineering",
        ],
      },
    ],
  },
  {
    id: "data-science",
    title: "Data Science",
    short: "DATA",
    icon: "📊",
    badge: "Analysis & Visuals",
    subgroups: [
      {
        title: "Data Analysis",
        items: [
          "Pandas",
          "Numerical Python (NumPy)",
          "Exploratory Data Analysis (EDA)",
        ],
      },
      {
        title: "Visualization & BI",
        items: [
          "Power BI",
          "Data Visualization",
          "Matplotlib & Seaborn",
        ],
      },
    ],
  },
  {
    id: "programming-tools",
    title: "Programming & Tools",
    short: "CODE",
    icon: "💻",
    badge: "Stack & Environment",
    subgroups: [
      {
        title: "Languages & Frameworks",
        items: [
          "Python",
          "FastAPI",
          "Flask & React.js",
        ],
      },
      {
        title: "Tools & Environment",
        items: [
          "SQL",
          "Git & GitHub",
          "Jupyter & VS Code",
        ],
      },
    ],
  },
];

function Skills() {
  // 'Artificial Intelligence' root collapsed initially; only expands when user clicks plus (+) icon
  const [rootOpen, setRootOpen] = useState(false);

  // All sub-sections STAY COLLAPSED by default until user clicks plus (+) icon
  const [openBranches, setOpenBranches] = useState({
    "machine-learning": false,
    "deep-learning": false,
    "nlp-llm": false,
    "data-science": false,
    "programming-tools": false,
  });

  const toggleRoot = () => {
    setRootOpen((prev) => !prev);
  };

  const toggleBranch = (id) => {
    setOpenBranches((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        {/* Section Heading */}
        <div className="skills-heading">
          <span className="section-tag">TECHNICAL SKILLS</span>
          <h2 className="section-title">
            My <strong>AI Skill Tree</strong>
          </h2>
          <p className="section-desc">
            Explore my core competencies organized as an authentic branching tree graph.
            Click the plus (+) icon on the root node to expand into branches and sub-nodes.
          </p>
        </div>

        {/* Tree Graph Container */}
        <div className="skills-tree-graph glass-box">
          {/* =========================================
              LEVEL 1: ROOT NODE (TOP CENTER)
              Initially Collapsed — Expands on click
          ========================================= */}
          <div className="tree-level-root">
            <div
              className={`root-node-card shine-effect ${rootOpen ? "active" : ""}`}
              onClick={toggleRoot}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") toggleRoot();
              }}
              title="Click to expand/collapse AI root node"
            >
              <div className="root-badge-icon">AI</div>
              <div className="root-badge-text">
                <h3>Artificial Intelligence</h3>
                <small>Root Node • Click {rootOpen ? "to Collapse" : "+ to Expand"}</small>
              </div>
              <span className="root-toggle-symbol">{rootOpen ? "−" : "+"}</span>
            </div>

            {/* Glowing Vertical Trunk Line down from Root */}
            {rootOpen && <div className="tree-trunk-line"></div>}
          </div>

          {/* =========================================
              LEVEL 2 & 3: CATEGORY BRANCHES & TREE FORKS
          ========================================= */}
          {rootOpen && (
            <div className="tree-level-branches-wrapper">
              {/* Horizontal Distribution Line connecting branches */}
              <div className="tree-branches-crossbar"></div>

              {/* Category Branch Nodes Row */}
              <div className="tree-category-branches">
                {skillBranches.map((branch) => {
                  const isOpen = !!openBranches[branch.id];

                  return (
                    <div
                      key={branch.id}
                      className={`branch-column ${isOpen ? "open" : ""}`}
                    >
                      {/* Vertical line connecting crossbar to category node */}
                      <div className="branch-connect-stem"></div>

                      {/* Level 2: Category Branch Node */}
                      <div
                        className={`category-branch-node shine-effect ${isOpen ? "active" : ""}`}
                        onClick={() => toggleBranch(branch.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            toggleBranch(branch.id);
                          }
                        }}
                      >
                        <div className="branch-header-info">
                          <span className="branch-icon">{branch.icon}</span>
                          <div className="branch-text-block">
                            <span className="branch-name">{branch.title}</span>
                            <span className="branch-badge">{branch.badge}</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          className="branch-plus-btn"
                          aria-label={`${isOpen ? "Collapse" : "Expand"} ${branch.title}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBranch(branch.id);
                          }}
                        >
                          {isOpen ? "−" : "+"}
                        </button>
                      </div>

                      {/* Level 3: TREE GRAPH BRANCHING SUB-NODES (BALANCED 3 & 3) */}
                      {isOpen && (
                        <div className="branch-tree-expansion">
                          {/* Vertical stem line dropping from category */}
                          <div className="tree-stem-drop"></div>

                          {/* Horizontal fork crossbar connecting sub-clusters */}
                          <div className="tree-fork-crossbar"></div>

                          {/* Tree Sub-Clusters Grid (Symmetrical 2-Column Forks) */}
                          <div className="tree-subgroups-fork">
                            {branch.subgroups.map((group) => (
                              <div key={group.title} className="tree-subgroup-cluster">
                                {/* Connector stem into cluster */}
                                <div className="subgroup-stem"></div>

                                <div className="subgroup-card shine-effect">
                                  <div className="subgroup-header">
                                    <span className="subgroup-junction-dot"></span>
                                    <span className="subgroup-title">{group.title}</span>
                                    <span className="subgroup-count">({group.items.length})</span>
                                  </div>

                                  {/* Sub-node Leaves with tree connectors */}
                                  <div className="subgroup-leaves-tree">
                                    {group.items.map((skill) => (
                                      <div key={skill} className="tree-leaf-node">
                                        <div className="leaf-branch-stem"></div>
                                        <div className="leaf-pill shine-effect">
                                          <span className="leaf-dot"></span>
                                          <span className="leaf-label">{skill}</span>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Skills;
