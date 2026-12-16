export const categories = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI" },
  { id: "ml", label: "Machine Learning" },
  { id: "dl", label: "Deep Learning" },
  { id: "da", label: "Data Analyst" },
];

export const projects = [
  // --- AI ---
  {
    title: "CinemaMind-AI",
    category: "ai",
    description: "An AI-powered movie recommendation system leveraging natural language processing and embeddings.",
    technologies: ["Python", "NLP", "Embeddings", "Streamlit"],
    github: "https://github.com/Lalitmohan6376/CinemaMind-AI",
  },
  {
    title: "Database-Optimizer-Agent",
    category: "ai",
    description: "An AI agent to analyze database queries, suggest index optimizations, and enhance execution performance.",
    technologies: ["Python", "AI Agent", "SQL", "Database Tuning"],
    github: "https://github.com/Lalitmohan6376/Database-Optimizer-Agent",
    liveUrl: "https://database-optimizer-agent.vercel.app/",
  },
  {
    title: "gemma-3-1b-python-explainer-sft",
    category: "ai",
    description: "Supervised fine-tuning (SFT) of Gemma 3 1B to generate step-by-step explanations of Python code.",
    technologies: ["Python", "Gemma 3", "PyTorch", "LoRA", "Hugging Face"],
    github: "https://github.com/Lalitmohan6376/gemma-3-1b-python-explainer-sft",
  },

  // --- Machine Learning ---
  {
    title: "Database-ML-Suite",
    category: "ml",
    description: "Unified ML web application combining Random Forest models for database anomaly detection, query execution time, and vector index throughput.",
    technologies: ["Python", "Scikit-learn", "Random Forest", "Flask", "React"],
    github: "https://github.com/Lalitmohan6376/Database-ML-Suite",
    liveUrl: "https://database-ml-suite.vercel.app",
  },
  {
    title: "AI-Support-Ticket-System",
    category: "ml",
    description: "A machine learning based support ticket system using NLP models to classify, prioritize, and route customer tickets.",
    technologies: ["Python", "Machine Learning", "NLP", "Flask", "Classification"],
    github: "https://github.com/Lalitmohan6376/AI-Support-Ticket-System",
    liveUrl: "https://ai-support-ticket-system-rho.vercel.app/",
  },
  {
    title: "Database-optimzer-models",
    category: "ml",
    description: "Machine learning models predicting database query execution latency and resource bottlenecks.",
    technologies: ["Python", "Scikit-learn", "XGBoost", "Machine Learning"],
    github: "https://github.com/Lalitmohan6376/Database-optimzer-models",
  },
  {
    title: "Click-on-Ad-prediction",
    category: "ml",
    description: "Machine learning model to predict user click-through rate on digital advertisements based on behavior data.",
    technologies: ["Python", "Scikit-learn", "Classification", "Pandas"],
    github: "https://github.com/Lalitmohan6376/Click-on-Ad-prediction",
  },
  {
    title: "Intership-projects",
    category: "ml",
    description: "A collection of AI and machine learning projects developed during internship at Macenza.",
    technologies: ["Python", "Machine Learning", "Deep Learning", "Chatbots"],
    github: "https://github.com/Lalitmohan6376/Intership-projects",
  },
  {
    title: "Data-Science-ML-Projects",
    category: "ml",
    secondaryCategory: "da",
    description: "End-to-end data science and machine learning projects covering data analysis, feature engineering, and model training.",
    technologies: ["Python", "Data Science", "Scikit-learn", "Pandas", "Matplotlib"],
    github: "https://github.com/Lalitmohan6376/Data-Science-ML-Projects",
  },

  // --- Deep Learning ---
  {
    title: "multimodal-deepfake-detection",
    category: "dl",
    description: "Multimodal deepfake detection platform combining a Transfer Learning MobileNetV2 image classifier and a 40-band MFCC neural audio classifier.",
    technologies: ["Python", "TensorFlow", "Keras", "MobileNetV2", "Flask"],
    github: "https://github.com/Lalitmohan6376/multimodal-deepfake-detection",
    liveUrl: "https://multimodal-deepfake-detection-front.vercel.app",
  },
  {
    title: "Brain-Tumor-Detection",
    category: "dl",
    description: "Deep learning system using MobileNetV2, TensorFlow, and Grad-CAM heatmaps to classify brain MRI scans into four categories.",
    technologies: ["Python", "TensorFlow", "Keras", "MobileNetV2", "Grad-CAM"],
    github: "https://github.com/Lalitmohan6376/Brain-Tumor-Detection",
    liveUrl: "https://brain-tumor-detection-hazel.vercel.app/",
  },
  {
    title: "Credit-card-fraud-detection-",
    category: "dl",
    description: "Deep learning and machine learning models detecting fraudulent credit card transactions handling extreme class imbalance.",
    technologies: ["Python", "Deep Learning", "Scikit-learn", "SMOTE", "Classification"],
    github: "https://github.com/Lalitmohan6376/Credit-card-fraud-detection-",
  },
  {
    title: "LLM-Post-Training",
    category: "dl",
    description: "Deep learning workflows implementing SFT and DPO alignment for post-training language models.",
    technologies: ["Deep Learning", "PyTorch", "SFT", "DPO", "Hugging Face"],
    github: "https://github.com/Lalitmohan6376/LLM-Post-Training",
  },
  {
    title: "Landslide-Detection-AI",
    category: "dl",
    description: "Deep learning model analyzing satellite imagery to detect and forecast landslide risk areas.",
    technologies: ["Python", "Deep Learning", "CNN", "PyTorch", "Computer Vision"],
    github: "https://github.com/Lalitmohan6376/Landslide-Detection-AI",
  },
  {
    title: "Email-spam-Detection-Using-Artificial-Neural-Network-ANN",
    category: "dl",
    description: "An Artificial Neural Network (ANN) built to classify emails as spam or ham using text vectorization.",
    technologies: ["Python", "Deep Learning", "ANN", "Keras", "TensorFlow"],
    github: "https://github.com/Lalitmohan6376/Email-spam-Detection-Using-Artificial-Neural-Network-ANN",
  },
  {
    title: "Kannada-in-Everyday-Life",
    category: "dl",
    description: "Deep learning OCR and NLP pipeline for recognizing and translating everyday Kannada signage and text.",
    technologies: ["Python", "Deep Learning", "OCR", "NLP", "PyTorch"],
    github: "https://github.com/Lalitmohan6376/Kannada-in-Everyday-Life",
  },

  // --- Data Analyst ---
  {
    title: "PowerBI-Dashboards",
    category: "da",
    description: "Interactive business intelligence dashboards and data visualizations built in Power BI.",
    technologies: ["Power BI", "Dashboards"],
    github: "https://github.com/Lalitmohan6376/PowerBI-Dashboards",
  },
  {
    title: "Data-Analyst-Agent",
    category: "da",
    secondaryCategory: "ai",
    description: "An AI agent designed to automate exploratory data analysis, data cleaning, and statistical reporting.",
    technologies: ["Python", "AI Agent", "Pandas", "LLM"],
    github: "https://github.com/Lalitmohan6376/Data-Analyst-Agent",
    liveUrl: "https://data-analyst-agent-gules.vercel.app",
  },
];
