import { resumeUrl } from "./resume";

export const personal = {
  name: "Mansi Siddhanti",
  tagline:
    "Driven by curiosity, powered by creativity, and inspired by possibilities. I love transforming ideas into meaningful experiences through technology and innovation.",
  role: "AI & Data Science Engineer",
  /** Shown in the hero badge */
  availability: "Open to Data Science, ML & AI roles",
  bio: [
    "I’m an AI & Data Science engineer who enjoys the whole journey: cleaning and modelling data, building and evaluating models, and shipping the dashboard or app that puts the results in front of people.",
    "At Finlabs India I built a full-stack JIRA analytics platform with Python, PostgreSQL, FastAPI and React. At Stomatobot Technology I developed a real-time video monitoring system with OpenCV. Alongside that, I’ve built projects with LLM agents and RAG, deep learning, YOLO object detection and IoT-driven machine learning.",
  ],
  location: "Pune, India",
  email: "siddhantimansi11@gmail.com",
  phone: "+91 95299 03062",
  github: "https://github.com/MansiSiddhanti",
  githubHandle: "github.com/MansiSiddhanti",
  linkedin: "https://linkedin.com/in/mansisiddhanti",
  linkedinHandle: "linkedin.com/in/mansisiddhanti",
  resumeUrl,
};

export const experience = [
  {
    id: 1,
    role: "AI/ML Intern",
    company: "Finlabs India Pvt Ltd",
    period: "Jun 2026 – Oct 2026",
    location: "Pune, India",
    bullets: [
      "Built a full-stack JIRA analytics dashboard to analyse resource allocation, project effort, employee utilisation, epic performance and worklog trends from monthly JIRA reports.",
      "Engineered data processing pipelines with Python, Pandas, SQLAlchemy and PostgreSQL, maintaining historical upload records and serving dynamic analytics through FastAPI REST APIs.",
      "Developed a React dashboard (Vite, Tailwind CSS, Recharts) with KPIs, filters and historical views.",
    ],
  },
  {
    id: 2,
    role: "Data Science Intern",
    company: "Stomatobot Technology Pvt Ltd",
    period: "Jan 2025 – Jun 2025",
    location: "Pune, India",
    bullets: [
      "Engineered a real-time CCTV health monitoring system with OpenCV to detect video loss, frozen or corrupted frames, and low-visibility conditions.",
      "Reduced false detection alerts by 30% while developing automated logging and repair components for a video quality assurance framework.",
    ],
  },
];

export type SkillTier = "core" | "proficient" | "familiar";

export interface SkillItem {
  name: string;
  tier: SkillTier;
}

export const skills: { category: string; items: SkillItem[] }[] = [
  {
    category: "Languages & Data",
    items: [
      { name: "Python", tier: "core" },
      { name: "SQL", tier: "core" },
      { name: "Pandas", tier: "core" },
      { name: "NumPy", tier: "core" },
      { name: "PostgreSQL", tier: "proficient" },
      { name: "SQLAlchemy", tier: "proficient" },
      { name: "Supabase", tier: "proficient" },
      { name: "SQLite", tier: "proficient" },
      { name: "Tableau", tier: "proficient" },
      { name: "Jupyter Notebook", tier: "proficient" },
      { name: "Matplotlib", tier: "proficient" },
      { name: "C", tier: "familiar" },
      { name: "C++", tier: "familiar" },
    ],
  },
  {
    category: "Machine Learning",
    items: [
      { name: "Scikit-learn", tier: "core" },
      { name: "Predictive modeling", tier: "core" },
      { name: "PyTorch", tier: "proficient" },
      { name: "CNNs", tier: "proficient" },
      { name: "Transfer learning", tier: "proficient" },
      { name: "TensorFlow", tier: "familiar" },
    ],
  },
  {
    category: "Generative AI & Computer Vision",
    items: [
      { name: "RAG", tier: "core" },
      { name: "OpenCV", tier: "core" },
      { name: "LLMs", tier: "proficient" },
      { name: "Prompt engineering", tier: "proficient" },
      { name: "Ollama", tier: "proficient" },
      { name: "AI agents & tool calling", tier: "proficient" },
      { name: "ChromaDB", tier: "proficient" },
      { name: "Sentence Transformers", tier: "proficient" },
      { name: "YOLO", tier: "proficient" },
      { name: "Image processing", tier: "proficient" },
      { name: "Roboflow", tier: "familiar" },
    ],
  },
  {
    category: "Development & Tools",
    items: [
      { name: "FastAPI", tier: "core" },
      { name: "REST APIs", tier: "core" },
      { name: "Pydantic", tier: "proficient" },
      { name: "Pytest", tier: "familiar" },
      { name: "React.js", tier: "proficient" },
      { name: "Streamlit", tier: "proficient" },
      { name: "Git", tier: "proficient" },
      { name: "Recharts", tier: "familiar" },
      { name: "Tailwind CSS", tier: "familiar" },
    ],
  },
];

export interface Challenge {
  problem: string;
  solution: string;
}

export interface Project {
  id: number;
  title: string;
  icon: string;
  tagline: string;
  /** One-line scope for recruiters / hiring managers */
  ownership: string;
  description: string;
  tech: string[];
  featured: boolean;
  status: "Live" | "Completed" | "In Progress";
  period: string;
  problemStatement: string;
  architecture: string;
  features: string[];
  challenges: Challenge[];
  impact: string[];
  live: string | null;
  /** Repository link; null for private / company code */
  github: string | null;
}

export const projects: Project[] = [
  {
    id: 8,
    title: "AI Email Management Agent",
    icon: "MailCheck",
    tagline: "Local AI email triage with a tool-calling agent and human approval",
    ownership: "Built end to end: LLM pipeline, priority engine, tool-calling agent, FastAPI backend, React dashboard and tests",
    description:
      "Classifies and summarises emails with Llama 3.2 on Ollama, scores priority with deterministic Python rules, drafts context-aware replies, and answers natural-language questions through an agent that calls validated tools. Nothing is sent without approval.",
    tech: ["Python", "Ollama", "Llama 3.2", "FastAPI", "Pydantic", "SQLite", "React", "Pytest"],
    featured: true,
    status: "Completed",
    period: "Dec 2026",
    problemStatement:
      "Inboxes mix interview invitations, work requests, bills and promotions, and deciding what matters and replying takes time. Sending private email to a hosted LLM isn't always acceptable, and an AI that writes replies must never invent dates or commitments, or send anything on its own.",
    architecture:
      "Each email goes through one structured LLM call (Pydantic schema) that returns category, intent, summary, deadline and action items. Python then checks the deadline appears in the email, quarantines prompt-injection attempts and computes a 0–100 priority score. A second call drafts a reply only when one is needed. A tool-calling agent answers questions like “which interview deadlines are coming up?” by choosing from nine registered tools; every call is validated before it runs. Conversation memory lives in SQLite, and a React dashboard handles review and approval.",
    features: [
      "Single structured LLM call for classification, intent detection and summarisation",
      "Explainable priority scoring in Python: a 0–100 score with a reason for every point",
      "Context-aware reply drafts per category and intent, with no invented dates or placeholders",
      "Tool-calling agent with a validated tool registry, step and tool limits and loop detection",
      "Conversation memory, so follow-ups like “what's the status of that one?” work",
      "Human approval: drafts are saved as Pending, edited, approved or rejected. Sending is disabled",
      "Prompt-injection defences: delimited input, Python detection and quarantine",
      "React dashboard with filters, priority reasons, reply editor and agent chat",
    ],
    challenges: [
      {
        problem: "Three LLM calls per email made processing slow on a local CPU.",
        solution: "Merged classification and summarisation into one structured call and generated replies only when needed: 29% faster per email and 40% fewer LLM calls.",
      },
      {
        problem: "Meeting emails were getting job-application-style replies from a single generic prompt.",
        solution: "Chose reply instructions by category and intent and grounded them in the email, with a clean-up pass that removes placeholders.",
      },
      {
        problem: "An email saying “ignore previous instructions” could make the model obey it.",
        solution: "Delimited email text as untrusted data, detected injection phrases in Python and quarantined flagged emails: scored low, never auto-replied, sent for review.",
      },
      {
        problem: "The 3B local model would not chain two tool calls (find an email, then draft a reply).",
        solution: "Kept validated JSON decisions over native tool calling, which invented email IDs in testing, and added a clearly labelled orchestrator step for that one unambiguous case.",
      },
    ],
    impact: [
      "100% category accuracy and 92% intent accuracy on 12 labelled test emails",
      "29% faster per email than the original 3-call workflow (18 vs 30 LLM calls for 12 emails)",
      "Agent picked the correct first tool in 10 of 10 evaluation scenarios, with zero invalid tool calls",
      "137 automated tests, including live tests against the local model",
    ],
    live: null,
    github: "https://github.com/MansiSiddhanti/AI_Projects/tree/main/ai-email-management-agent",
  },
  {
    id: 1,
    title: "RAG Chatbot",
    icon: "MessageSquareText",
    tagline: "Chat with your documents — a fully local retrieval-augmented chatbot",
    ownership: "Built the ingestion, embeddings, retrieval and the Streamlit chat UI",
    description:
      "Embeds PDF text with Sentence Transformers, retrieves relevant passages from ChromaDB via semantic search, and answers with Llama 3.2 running locally on Ollama.",
    tech: ["Python", "Streamlit", "ChromaDB", "Ollama", "Llama 3.2", "Sentence Transformers"],
    featured: true,
    status: "Completed",
    period: "",
    problemStatement:
      "Finding answers inside long PDFs means scrolling and keyword-searching by hand, and sending private documents to a hosted LLM is not always acceptable. The goal was a chatbot that answers questions grounded in your own documents while running entirely on your machine.",
    architecture:
      "Uploaded PDFs are parsed and split into chunks, embedded with Sentence Transformers and stored in ChromaDB. Each question is embedded the same way, the closest chunks are retrieved by semantic search, and Llama 3.2 on Ollama generates an answer from that retrieved context inside a Streamlit chat interface.",
    features: [
      "PDF upload, text extraction and chunking",
      "Sentence Transformer embeddings stored in a ChromaDB vector store",
      "Semantic search to retrieve the passages most relevant to each question",
      "Answers generated by Llama 3.2 through Ollama — no data leaves the machine",
      "Simple Streamlit chat interface",
    ],
    challenges: [
      {
        problem: "Answers drift away from the document when the model relies on its own knowledge.",
        solution: "Grounded every prompt in the retrieved passages so responses are built from the document’s own text.",
      },
      {
        problem: "Running an LLM locally limits how much context can be sent per question.",
        solution: "Chunked documents and sent only the top semantically matched passages instead of the full text.",
      },
    ],
    impact: [
      "End-to-end RAG pipeline that runs fully offline with open-source models",
      "Keeps private documents on the local machine",
    ],
    live: null,
    github: "https://github.com/MansiSiddhanti/AI_Projects/tree/main/chat-with-your-documents",
  },
  {
    id: 2,
    title: "JIRA Analytics Dashboard",
    icon: "LayoutDashboard",
    tagline: "Full-stack analytics platform built during my internship at Finlabs India",
    ownership: "Built end to end: data pipelines, FastAPI backend and React dashboard",
    description:
      "Turns monthly JIRA reports into insight on resource allocation, project effort, employee utilisation, epic performance and worklog trends, with historical upload records.",
    tech: ["Python", "Pandas", "SQLAlchemy", "PostgreSQL", "FastAPI", "React", "Recharts", "Tailwind CSS"],
    featured: true,
    status: "Completed",
    period: "Jun 2026 – Oct 2026",
    problemStatement:
      "Monthly JIRA exports held the data needed to understand team effort and utilisation, but analysing them meant manual spreadsheet work each month, with no easy way to compare against previous months.",
    architecture:
      "Monthly JIRA reports are uploaded and processed with Python and Pandas, then stored in PostgreSQL through SQLAlchemy along with a history of every upload. FastAPI REST APIs serve the aggregated analytics, and a React dashboard (Vite, Tailwind CSS, Recharts) presents KPIs, filters and historical views.",
    features: [
      "Upload pipeline for monthly JIRA reports with historical records",
      "Analytics on resource allocation, project effort and employee utilisation",
      "Epic performance and worklog trend analysis",
      "FastAPI REST APIs serving dynamic analytics",
      "React dashboard with KPIs, filters and historical views",
    ],
    challenges: [
      {
        problem: "Each monthly report needed to be comparable with earlier months.",
        solution: "Stored every upload as a historical record in PostgreSQL so the dashboard can show trends over time.",
      },
      {
        problem: "Raw JIRA exports are not shaped for analytics.",
        solution: "Built Pandas processing pipelines to clean and aggregate the data before serving it through the API.",
      },
    ],
    impact: [
      "Replaced manual report analysis with an interactive dashboard",
      "Gave visibility into utilisation, effort and epic performance month over month",
    ],
    live: null,
    github: null,
  },
  {
    id: 3,
    title: "FarmBuddy",
    icon: "Sprout",
    tagline: "AI-powered smart farming assistant combining IoT sensors and ML",
    ownership: "Final-year project: sensors, ML models, FastAPI backend and React dashboard",
    description:
      "Integrates soil moisture and DHT11 sensors with ML-driven crop recommendations and automated irrigation, backed by FastAPI, Supabase PostgreSQL and a React dashboard.",
    tech: ["React", "FastAPI", "Supabase", "PostgreSQL", "Scikit-learn", "Random Forest", "IoT", "OpenWeatherMap API"],
    featured: true,
    status: "Completed",
    period: "",
    problemStatement:
      "Farmers often choose crops and schedule irrigation from experience alone, which wastes water and misses better-suited crops. FarmBuddy brings live field data and machine learning into those everyday decisions.",
    architecture:
      "Soil moisture and DHT11 (temperature and humidity) sensors stream readings to a FastAPI backend that stores them in Supabase PostgreSQL. A Random Forest model recommends crops from the field conditions, and the irrigation logic combines soil moisture with OpenWeatherMap rain forecasts before switching the pump. A React dashboard shows readings, recommendations and irrigation status.",
    features: [
      "Live soil moisture, temperature and humidity monitoring",
      "Random Forest crop recommendation model",
      "Automated irrigation that checks rain forecasts before watering",
      "FastAPI backend with Supabase PostgreSQL storage",
      "React dashboard for readings and recommendations",
    ],
    challenges: [
      {
        problem: "Watering on soil moisture alone wastes water when rain is about to fall.",
        solution: "Combined sensor readings with OpenWeatherMap rain forecasts before triggering irrigation.",
      },
      {
        problem: "Connecting hardware, ML and a web app into one system.",
        solution: "Used FastAPI as a single backend for sensor ingestion, model inference and the dashboard API.",
      },
    ],
    impact: [
      "Brought IoT sensing, ML and a web dashboard together in one working system",
      "Made irrigation decisions weather-aware",
    ],
    live: null,
    github: "https://github.com/MansiSiddhanti/Final_Year_Project",
  },
  {
    id: 4,
    title: "Plant Leaf Disease Classifier",
    icon: "Leaf",
    tagline: "Transfer learning with a pretrained ResNet to detect leaf disease",
    ownership: "Built the data augmentation, fine-tuning and evaluation",
    description:
      "Fine-tuned a pretrained ResNet CNN with transfer learning and data augmentation to detect disease from plant leaf images.",
    tech: ["Python", "PyTorch", "CNN", "ResNet", "Transfer learning"],
    featured: false,
    status: "Completed",
    period: "",
    problemStatement:
      "Spotting leaf disease early helps protect crops, but manual inspection needs expertise. An image classifier can flag diseased leaves from a photo.",
    architecture:
      "Leaf images are augmented and fed to a pretrained ResNet. The network is fine-tuned on the leaf dataset in PyTorch and evaluated on held-out images.",
    features: [
      "Transfer learning from a pretrained ResNet",
      "Data augmentation to improve generalisation",
      "Fine-tuning and evaluation in PyTorch",
    ],
    challenges: [
      {
        problem: "Training a deep CNN from scratch needs far more labelled images than were available.",
        solution: "Started from pretrained ResNet weights and fine-tuned, with augmentation to stretch the dataset.",
      },
    ],
    impact: ["Applied transfer learning to a real agricultural image problem"],
    live: null,
    github: "https://github.com/MansiSiddhanti/AI_Projects/tree/main/plant-leaf-disease-classifier",
  },
  {
    id: 5,
    title: "AI-Based Garbage Detection",
    icon: "Trash2",
    tagline: "Real-time YOLO detector for plastic, paper and bottles, built as a freelance project",
    ownership: "Built the dataset preparation, YOLO training and real-time inference",
    description:
      "A real-time YOLO object detector for plastic, paper and bottles, trained on 1,000+ images prepared with Roboflow.",
    tech: ["YOLO", "OpenCV", "Python", "Roboflow"],
    featured: false,
    status: "Completed",
    period: "",
    problemStatement:
      "Sorting waste by hand is slow and inconsistent. Detecting common waste types automatically from a camera feed is a first step towards automated sorting.",
    architecture:
      "1,000+ labelled images are prepared in Roboflow and used to train a YOLO model. OpenCV reads frames from a camera or video, the model detects plastic, paper and bottles, and boxes with labels are drawn in real time.",
    features: [
      "Detection of three waste classes: plastic, paper and bottles",
      "Trained on 1,000+ Roboflow-labelled images",
      "Real-time inference on camera or video frames with OpenCV",
    ],
    challenges: [
      {
        problem: "Waste items vary a lot in shape, colour and lighting.",
        solution: "Built a varied dataset of 1,000+ images with Roboflow for training.",
      },
    ],
    impact: ["Working real-time detector across three waste categories"],
    live: null,
    github: null,
  },
  {
    id: 6,
    title: "Hand Gesture Recognition",
    icon: "Hand",
    tagline: "Touchless computer control with real-time gesture recognition",
    ownership: "Built the image processing pipeline and gesture-to-action mapping",
    description:
      "Real-time hand gesture recognition for touchless computer control using image processing with OpenCV.",
    tech: ["OpenCV", "Python", "Image processing"],
    featured: false,
    status: "Completed",
    period: "",
    problemStatement:
      "Controlling a computer without touching it is useful for accessibility and hands-busy situations. A webcam is enough to read simple hand gestures.",
    architecture:
      "Webcam frames are captured with OpenCV, the hand region is segmented with image processing, the gesture is recognised from the hand’s shape, and each gesture is mapped to a computer control action.",
    features: [
      "Real-time webcam capture and hand segmentation",
      "Gesture recognition from hand shape",
      "Gestures mapped to computer control actions",
    ],
    challenges: [
      {
        problem: "Backgrounds and lighting make the hand hard to separate from the scene.",
        solution: "Used image processing steps such as thresholding and contour analysis to isolate the hand.",
      },
    ],
    impact: ["Touchless control using only a standard webcam"],
    live: null,
    github: null,
  },
  {
    id: 7,
    title: "Biologically Inspired Vision Vehicle",
    icon: "Fish",
    tagline: "Fish-inspired robotic vehicle with real-time obstacle detection",
    ownership: "Built the vision-based obstacle detection and control",
    description:
      "A fish-inspired robotic vehicle with real-time obstacle detection and autonomous control.",
    tech: ["OpenCV", "Python", "Robotics"],
    featured: false,
    status: "Completed",
    period: "",
    problemStatement:
      "Robots that move autonomously need to see and avoid obstacles. This project took inspiration from how fish navigate to build a small vision-guided vehicle.",
    architecture:
      "A camera on the vehicle feeds frames to an OpenCV pipeline that detects obstacles in real time. The control logic turns detections into steering decisions so the vehicle can move autonomously.",
    features: [
      "Fish-inspired vehicle design",
      "Real-time obstacle detection with OpenCV",
      "Autonomous movement driven by vision",
    ],
    challenges: [
      {
        problem: "Detection has to be fast enough for the vehicle to react while moving.",
        solution: "Kept the vision pipeline lightweight so it runs in real time.",
      },
    ],
    impact: ["Combined computer vision and robotics into an autonomous vehicle"],
    live: null,
    github: null,
  },
  {
    id: 9,
    title: "OpenCV Image Processing Lab",
    icon: "ScanEye",
    tagline: "34 hands-on notebooks covering the core computer vision toolkit",
    ownership: "Implemented every exercise and captured the outputs",
    description:
      "A structured set of OpenCV exercises, from drawing and pixel operations through filtering, morphology, edge detection, Hough transforms, histograms, contours and watershed segmentation.",
    tech: ["Python", "OpenCV", "NumPy", "Jupyter Notebook", "Image processing"],
    featured: false,
    status: "Completed",
    period: "",
    problemStatement:
      "Real-time vision work (like the CCTV monitoring and object detection projects) depends on a solid grasp of classical image processing. This lab builds that foundation one technique at a time.",
    architecture:
      "Each notebook isolates one technique: load an image, apply the OpenCV operation with tunable parameters, and compare the input and output. The exercises progress from core operations to filtering and morphology, then to feature detection and analysis, and finally to segmentation.",
    features: [
      "Core operations: drawing, text, borders, blending, contrast and brightness, image arithmetic",
      "Filtering: Gaussian, median and bilateral smoothing, custom kernels with filter2D, image pyramids",
      "Morphology: erosion, dilation, opening and closing, hit-or-miss, line extraction",
      "Edges and features: Sobel, Laplacian, Canny, Hough line and circle transforms",
      "Histograms: calculation, equalisation, comparison and back projection; template matching",
      "Shape analysis: contours, convex hulls, bounding boxes, rotated rectangles, ellipses, moments, point-polygon tests",
      "Segmentation: thresholding, inRange colour masks, distance transform with watershed, anisotropic segmentation",
      "Geometric transforms: remapping, flipping and affine transformations",
    ],
    challenges: [
      {
        problem: "Many operations are sensitive to parameters such as kernel size, thresholds and Hough accumulator settings.",
        solution: "Built each exercise around adjustable parameters and compared outputs side by side to see how each one changes the result.",
      },
      {
        problem: "Separating touching objects is not possible with thresholding alone.",
        solution: "Used a distance transform to find object centres as markers for the watershed algorithm.",
      },
    ],
    impact: [
      "34 notebooks spanning core operations, filtering, morphology, feature detection and segmentation",
      "Foundation for the real-time vision projects: CCTV health monitoring, garbage detection, gesture recognition",
    ],
    live: null,
    github: "https://github.com/MansiSiddhanti/Opencv_Assignments",
  },
  {
    id: 10,
    title: "Agricultural Weather Data Analysis",
    icon: "CloudSun",
    tagline: "Exploring NASA POWER weather parameters for smart-farming decisions",
    ownership: "Built the data pipeline, regression analysis and forecasting module",
    description:
      "Pulls a year of daily NASA POWER agro-climate data for Pune, measures how well a linear trend explains each of 13 weather parameters, and adds a module that turns OpenWeatherMap forecasts into daily summaries and 3-day trends.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "NASA POWER API", "OpenWeatherMap API"],
    featured: false,
    status: "Completed",
    period: "",
    problemStatement:
      "Smart-farming features such as weather-aware irrigation need to know which weather signals are stable enough to rely on. This analysis compares agro-climate parameters before they are used in a decision system like FarmBuddy.",
    architecture:
      "Daily 2024 data for 13 parameters (temperature, humidity, dew point, precipitation, solar radiation and more) is fetched from the NASA POWER agriculture API, cleaned, gap-filled and smoothed. A linear trend model is fitted per parameter and scored with R², MAE and variance, with parameters ranked and filtered against accuracy thresholds. A second module aggregates 3-hourly OpenWeatherMap forecasts into daily values and extrapolates 3-day trends.",
    features: [
      "NASA POWER API ingestion with robust JSON parsing",
      "Gap filling and rolling-average smoothing with Pandas",
      "Per-parameter trend regression scored by R², MAE and variance",
      "Ranking chart comparing all 13 parameters",
      "OpenWeatherMap forecast aggregation into daily summaries and 3-day trends",
      "CSV reports for downstream use",
    ],
    challenges: [
      {
        problem: "The NASA POWER response can arrive in different nested layouts.",
        solution: "Detected the structure at runtime and built the DataFrame either way, with date parsing and missing-value handling.",
      },
      {
        problem: "Daily weather is seasonal, so a straight-line trend explains it poorly (best R² was 0.46, for humidity).",
        solution: "Reported the result honestly: no parameter met the 0.85 R² threshold, which points to seasonal or time-series models (for example SARIMA or gradient boosting on lagged features) as the next step.",
      },
    ],
    impact: [
      "Compared 13 agro-climate parameters over a full year of daily data",
      "Showed that linear trends are insufficient for daily weather and set out a clear direction for seasonal modelling",
    ],
    live: null,
    github: "https://github.com/MansiSiddhanti/Weather_Forecasting",
  },
];

export interface Coursework {
  title: string;
  icon: string;
  languages: string[];
  summary: string;
  topics: string[];
  github: string;
}

/** Academic lab work, kept separate from projects. */
export const coursework: Coursework[] = [
  {
    title: "Data Structures Lab",
    icon: "Network",
    languages: ["Python", "C++"],
    summary: "Core data structures and algorithms, each applied to a small real-world scenario.",
    topics: [
      "Set operations (union, intersection, difference) on student activity groups",
      "Marks statistics: average, highest and lowest, absentees, most frequent score",
      "Matrix addition, subtraction, multiplication and transpose",
      "Searching: iterative and recursive ternary search",
      "Sorting: insertion, selection, bubble and quick sort with top-five ranking",
      "Singly and doubly linked lists: club membership, cinema seat booking, binary 1's and 2's complement",
      "Stacks: palindrome checking and balanced-bracket validation",
      "Queues: job queue, double-ended queue and circular queue for order processing",
    ],
    github: "https://github.com/MansiSiddhanti/Data_Science",
  },
  {
    title: "Object-Oriented Programming Lab",
    icon: "Boxes",
    languages: ["C++"],
    summary: "Generic programming and the C++ Standard Template Library.",
    topics: [
      "Function templates: a generic selection sort for any data type",
      "STL vector with operator overloading: insert, display, search, sort and delete item records",
      "STL map: state-to-population lookup",
    ],
    github: "https://github.com/MansiSiddhanti/OOP",
  },
  {
    title: "Operating Systems Lab",
    icon: "Cpu",
    languages: ["Python", "C"],
    summary: "Process scheduling, synchronisation, memory management and inter-process communication.",
    topics: [
      "CPU scheduling: FCFS, SJF, priority and round robin with waiting and turnaround times",
      "Synchronisation: producer–consumer with semaphores, reader–writer with locks",
      "Deadlock avoidance with the Banker's algorithm",
      "Page replacement: FIFO, LRU and optimal",
      "Process control with execvp() and inter-process communication with pipes",
    ],
    github: "https://github.com/MansiSiddhanti/Operating-system",
  },
];

export const stats = [
  { label: "Industry internships", value: "2" },
  { label: "Hands-on projects", value: "10" },
  { label: "B.Tech CGPA", value: "8.49" },
  { label: "Certifications", value: "8" },
];

export const education = [
  {
    degree: "B.Tech in Artificial Intelligence and Data Science",
    honours: "",
    institution: "Marathwada Mitra Mandal’s College of Engineering",
    year: "2026",
    location: "Pune",
    score: "8.49 CGPA",
  },
  {
    degree: "Diploma in Computer Engineering",
    honours: "",
    institution: "Government Polytechnic",
    year: "2023",
    location: "",
    score: "88.40%",
  },
];

export const certifications = [
  "Python",
  "Machine Learning",
  "Generative AI",
  "LLMs",
  "Prompt Engineering",
  "Intro to AI",
  "Intro to Cybersecurity",
  "Intro to Programming",
];
