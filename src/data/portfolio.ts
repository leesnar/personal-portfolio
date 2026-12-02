import { figures, type ProjectFigure } from "./figures";

export type ProjectLink = {
  label: string;
  href: string;
};

export type FeaturedProject = {
  placement: "featured";
  slug: string;
  cardId: string;
  title: string;
  disciplines: string[];
  role: string;
  problem: string;
  contribution: string;
  finding: string;
  tools: string[];
  links: ProjectLink[];
  evidenceValue: string;
  evidenceLabel: string;
  evidenceSource: ProjectLink;
  figure?: ProjectFigure;
};

type AdditionalProject = {
  placement: "supporting" | "archive";
  slug: string;
  title: string;
  body: string;
  tools: string[];
  links: ProjectLink[];
};

const vinixRepo = "https://github.com/leesnar/network-intrusion-detection";
const airRepo = "https://github.com/leesnar/proyek-analisis-data";
const xaiPaper = "https://garuda.kemdiktisaintek.go.id/documents/detail/6714990";
const dashboard = "https://datastudio.google.com/reporting/84f35273-54e0-43ab-8299-20e5a075e41f";
const groundedragRepo = "https://github.com/leesnar/GroundedRAG";
const groundedragReport = "https://github.com/leesnar/GroundedRAG/blob/ae9719b5f633ccce393301ba0c04b59ed6b9ef06/eval/results/report.md";

const projects: (FeaturedProject | AdditionalProject)[] = [
  {
    placement: "featured",
    slug: "groundedrag",
    cardId: "work-groundedrag",
    title: "GroundedRAG — Citation-Grounded Aquaculture Assistant",
    disciplines: ["AI Engineering", "Generative AI"],
    role: "Independent project · AI Engineering",
    problem: "How can fish and shrimp farmers get reliable answers to husbandry, water-quality, disease, and feed questions?",
    contribution: "I built a citation-grounded RAG assistant over seven FAO/CGIAR technical documents, with a production FastAPI service and explicit abstention when sources do not support an answer.",
    finding: "On a 43-question benchmark (35 grounded, 8 unanswerable), mean faithfulness was 95.2% under an LLM judge; all 8 unanswerable questions were correctly refused.",
    tools: ["LLMs", "RAG", "FastAPI", "LangChain", "Chroma", "Hugging Face Spaces"],
    evidenceValue: "95.2%",
    evidenceLabel: "Mean faithfulness under an LLM judge. Separately, 8/8 unanswerable questions were correctly refused (43 questions: 35 grounded, 8 unanswerable).",
    evidenceSource: { label: "Evaluation report", href: groundedragReport },
    links: [
      { label: "View code", href: groundedragRepo },
      { label: "Demo page", href: "https://huggingface.co/spaces/snarrr/groundedRAG" },
      { label: "Evaluation report", href: groundedragReport },
    ],
  },
  {
    placement: "featured",
    slug: "xai-validation-framework",
    cardId: "work-xai",
    figure: figures.stability,
    title: "XAI Validation Framework — Explainable AI for Heart Disease Classification",
    disciplines: ["Machine Learning", "Explainable AI"],
    role: "Undergraduate thesis researcher · Universitas Brawijaya",
    problem: "Do explanations of a heart-disease classifier remain consistent when its inputs change slightly?",
    contribution: "On 303 records and 13 predictors, XGBoost recall was 92.86% (26/28 positives on a 61-record holdout). Mean Jaccard stability was 0.7184 for SHAP and 0.6103 for LIME, with Spearman correlation 0.7887.",
    finding: "Across 20 cases and 30 perturbations per case, SHAP retained a more consistent top-five feature set than LIME in the experiment.",
    tools: ["XGBoost", "SHAP", "LIME"],
    evidenceValue: "0.7184 / 0.6103",
    evidenceLabel: "Mean top-five Jaccard stability for SHAP / LIME across 20 cases and 30 perturbations per case.",
    evidenceSource: { label: "Published research", href: xaiPaper },
    links: [{ label: "Read publication", href: xaiPaper }],
  },
  {
    placement: "featured",
    slug: "network-intrusion-risk-scoring",
    cardId: "work-vinix7",
    figure: figures.executive,
    title: "VINIX7 — Network Intrusion Detection & Risk Scoring",
    disciplines: ["Data Analytics", "Applied Machine Learning"],
    role: "Data Analyst Intern · VINIX7, Group 1",
    problem: "Which labeled network connections should analysts prioritize for review?",
    contribution: "I analyzed 47,736 network records (25,192 labeled and 22,544 unlabeled) and developed a three-page Looker Studio dashboard as part of the internship team.",
    finding: "Random Forest accuracy was 99.80% on the 5,039-record validation subset. Isolation Forest flagged 2,520 records at contamination 0.10.",
    tools: ["Looker Studio", "Python", "scikit-learn", "Random Forest", "Isolation Forest"],
    evidenceValue: "99.80%",
    evidenceLabel: "Random Forest accuracy on the 5,039-record validation subset. Separately, Isolation Forest flagged 2,520 records at contamination 0.10.",
    evidenceSource: { label: "Looker Studio dashboard", href: dashboard },
    links: [
      { label: "View dashboard", href: dashboard },
      { label: "View code", href: vinixRepo },
    ],
  },
  {
    placement: "featured",
    slug: "food-image-classifier",
    cardId: "work-food-image",
    title: "Food Image Classifier",
    disciplines: ["Deep Learning", "Computer Vision"],
    role: "Independent deep-learning project",
    problem: "Can transfer learning adapt MobileNetV2 to a focused set of Food-101 classes?",
    contribution: "I adapted MobileNetV2 to three Food-101 classes and exported the classifier for browser and mobile use.",
    finding: "The project explores transfer learning and model export without presenting an unreconciled accuracy result.",
    tools: ["TensorFlow", "MobileNetV2", "Transfer Learning", "TensorFlow.js", "TFLite"],
    evidenceValue: "MobileNetV2",
    evidenceLabel: "Transfer learning for three Food-101 classes.",
    evidenceSource: { label: "View code", href: "https://github.com/leesnar/proyek-klasifikasi-gambar" },
    links: [{ label: "View code", href: "https://github.com/leesnar/proyek-klasifikasi-gambar" }],
  },
  {
    placement: "featured",
    slug: "pilahin",
    cardId: "work-pilahin",
    title: "Pilahin — Waste Classification",
    disciplines: ["Machine Learning", "Computer Vision"],
    role: "Model deployer · Coding Camp 2025 team project",
    problem: "How can a waste classifier provide predictions in a web application?",
    contribution: "I integrated TensorFlow.js predictions into the web application for uploaded images and webcam inputs as the team's model deployer.",
    finding: "The browser-based model integration supports both uploaded images and live-camera inputs.",
    tools: ["TensorFlow.js", "JavaScript"],
    evidenceValue: "TensorFlow.js",
    evidenceLabel: "Model predictions integrated into a web application.",
    evidenceSource: { label: "Team repository", href: "https://github.com/ArayaFeisa/Pilahin" },
    links: [{ label: "Team repository", href: "https://github.com/ArayaFeisa/Pilahin" }],
  },
  {
    placement: "featured",
    slug: "air-quality-analysis",
    cardId: "work-air-quality",
    figure: figures.airMonthly,
    title: "Air Quality Analysis",
    disciplines: ["Data Analytics", "Exploratory Data Analysis"],
    role: "Independent study · Dicoding / DBS",
    problem: "How did particulate pollution vary across seasons at Beijing’s Wanshouxigong station?",
    contribution: "I explored four years of hourly environmental measurements and built a dashboard to compare monthly distributions and pollutant correlations.",
    finding: "PM2.5 concentrations tended to be higher in winter at this station.",
    tools: ["Pandas", "Streamlit", "Seaborn"],
    evidenceValue: "Higher winter PM2.5",
    evidenceLabel: "Notebook plot of monthly PM2.5 (µg/m³) at Wanshouxigong, March 2013–February 2017",
    evidenceSource: { label: "Analysis notebook", href: figures.airMonthly.source },
    links: [
      { label: "Live demo", href: "https://submission-air-quality.streamlit.app/" },
      { label: "View code", href: airRepo },
    ],
  },
  {
    placement: "supporting",
    slug: "etl-data-pipeline",
    title: "ETL Data Pipeline",
    body: "I built a Python pipeline to clean and validate fashion product records, convert prices, and export to CSV, Google Sheets, and PostgreSQL.",
    tools: ["Python", "Pandas", "pytest"],
    links: [{ label: "View code", href: "https://github.com/leesnar/etl-data-pipeline" }],
  },
  {
    placement: "supporting",
    slug: "tokopedia-sentiment",
    title: "Tokopedia Review Sentiment",
    body: "I cleaned Indonesian app reviews, assigned sentiment labels with a lexicon, and compared LSTM, CNN, and bidirectional GRU classifiers.",
    tools: ["Python", "TensorFlow", "NLP"],
    links: [{ label: "View code", href: "https://github.com/leesnar/proyek-analisis-sentimen" }],
  },
  {
    placement: "archive",
    slug: "movie-recommender",
    title: "Movie Recommendation System",
    body: "A MovieLens prototype comparing content-based recommendations with collaborative filtering.",
    tools: ["scikit-learn", "TF-IDF"],
    links: [{ label: "View code", href: "https://github.com/leesnar/proyek-sistem-rekomendasi" }],
  },
  {
    placement: "archive",
    slug: "diabetes-risk",
    title: "Diabetes Risk Classification",
    body: "I compared KNN, Random Forest, and AdaBoost on the PIMA dataset and examined the predictors behind their classifications.",
    tools: ["scikit-learn"],
    links: [{ label: "View code", href: "https://github.com/leesnar/project-predictive-analytics" }],
  },
];

export const featuredProjects = projects.filter((project): project is FeaturedProject => project.placement === "featured");
export const supportingProjects = projects.filter((project): project is AdditionalProject => project.placement === "supporting");
export const archivedProjects = projects.filter((project): project is AdditionalProject => project.placement === "archive");
