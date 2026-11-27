/* ===== EDIT THIS FILE TO UPDATE YOUR PORTFOLIO =====
   Add a project: copy one object in PROJECTS, paste it, change the fields.
   Add a category: add one object to CATEGORIES and extend CategoryId in types.ts.
   Text in [square brackets] shows as a yellow to-do on the page. */
import type { Category, Job, Project, Seo, SocialLink } from "./types";

export const PROFILE = {
  name: "Sheher Bano",
  kicker: "Python · Machine Learning · Data Science · NLP & RAG",
  headline: "Junior AI/ML Engineer | Python, Machine Learning & AI Automation",
  intro:
    "Computer Science graduate building practical AI applications, machine learning solutions, and automation workflows using Python, RAG, and n8n.",
  about: [
    "I'm a Computer Science graduate from Gilgit-Baltistan, currently based in Rawalpindi, Pakistan. I'm interested in machine learning, NLP, Generative AI, and AI automation.",
    "I've worked on practical projects involving data preparation, machine learning, RAG-based applications, and workflow automation.",
    "My final-year project, HakimAI, involved developing a medicinal plant information and recommendation application using Python, Flask, and FAISS with retrieval-augmented generation. I contributed to collecting and preparing the dataset, the retrieval pipeline, and backend integration.",
    "I've also built projects such as FreshCart AI Support, a RAG-based customer support prototype, and Internlytic, an n8n workflow automation system.",
    "I'm looking for entry-level opportunities where I can apply my technical skills, contribute to real projects, and continue growing as an AI/ML engineer.",
  ],
  degree: "BS Computer Science",
  university: "University of Baltistan, Skardu",
  graduated: "January 2026",
  cgpa: "3.65",
  coursework:
    "Artificial Intelligence, Machine Learning, Data Structures and Algorithms, Algorithm Analysis and Design, Object-Oriented Programming, Software Construction, Web Development",
  location: "Rawalpindi, Pakistan",
  looking: "Entry-level AI/ML, Python, Data Science, and AI Automation roles, plus practical freelance projects",
  github: "https://github.com/sheherbano313",
  linkedin: "https://www.linkedin.com/in/sheherbano05",
  youtube: "https://www.youtube.com/watch?v=8hIgsH4I63k",
  email: "sheherbano6231@gmail.com",
  cv: "/cv.pdf", // put your CV in the public/ folder with this name — button hides while the file is missing
};

export const SOCIALS: SocialLink[] = [
  { label: "GitHub", url: PROFILE.github },
  { label: "LinkedIn", url: PROFILE.linkedin },
  { label: "YouTube", url: PROFILE.youtube },
  { label: "Email", url: `mailto:${PROFILE.email}` },
];

// Canonical URL and social-share image. Replace og-image.png with a real
// 1200x630 image placed in public/ (e.g. public/og-image.png).
export const SEO: Seo = {
  url: "https://sheherbano.vercel.app",
  ogImage: "https://sheherbano.vercel.app/og-image.png",
};

export const CATEGORIES: Category[] = [
  { id: "genai", name: "Generative AI & RAG", blurb: "Retrieval-augmented generation and language-model applications." },
  { id: "automation", name: "Automation & n8n", blurb: "Workflow automation with n8n, APIs, Google Workspace, and JavaScript." },
  { id: "ml", name: "Machine Learning", blurb: "Classification, regression, model training, and evaluation." },
  { id: "ds", name: "Data Science", blurb: "Data cleaning, exploration, and practical analysis in Python." },
  { id: "ai", name: "AI & NLP", blurb: "AI applications, pattern recognition, and intelligent systems." },
];

// Optional fields per project (leave out until you have real content — they stay hidden):
//   problem:  "What real problem this solves"
//   approach: "How you approached it (methods, tools, pipeline)"
//   result:   "Measurable outcome (leave blank rather than guessing)"
export const PROJECTS: Project[] = [
  {
    cat: "genai",
    title: "FreshCart AI Support",
    desc: "A RAG-based customer support prototype that retrieves relevant historical tickets with FAISS and drafts a reply using a local Qwen2.5 model. I built the FastAPI retrieval service, n8n workflows, error logging, and evaluation notes. The project remains a prototype, not a production support system.",
    tech: ["Python", "FastAPI", "FAISS", "Sentence Transformers", "n8n", "Ollama", "Qwen2.5"],
    github: "https://github.com/sheherbano313/Ezitech-AI-Internship",
    demo: "https://www.youtube.com/watch?v=8hIgsH4I63k",
    shots: ["https://i.ytimg.com/vi/8hIgsH4I63k/hqdefault.jpg"],
  },
  {
    cat: "genai",
    title: "HakimAI",
    desc: "A medicinal plant information and recommendation application for Gilgit-Baltistan. I collected and prepared the plant dataset, contributed to the FAISS retrieval pipeline, and helped connect the Flask backend to the React Native app.",
    tech: ["Python", "Flask", "FAISS", "RAG", "NLP", "React Native", "Expo"],
    github: "https://github.com/sheherbano313/v1-hakimai",
  },
  {
    cat: "automation",
    title: "Internlytic – Internship Operations Automation",
    desc: "Two n8n workflows for internship operations: scheduled deadline reminders through Google Sheets and Gmail, and certificate eligibility checks with JavaScript validation. I built and exported both workflows, with results and audit logs written back to Sheets.",
    tech: ["n8n", "JavaScript", "Google Sheets", "Gmail", "Workflow Automation"],
    github: "https://github.com/sheherbano313/n8n_Project",
    shots: [
      "https://raw.githubusercontent.com/sheherbano313/n8n_Project/main/ScreenShot/email.png",
      "https://raw.githubusercontent.com/sheherbano313/n8n_Project/main/ScreenShot/admin_notification.png",
      "https://raw.githubusercontent.com/sheherbano313/n8n_Project/main/ScreenShot/execution_log.png",
    ],
  },
  {
    cat: "ml",
    title: "NeuraForge",
    desc: "An ongoing practice repository for classical machine learning and deep learning. It covers preprocessing, regression, classification, model evaluation, artificial neural networks, CNNs, and introductory transfer-learning experiments.",
    tech: ["Python", "Scikit-learn", "PyTorch", "CNN", "Transfer Learning", "Jupyter Notebook"],
    github: "https://github.com/sheherbano313/NeuraForge",
  },
  {
    cat: "ml",
    title: "Dog Breed Prediction",
    desc: "A supervised machine-learning exercise that predicts dog breeds using Python, Pandas, and Scikit-learn.",
    tech: ["Python", "Pandas", "Scikit-learn", "Jupyter Notebook"],
    github: "https://github.com/sheherbano313/Data_Science_Project",
  },
  {
    cat: "ds",
    title: "PAN Card Tampering Detection",
    desc: "A Python image-comparison exercise that checks whether a PAN card image has been altered using preprocessing and structural similarity scoring.",
    tech: ["Python", "OpenCV", "scikit-image", "Jupyter Notebook"],
    github: "https://github.com/sheherbano313/Data_Science_Project/tree/main/PanCardTempered",
  },
  {
    cat: "ai",
    title: "SoftGrowTech AI Projects",
    desc: "Python AI exercises from the SoftGrowTech internship covering rule-based chatbots, spam detection, classification, and recommendation techniques.",
    tech: ["Python", "Naive Bayes", "Rule-based Systems"],
    github: "https://github.com/sheherbano313/SoftGrowTech-AI",
  },
];

export const SKILLS: Record<string, string[]> = {
  Programming: ["Python", "C++", "JavaScript", "Java", "SQL"],
  "Machine Learning": ["Scikit-learn", "Classification", "Regression", "Model Training", "Model Evaluation"],
  "Deep Learning": ["ANN", "CNN", "Transfer Learning Fundamentals", "PyTorch"],
  "AI and NLP": ["RAG", "FAISS", "Transformers", "NLP Fundamentals"],
  "Data Science": ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Data Preprocessing", "EDA"],
  Automation: ["n8n", "JavaScript", "Google Sheets", "Gmail"],
  "Frameworks and Tools": ["Flask", "FastAPI", "Ollama", "Git", "GitHub", "Jupyter Notebook"],
};

export const CERTIFICATIONS: string[] = [
  "Programming for Everybody — University of Michigan (Coursera)",
  "Create Your First Python Program — Coursera",
];

export const EXPERIENCE: Job[] = [
  {
    role: "AI Intern (Trial Week), Ezitech Software House (Pvt.) Ltd.",
    when: "November 2026 | Remote",
    points: [
      "Selected for a one-week AI internship trial. Built a RAG-based customer support workflow (FreshCart) using Python, FastAPI, FAISS, n8n, and Ollama (Qwen2.5 1.5B).",
      "Connected document retrieval with AI-generated responses.",
      "Tested the workflow on 10 customer scenarios and documented limitations.",
      "Prepared deployment instructions.",
      "Completed all three assigned tasks with approval and a score of 100/100.",
    ],
    link: "https://github.com/sheherbano313/Ezitech-AI-Internship",
  },
  {
    role: "Frontend Developer Intern, In Touch Solutions, Skardu",
    when: "Oct 2024 – Jan 2025 · 3 months",
    points: [
      "Built and refined responsive user interfaces with HTML, CSS, and JavaScript, following design specifications.",
      "Worked with teammates to integrate frontend components with backend APIs.",
      "Debugged UI issues and made usability improvements, using Git for version control.",
    ],
  },
  {
    role: "AI Intern, SoftGrowTech",
    when: "5 Jul – 5 Aug · 1 month",
    points: [
      "Built small Python AI projects on classification, pattern recognition, decision-making, and recommendation techniques.",
      "Organised and published the work week by week on GitHub.",
    ],
    link: "https://github.com/sheherbano313/SoftGrowTech-AI",
  },
  {
    role: "Intern, Syntecxhub",
    when: "10 Jul – 15 Aug · 1 month",
    points: [
      "Completed weekly assignments and hands-on Python implementations.",
      "Kept the work organised week by week on GitHub.",
    ],
    link: "https://github.com/sheherbano313/Syntecxhub_-Projects",
  },
];
