export type ProjectCategory = "all" | "ai-agents" | "ml-quant" | "systems";

export interface FeaturedProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  status: string;
  statusTone: "butter" | "cobalt" | "coral";
  category: Exclude<ProjectCategory, "all">;
  year: string;
  role: string;
  summary: string;
  details: string[];
  architecture: string;
  tags: string[];
  artwork: "patchwork" | "mint" | "bank-nifty" | "adaptive-irt" | "formula1";
  githubUrl?: string;
  liveNote?: string;
  highlight?: boolean;
}

export interface LabProject {
  id: string;
  title: string;
  repoName: string;
  description: string;
  language: string;
  category: "ml-data" | "creative" | "systems";
  accent: "butter" | "cobalt" | "coral";
  url: string;
  badge: string;
}

export interface CurrentBuildItem {
  id: string;
  title: string;
  tag: string;
  status: string;
  progress: number;
  note: string;
  stack: string[];
  accent: "butter" | "cobalt" | "coral";
}

export const SITE_CONFIG = {
  name: "Nishka Mehta",
  handle: "Nishka2111",
  role: "AI Developer & Software Engineer",
  location: "India",
  email: "nishka@nishkamehta.dev",
  github: "https://github.com/Nishka2111",
  linkedin: "https://www.linkedin.com/in/nishka-mehta",
  mascotName: "Pip",
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "patchwork",
    index: "01",
    title: "Patchwork",
    subtitle: "Evidence-Backed AI Codebase Investigator",
    status: "ACTIVE BUILD",
    statusTone: "cobalt",
    category: "ai-agents",
    year: "2026",
    role: "Creator & AI Systems Engineer",
    summary:
      "An AI-powered codebase investigator built with RAG, local embeddings, ChromaDB, and a LangGraph agent to investigate, debug, and analyze repositories with exact file and line citations.",
    details: [
      "Indexes multi-language repositories locally using chunked AST-aware spans and local embedding models stored in ChromaDB.",
      "Orchestrates iterative multi-hop investigation through a stateful LangGraph agent that plans queries, cross-checks symbols, and verifies claims before answering.",
      "Outputs grounded explanations where every architectural claim links back to verified file paths and line ranges.",
    ],
    architecture: "Query Planner → Local Embeddings → ChromaDB Vector Store → LangGraph Verification Loop → Line-Cited Report",
    tags: ["LangGraph", "RAG", "ChromaDB", "Local Embeddings", "Python"],
    artwork: "patchwork",
    highlight: true,
    liveNote: "Zero cloud lock-in local retrieval pipeline",
  },
  {
    id: "mint",
    index: "02",
    title: "Mint",
    subtitle: "AI Financial Assistant for Grow Mint",
    status: "SHIPPED",
    statusTone: "butter",
    category: "ai-agents",
    year: "2025",
    role: "AI Developer",
    summary:
      "An AI-powered financial chatbot built for the Grow Mint application, translating complex portfolio data and personal finance queries into clear, actionable conversations.",
    details: [
      "Designed conversational intent routing and structured financial context retrieval tailored for retail investors and Grow Mint users.",
      "Built guardrails and crisp response formatting so users can inspect allocations, spending breakdowns, and goal insights naturally.",
      "Focused on low-latency turn handoffs and approachable micro-copy rather than overwhelming spreadsheet dumps.",
    ],
    architecture: "User Intent → Financial Context Router → Grounded Prompt Layer → Structured Insight Cards",
    tags: ["Conversational AI", "FinTech", "LLM UX", "Python", "API Design"],
    artwork: "mint",
    liveNote: "Built for Grow Mint app",
  },
  {
    id: "bank-nifty",
    index: "03",
    title: "Bank Nifty Options ML",
    subtitle: "Quantitative Signal & Options Modeling",
    status: "QUANT ML",
    statusTone: "coral",
    category: "ml-quant",
    year: "2025",
    role: "ML Contributor",
    summary:
      "Contributed to a machine learning pipeline engineered to detect potential profitable trading opportunities and regime shifts in Bank Nifty index options.",
    details: [
      "Engineered domain features around volatility skew, intraday momentum windows, open-interest deltas, and expiry-cycle behavior.",
      "Evaluated classification and probability-calibration baselines with strict time-series walk-forward splits to avoid lookahead leakage.",
      "Built diagnostic evaluation views highlighting risk-adjusted hit rates across high-volatility sessions.",
    ],
    architecture: "Market Tick & OI Features → Time-Series Validation → Gradient & Ensemble Classifiers → Signal Confidence",
    tags: ["Machine Learning", "Options Data", "Feature Engineering", "Time Series", "Python"],
    artwork: "bank-nifty",
    liveNote: "Walk-forward validated signals",
  },
  {
    id: "adaptive-diagnostic-engine",
    index: "04",
    title: "Adaptive Diagnostic Engine",
    subtitle: "IRT-Powered Dynamic Student Assessment",
    status: "OPEN SOURCE",
    statusTone: "cobalt",
    category: "systems",
    year: "2026",
    role: "Sole Author",
    summary:
      "An AI-driven adaptive diagnostic engine powered by FastAPI, MongoDB, and Item Response Theory (IRT) to dynamically calibrate assessment difficulty in real time.",
    details: [
      "Models learner ability theta (θ) after every question response using Item Response Theory rather than static fixed-order quizzes.",
      "Persists session telemetry, item discrimination parameters, and skill mastery snapshots cleanly in MongoDB via FastAPI.",
      "Generates targeted diagnostic summaries pinpointing conceptual gaps in fewer questions.",
    ],
    architecture: "FastAPI Engine → IRT Ability Estimator (θ) → MongoDB Question Bank → Adaptive Next-Item Selector",
    tags: ["FastAPI", "MongoDB", "Item Response Theory", "Python", "EdTech AI"],
    artwork: "adaptive-irt",
    githubUrl: "https://github.com/Nishka2111/adaptive-diagnostic-engine",
    liveNote: "github.com/Nishka2111",
  },
  {
    id: "formula1-ml",
    index: "05",
    title: "F1 Race Prediction ML",
    subtitle: "Podium Forecasting & Telemetry Trends",
    status: "OPEN SOURCE",
    statusTone: "butter",
    category: "ml-quant",
    year: "2025",
    role: "Sole Author",
    summary:
      "Machine learning model predicting Formula 1 podium finishes from historical race telemetry, qualifying pace, and circuit characteristics with driver trend visualizations.",
    details: [
      "Aggregates multi-season qualifying deltas, constructor reliability, and track history into clean predictive features.",
      "Compares ensemble classifiers against podium probability benchmarks and plots driver form trajectories across circuits.",
    ],
    architecture: "Race & Qualifying Data → Feature Pipeline → Podium Classifier → Driver Form Visuals",
    tags: ["Scikit-Learn", "Data Visualization", "Predictive Modeling", "Python"],
    artwork: "formula1",
    githubUrl: "https://github.com/Nishka2111/formula1-race-prediction-ml",
    liveNote: "github.com/Nishka2111",
  },
];

export const LAB_PROJECTS: LabProject[] = [
  {
    id: "concrete-strength",
    title: "Concrete Strength Prediction",
    repoName: "Concrete-strength-prediction",
    description:
      "Regression-based neural network implemented in PyTorch to predict concrete compressive strength from material composition features.",
    language: "Python",
    category: "ml-data",
    accent: "cobalt",
    url: "https://github.com/Nishka2111/Concrete-strength-prediction",
    badge: "PYTORCH",
  },
  {
    id: "cmiygl-id-gen",
    title: "CMIYGL ID Generator",
    repoName: "Call-me-if-you-get-lost-ID-generator-",
    description:
      "Playful TypeScript interactive passport-style ID card generator inspired by editorial print typography.",
    language: "TypeScript",
    category: "creative",
    accent: "butter",
    url: "https://github.com/Nishka2111/Call-me-if-you-get-lost-ID-generator-",
    badge: "CREATIVE",
  },
  {
    id: "secret-message-decoder",
    title: "Secret Message Decoder",
    repoName: "Secret-Message-Decoder",
    description:
      "Python script that parses coordinate-based character tables from a published Google Doc and reconstructs hidden ASCII messages on a 2D grid.",
    language: "Python",
    category: "systems",
    accent: "coral",
    url: "https://github.com/Nishka2111/Secret-Message-Decoder",
    badge: "PARSER",
  },
  {
    id: "ml-intrusion-detection",
    title: "ML Intrusion Detection",
    repoName: "ml-intrusion-detection",
    description:
      "Machine learning experiment classifying anomalous network traffic patterns for intrusion detection benchmarks.",
    language: "Jupyter Notebook",
    category: "ml-data",
    accent: "coral",
    url: "https://github.com/Nishka2111/ml-intrusion-detection",
    badge: "SECURITY ML",
  },
  {
    id: "trader-behaviour",
    title: "Trader Behaviour Insights",
    repoName: "trader_behaviour_insights",
    description:
      "Exploratory quantitative analysis uncovering behavioral biases, timing clusters, and risk patterns across trade histories.",
    language: "Python",
    category: "ml-data",
    accent: "butter",
    url: "https://github.com/Nishka2111/trader_behaviour_insights",
    badge: "QUANT EDA",
  },
  {
    id: "connect-4-cli",
    title: "Terminal Connect 4",
    repoName: "connect-4",
    description:
      "A crisp mini Connect 4 game built for the terminal with turn validation and win-state board scanning.",
    language: "Python",
    category: "creative",
    accent: "cobalt",
    url: "https://github.com/Nishka2111/connect-4",
    badge: "CLI GAME",
  },
  {
    id: "spam-classifier",
    title: "Spam Email Classifier NLP",
    repoName: "spam-email-classifier-nlp",
    description:
      "Classical NLP pipeline combining TF-IDF vectorization with a Naive Bayes classifier for fast spam filtering.",
    language: "Python",
    category: "ml-data",
    accent: "cobalt",
    url: "https://github.com/Nishka2111/spam-email-classifier-nlp",
    badge: "NLP",
  },
  {
    id: "task-management-api",
    title: "Team Task Management API",
    repoName: "Team-Task-Management-API",
    description:
      "Structured backend service for organizing team tasks, ownership states, and clean REST endpoints.",
    language: "Python",
    category: "systems",
    accent: "butter",
    url: "https://github.com/Nishka2111/Team-Task-Management-API",
    badge: "BACKEND",
  },
  {
    id: "image-no-opencv",
    title: "Image Classification (No OpenCV)",
    repoName: "image-classification-without-openCV",
    description:
      "Exploring pixel array transforms and image classification fundamentals from scratch without OpenCV abstractions.",
    language: "Jupyter Notebook",
    category: "ml-data",
    accent: "coral",
    url: "https://github.com/Nishka2111/image-classification-without-openCV",
    badge: "VISION",
  },
];

export const SKILL_GROUPS = [
  {
    label: "AI & AGENTS",
    accent: "cobalt" as const,
    items: ["LangGraph", "RAG Pipelines", "ChromaDB", "Local Embeddings", "Prompt Engineering", "Evals"],
  },
  {
    label: "ML & DATA SCIENCE",
    accent: "butter" as const,
    items: ["PyTorch", "Scikit-Learn", "Pandas & NumPy", "Time-Series Modeling", "NLP / TF-IDF", "IRT"],
  },
  {
    label: "ENGINEERING & WEB",
    accent: "coral" as const,
    items: ["Python", "TypeScript", "Next.js", "FastAPI", "MongoDB", "Tailwind CSS"],
  },
];

export const CURRENTLY_BUILDING: CurrentBuildItem[] = [
  {
    id: "patchwork-v2",
    title: "Patchwork Multi-Repo Graph",
    tag: "AI AGENTS",
    status: "IN PROGRESS",
    progress: 78,
    note: "Refining AST-chunked retrieval and automated citation verification tests inside LangGraph so every answer proves its line numbers.",
    stack: ["LangGraph", "ChromaDB", "Tree-sitter"],
    accent: "cobalt",
  },
  {
    id: "local-evals",
    title: "Tiny Local Embedding Bench",
    tag: "EXPERIMENTS",
    status: "BENCHMARKING",
    progress: 54,
    note: "Comparing lightweight open-weight embedding models on code search recall vs latency on Apple Silicon.",
    stack: ["Python", "Local LLMs", "Recall@K"],
    accent: "butter",
  },
  {
    id: "pixel-tools",
    title: "Editorial Pixel Micro-UIs",
    tag: "CRAFT",
    status: "TINKERING",
    progress: 65,
    note: "Designing tactile developer interfaces that feel warm, human, and playful without sacrificing engineering clarity.",
    stack: ["Next.js", "Motion", "SVG Pixel Art"],
    accent: "coral",
  },
];
