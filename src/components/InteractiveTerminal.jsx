import { useState, useRef, useEffect } from "react";
import "./InteractiveTerminal.css";

const WELCOME_MESSAGES = [
  {
    type: "system",
    text: "Lalit Mohan AI Workstation [Version 2.4.0-release]",
  },
  {
    type: "system",
    text: "Type 'help' for available commands or tap any quick-action chip below.",
  },
];

const AVAILABLE_COMMANDS = [
  { cmd: "whoami", desc: "Brief engineer profile and technical focus" },
  { cmd: "skills", desc: "Core stack and technical toolchain" },
  { cmd: "models", desc: "Architectures, algorithms, and deep nets built" },
  { cmd: "workflow", desc: "End-to-end ML engineering & deployment process" },
  { cmd: "stats", desc: "Repository and technical metrics snapshot" },
  { cmd: "contact", desc: "Direct communication channels & profiles" },
  { cmd: "clear", desc: "Clear the terminal screen" },
];

function InteractiveTerminal() {
  const [history, setHistory] = useState(WELCOME_MESSAGES);
  const [inputVal, setInputVal] = useState("");
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const terminalBodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const newEntry = { type: "input", text: trimmed };

    if (lower === "clear") {
      setHistory(WELCOME_MESSAGES);
      setInputVal("");
      return;
    }

    let outputEntry = null;

    switch (lower) {
      case "help":
        outputEntry = {
          type: "output",
          content: (
            <div className="term-help-list">
              <p className="term-output-lead">Available interactive commands:</p>
              {AVAILABLE_COMMANDS.map((c) => (
                <div key={c.cmd} className="term-help-row">
                  <span className="term-cmd-highlight">{c.cmd}</span>
                  <span className="term-cmd-desc">— {c.desc}</span>
                </div>
              ))}
            </div>
          ),
        };
        break;

      case "whoami":
        outputEntry = {
          type: "output",
          content: (
            <div className="term-whoami-block">
              <p>
                <strong>Lalit Mohan</strong> | AI &amp; Machine Learning Engineer
              </p>
              <p className="term-dim">
                Passionate about designing and deploying scalable ML models, fine-tuning
                neural architectures (ANNs, CNNs), building NLP/LLM systems (SFT, DPO),
                and architecting high-throughput REST inference APIs with FastAPI.
              </p>
              <p className="term-accent">
                Status: Available for AI/ML engineering roles &amp; technical collaborations.
              </p>
            </div>
          ),
        };
        break;

      case "skills":
        outputEntry = {
          type: "output",
          content: (
            <div className="term-skills-grid">
              <div className="term-skill-col">
                <span className="term-col-title">Machine Learning:</span>
                <span>Scikit-learn, XGBoost, CatBoost, Feature Engineering</span>
              </div>
              <div className="term-skill-col">
                <span className="term-col-title">Deep Learning:</span>
                <span>PyTorch, TensorFlow, Keras, CNNs, OpenCV</span>
              </div>
              <div className="term-skill-col">
                <span className="term-col-title">NLP &amp; LLM:</span>
                <span>Sentence Transformers, Text Embeddings, SFT &amp; DPO</span>
              </div>
              <div className="term-skill-col">
                <span className="term-col-title">Engineering &amp; Data:</span>
                <span>Python, SQL, Pandas, NumPy, FastAPI, Git, Power BI</span>
              </div>
            </div>
          ),
        };
        break;

      case "models":
        outputEntry = {
          type: "output",
          content: (
            <div className="term-models-block">
              <p className="term-output-lead">Key Model Families Developed:</p>
              <ul className="term-models-list">
                <li>
                  <strong className="term-bullet-tag">Predictive:</strong> XGBoost &amp; CatBoost regressors/classifiers optimized with cross-validation.
                </li>
                <li>
                  <strong className="term-bullet-tag">Vision:</strong> Convolutional Neural Networks (CNNs) for image feature extraction and classification.
                </li>
                <li>
                  <strong className="term-bullet-tag">Language:</strong> Embeddings-based semantic search &amp; fine-tuned conversational agents.
                </li>
                <li>
                  <strong className="term-bullet-tag">LLM Alignment:</strong> Supervised Fine-Tuning (SFT) and Direct Preference Optimization (DPO).
                </li>
              </ul>
            </div>
          ),
        };
        break;

      case "workflow":
        outputEntry = {
          type: "output",
          content: (
            <div className="term-workflow-flow">
              <div className="workflow-step">
                <span className="wf-num">01</span>
                <div>
                  <strong>Data Ingestion &amp; EDA</strong>
                  <p>Cleaning, handling distributions, exploratory reporting with Pandas/NumPy.</p>
                </div>
              </div>
              <div className="workflow-step">
                <span className="wf-num">02</span>
                <div>
                  <strong>Feature Engineering</strong>
                  <p>Encoding, scaling, transformations, and feature importance selection.</p>
                </div>
              </div>
              <div className="workflow-step">
                <span className="wf-num">03</span>
                <div>
                  <strong>Model Training &amp; Validation</strong>
                  <p>Hyperparameter tuning, cross-validation, and metrics evaluation (RMSE, AUC-ROC, F1).</p>
                </div>
              </div>
              <div className="workflow-step">
                <span className="wf-num">04</span>
                <div>
                  <strong>Production Deployment</strong>
                  <p>Packaging pipelines into lightweight FastAPI microservices with input validation.</p>
                </div>
              </div>
            </div>
          ),
        };
        break;

      case "stats":
        outputEntry = {
          type: "output",
          content: (
            <div className="term-stats-row">
              <div className="term-stat-box">
                <span className="stat-num">16+</span>
                <span className="stat-name">Repositories</span>
              </div>
              <div className="term-stat-box">
                <span className="stat-num">100%</span>
                <span className="stat-name">AI &amp; ML Dedicated</span>
              </div>
              <div className="term-stat-box">
                <span className="stat-num">4+</span>
                <span className="stat-name">Specializations</span>
              </div>
              <div className="term-stat-box">
                <span className="stat-num">04</span>
                <span className="stat-name">Months Internship</span>
              </div>
            </div>
          ),
        };
        break;

      case "contact":
        outputEntry = {
          type: "output",
          content: (
            <div className="term-contact-box">
              <p>Email: <a href="mailto:lalitg6376@gmail.com" className="term-link">lalitg6376@gmail.com</a></p>
              <p>GitHub: <a href="https://github.com/Lalitmohan6376" target="_blank" rel="noreferrer" className="term-link">github.com/Lalitmohan6376 ↗</a></p>
              <p>LinkedIn: <a href="https://www.linkedin.com/in/lalit-mohan-6396463a4/" target="_blank" rel="noreferrer" className="term-link">linkedin.com/in/lalit-mohan ↗</a></p>
              <p>LeetCode: <a href="https://leetcode.com/u/SyaUrcQKMB/" target="_blank" rel="noreferrer" className="term-link">leetcode.com/u/SyaUrcQKMB ↗</a></p>
            </div>
          ),
        };
        break;

      default:
        outputEntry = {
          type: "error",
          text: `Command not found: '${trimmed}'. Type 'help' to view available commands.`,
        };
        break;
    }

    setHistory((prev) => [...prev, newEntry, outputEntry]);
    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);
    setInputVal("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      executeCommand(inputVal);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length > 0 && historyIdx + 1 < cmdHistory.length) {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputVal("");
      }
    }
  };

  return (
    <section id="terminal" className="terminal-section">
      <div className="terminal-container">
        {/* Section Heading */}
        <div className="terminal-heading">
          <span className="section-tag">ENGINEERING CLI</span>
          <h2 className="section-title">
            Interactive <strong>AI Console</strong>
          </h2>
          <p className="section-desc">
            Test and inspect technical competencies, workflow processes, and model architectures
            directly in real time. Tap any quick chip or run standard terminal commands.
          </p>
        </div>

        {/* Terminal Window Card */}
        <div
          className="terminal-window glass-box"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Mac / Unix Window Bar */}
          <div className="terminal-topbar">
            <div className="terminal-dots">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <div className="terminal-window-title">
              <span className="term-icon">⚡</span>
              <span>lalit@ai-workstation: ~/ai-core</span>
            </div>
            <div className="terminal-badge">zsh / python3.11</div>
          </div>

          {/* Quick-Action Chips for Touch / Mobile / Fast Exploration */}
          <div className="terminal-quick-chips">
            <span className="chips-label">Quick Commands:</span>
            {AVAILABLE_COMMANDS.map((c) => (
              <button
                key={c.cmd}
                type="button"
                className="term-chip-btn shine-effect"
                onClick={(e) => {
                  e.stopPropagation();
                  executeCommand(c.cmd);
                }}
              >
                ${c.cmd}
              </button>
            ))}
          </div>

          {/* Terminal Logs & Output Body */}
          <div className="terminal-body" ref={terminalBodyRef}>
            {history.map((item, idx) => {
              if (item.type === "system") {
                return (
                  <div key={idx} className="term-line term-system-msg">
                    <span className="term-sys-icon">ℹ</span>
                    <span>{item.text}</span>
                  </div>
                );
              }

              if (item.type === "input") {
                return (
                  <div key={idx} className="term-line term-input-echo">
                    <span className="term-prompt-prefix">lalit@ai-box:~$</span>
                    <span className="term-input-text">{item.text}</span>
                  </div>
                );
              }

              if (item.type === "error") {
                return (
                  <div key={idx} className="term-line term-error-msg">
                    <span className="term-err-icon">✕</span>
                    <span>{item.text}</span>
                  </div>
                );
              }

              return (
                <div key={idx} className="term-line term-output-block">
                  {item.content || item.text}
                </div>
              );
            })}

            {/* Active Command Prompt Line */}
            <div className="term-line term-prompt-line">
              <label htmlFor="terminal-input" className="term-prompt-prefix">
                lalit@ai-box:~$
              </label>
              <input
                id="terminal-input"
                ref={inputRef}
                type="text"
                className="term-input-field"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type a command (e.g. whoami, skills, models, stats)..."
                autoComplete="off"
                spellCheck="false"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InteractiveTerminal;
