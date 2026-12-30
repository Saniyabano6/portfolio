
// ======================================================
// SANIYA BANO — PORTFOLIO CONTENT
// Edit your content here. Everything on the page comes from this file.
// ======================================================

export const EMAIL = "shaikhsaniyabano6@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/saniya-bano-bba467316/";
export const GITHUB = "https://github.com/Saniyabano6";

// ======================================================
// PROJECT TYPE
// ======================================================

export type Project = {
  name: string;
  cat: string;
  stack: string;
  pts: string[];
  gh: string;
  number: string;
  eyebrow: string;
  description: string;
  live?: string;
  wip?: boolean;
};

// ======================================================
// PROJECTS
// ======================================================

export const PROJECTS: Project[] = [
  {
    number: "01",
    name: "DoAble",
    cat: "Full-stack",
    eyebrow: "Hyperlocal Marketplace",
    description:
      "A hyperlocal task marketplace connecting people who need things done with nearby service providers.",
    live: "https://doable-0svs.onrender.com",
    stack: "Python, FastAPI, PostgreSQL, JavaScript, Web Push, PWA",
    pts: [
      "Built a hyperlocal task marketplace where customers can post tasks, nearby providers can send offers, and customers can accept suitable offers.",
      "Developed FastAPI REST APIs with PostgreSQL, user authentication, salted PBKDF2 password hashing, task chat and admin endpoints.",
      "Implemented an installable Progressive Web App with service workers and push notifications for matching jobs."
    ],
    gh: "https://github.com/Saniyabano6/DoAble"
  },

  {
    number: "02",
    name: "HomeMuse",
    cat: "Full-stack",
    eyebrow: "E-commerce & Home Decor",
    description:
      "A multi-page home decor shopping experience with room-based discovery, product filtering and shopping features.",
    wip: true,
    stack: "JavaScript, HTML, CSS, Python, Supabase Auth, localStorage",
    pts: [
      "Developed a multi-page home decor store with room, category and product pages generated through a Python build script.",
      "Implemented client-side search, filters, sorting, shopping cart and wishlist with browser-based persistence.",
      "Integrated Supabase authentication for login, signup and password reset workflows."
    ],
    gh: "https://github.com/Saniyabano6/homemuse"
  },

  {
    number: "03",
    name: "News Research Tool",
    cat: "GenAI",
    eyebrow: "Retrieval-Augmented Generation",
    description:
      "An AI-powered research assistant that analyzes news articles and generates context-aware answers with source references.",
    live: "https://insightx-tool.streamlit.app/",
    stack: "Python, LangChain, FAISS, Groq, LLaMA-3.3-70B, HuggingFace, Streamlit",
    pts: [
      "Built a Retrieval-Augmented Generation pipeline that loads news URLs, splits content into chunks and creates HuggingFace embeddings.",
      "Used FAISS for semantic retrieval and Groq LLaMA-3.3-70B for generating context-aware answers.",
      "Implemented source references with RetrievalQAWithSourcesChain and developed an interactive Streamlit interface."
    ],
    gh: "https://github.com/Saniyabano6/Research-tool"
  },

  {
    number: "04",
    name: "Nexora AI",
    cat: "Full-stack",
    eyebrow: "Agentic AI Platform",
    description:
      "An AI agent management platform where users can create agents, connect tools and automate workflows.",
    wip: true,
    stack: "Next.js, TypeScript, shadcn/ui, Drizzle, PostgreSQL, NextAuth, Composio",
    pts: [
      "Building a platform where users can create and manage AI agents with individual configurations, conversations and tools.",
      "Implementing Google and GitHub authentication, per-user agent ownership and external tool integrations through Composio.",
      "Developing agent routines that collect user requirements and schedule automated tasks."
    ],
    gh: ""
  },

  {
    number: "05",
    name: "CineScope",
    cat: "ML",
    eyebrow: "Movie Recommendation System",
    description:
      "A content-based movie discovery application that recommends films using similarity scoring and genre information.",
    live: "https://aibasedmovie-recom-5.onrender.com",
    stack: "Python, FastAPI, Streamlit, TF-IDF, Cosine Similarity, TMDB API",
    pts: [
      "Developed a content-based movie recommendation system using TF-IDF vectorization and cosine similarity.",
      "Built an asynchronous FastAPI backend and Streamlit frontend with Trending, Popular, Top Rated, Upcoming, search and movie detail features.",
      "Integrated TMDB API for retrieving live movie information and deployed the application on Render."
    ],
    gh: "https://github.com/Saniyabano6/AIBasedMovie-recom"
  },

  {
    number: "06",
    name: "Student Performance Predictor",
    cat: "ML",
    eyebrow: "Predictive Machine Learning",
    description:
      "A machine learning application that predicts student performance using a modular regression pipeline.",
    stack: "Python, Flask, Scikit-learn, XGBoost, CatBoost, Pandas",
    pts: [
      "Designed a modular machine learning pipeline covering data ingestion, transformation, model training and prediction.",
      "Evaluated 8 regression algorithms using GridSearchCV and selected the best-performing model based on R2 score.",
      "Saved trained preprocessing and model artifacts and integrated predictions through a Flask web application."
    ],
    gh: "https://github.com/Saniyabano6/MLProject"
  },

  {
    number: "07",
    name: "Zomato EDA",
    cat: "Data",
    eyebrow: "Exploratory Data Analysis",
    description:
      "An exploratory data analysis project uncovering restaurant trends, ratings, pricing patterns and customer preferences.",
    stack: "Python, Pandas, NumPy, Matplotlib, Seaborn, Jupyter Notebook",
    pts: [
      "Cleaned and processed restaurant datasets, including handling missing values and preparing data for analysis.",
      "Performed univariate and bivariate analysis of ratings, average cost, locations and cuisine popularity.",
      "Created visualizations and extracted business insights from restaurant data."
    ],
    gh: "https://github.com/Saniyabano6/ExploratoryDataAnalysis"
  },

  {
    number: "08",
    name: "House Price Prediction",
    cat: "ML",
    eyebrow: "Regression & Model Optimization",
    description:
      "A regression-based machine learning project for estimating house prices through feature engineering and model optimization.",
    stack: "Python, Scikit-learn, HistGradientBoostingRegressor, GridSearchCV",
    pts: [
      "Developed a regression pipeline with missing-value imputation, ordinal encoding, one-hot encoding and feature scaling.",
      "Optimized HistGradientBoostingRegressor using GridSearchCV and cross-validation.",
      "Evaluated model performance using RMSE and R2 score and generated feature importance visualizations."
    ],
    gh: ""
  },

  {
    number: "09",
    name: "Flight Fare Predictor",
    cat: "ML",
    eyebrow: "Flight Price Prediction",
    description:
      "An interactive machine learning application that predicts flight ticket prices based on flight-related input features.",
    live: "https://flightfarepredictor.streamlit.app/",
    stack: "Python, Scikit-learn, Pandas, NumPy, Streamlit",
    pts: [
      "Developed a machine learning application for estimating flight ticket prices from user-provided flight details.",
      "Used a trained Scikit-learn model and preprocessing artifacts to generate predictions.",
      "Built an interactive Streamlit interface for entering flight information and viewing predicted fares."
    ],
    gh: ""
  }
];

// ======================================================
// SKILLS
// ======================================================

export const SKILLS: Record<string, string[]> = {
  GenAI: [
    "LangChain",
    "RAG",
    "FAISS",
    "ChromaDB",
    "HuggingFace Embeddings",
    "Groq",
    "OpenAI",
    "Prompt Engineering",
    "LLM Applications",
    "Agentic AI"
  ],

  "Machine Learning": [
    "Scikit-learn",
    "XGBoost",
    "CatBoost",
    "TensorFlow",
    "PyTorch",
    "Pipelines",
    "GridSearchCV",
    "Feature Engineering",
    "Model Evaluation"
  ],

  Data: [
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "Exploratory Data Analysis",
    "SQL"
  ],

  Web: [
    "React.js",
    "TypeScript",
    "JavaScript",
    "Next.js",
    "FastAPI",
    "Flask",
    "Streamlit",
    "HTML",
    "CSS"
  ],

  Languages: [
    "Python",
    "C",
    "C++",
    "JavaScript",
    "TypeScript",
    "SQL"
  ],

  "Databases and tools": [
    "PostgreSQL",
    "MongoDB",
    "SQL Server",
    "Supabase",
    "Git",
    "GitHub",
    "Render",
    "Streamlit Cloud",
    "VS Code"
  ]
};

// ======================================================
// EDUCATION & EXPERIENCE JOURNEY
// ======================================================

export const JOURNEY = [
  {
    t: "Diploma in Computer Science and Engineering",
    s: "Government Girls Polytechnic, Bahraich | 2022–2025 | 81%, Rank 1"
  },

  {
    t: "Software Development Intern — 45-Day Industrial Training",
    s: "Full-stack web development, database connectivity, CRUD operations and UI optimization."
  },

  {
    t: "B.Tech in Electronics Engineering",
    s: "Harcourt Butler Technical University, Kanpur | 2025–2028 | All India Rank 33 in CUET-UG 2025"
  },

  {
    t: "Web Development Head",
    s: "Association of Electronics Engineering, HBTU Kanpur | Led the team on technical projects and events."
  }
];
