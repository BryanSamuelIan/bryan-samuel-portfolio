export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  badgeEmoji: string;
  highlights: string[];
  subRoles?: {
    role: string;
    period: string;
    detail: string;
  }[];
}

export interface SkillCategory {
  emoji: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  description: string;
  badgeEmoji: string;
  linkLabel?: string;
  linkUrl?: string;
  kind: "certification" | "publication";
}

export interface VolunteerItem {
  slug: string;
  role: string;
  organization: string;
  period: string;
  cause: string;
  impact: string;
  emoji: string;
  summary: string;
  highlights: string[];
}

export interface OrganizationItem {
  id: string;
  name: string;
  role: string;
  period: string;
  category: string;
  emoji: string;
  summary: string;
  featured?: boolean;
}

export const PROFILE = {
  monogram: "bryan.py",
  fullName: "Bryan Samuel",
  displayName: "Bryan Samuel",
  headline: "AI Engineer · Agentic Workflows · NLP & iOS Developer",
  statusLabel: "Open to Work · AI & iOS Engineer",
  heroSummary:
    "AI Engineer and Apple Developer Academy alumnus building agentic LLM workflows, on-device computer vision systems, and native Apple apps. Previously an AI Engineer Intern at PT Bank Central Asia Tbk and Informatics graduate from Universitas Ciputra Surabaya (3.94 GPA, highest GPA in cohort).",
  location: "Surabaya, East Java, Indonesia",
  workModes: "On-site · Hybrid · Remote",
  email: "bryansamuelangka@gmail.com",
  githubUrl: "https://github.com/BryanSamuelIan",
  githubHandle: "BryanSamuelIan",
  linkedinUrl: "https://www.linkedin.com/in/bryan-samuel/",
  linkedinHandle: "in/bryan-samuel",
  aboutNarrative:
    "I'm an AI Engineer with a deep passion for turning data and intelligent models into practical, reliable applications. My work spans Agentic AI workflows, Natural Language Processing, Computer Vision, and full-stack/on-device engineering — bridging research benchmarks with production-ready software.\n\nWhether deploying privacy-first on-premise LLMs inside a banking enterprise or squeezing a 4B multimodal model onto an iPhone with Metal acceleration, I care deeply about architecture quality, measurable outcomes, and mentoring the teams around me.",
  stats: [
    { value: "20+", label: "Projects Built" },
    { value: "3.94 GPA", label: "Highest GPA" },
    { value: "Apple & BCA", label: "Engineering Internships" },
  ],
  profileDetails: [
    { label: "Focus", value: "Agentic AI · NLP · CV · iOS" },
    { label: "Based in", value: "Surabaya, Indonesia" },
    { label: "Languages", value: "English · Indonesian" },
  ],
  education: [
    {
      institution: "Apple Developer Academy @ UC Surabaya",
      program: "iOS Developer Program (Challenge-Based Learning)",
      period: "Mar 2026 – Dec 2026",
    },
    {
      institution: "Universitas Ciputra Surabaya",
      program:
        "Bachelor of Informatics, Specialization in Artificial Intelligence — 3.94/4.00 GPA (1st of 63 students)",
      period: "Sep 2022 – Jul 2026",
    },
  ],
  honors: [
    {
      emoji: "🥇",
      title: "3× Best Academic Performance (2024, 2025, 2026)",
      detail:
        "Highest GPA in cohort (3.94/4.00, ranking 1st among 63 students) · Full Score Award (3rd Sem)",
    },
    {
      emoji: "🏆",
      title: "1st Place — Rector Cup 2025 Trivia Quiz",
      detail:
        "Competed against 14 academic departments · Also 3rd Winner, SIFT Dean's Cup 2024",
    },
    {
      emoji: "🌟",
      title: "3× Competition Finalist",
      detail: "Lo Kreatif International 2024 · TSA GameFest 2024 · JCI Hackathon 2023",
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "apple-academy",
    period: "Mar 2026 – Dec 2026",
    role: "iOS Developer",
    organization: "Apple Developer Academy @ UC Surabaya",
    location: "Surabaya, On-site",
    badgeEmoji: "🍎",
    highlights: [
      "Developed 5 iOS applications using Swift and SwiftUI, encompassing 2 AI-powered applications, 2 utility applications, and 1 game (4 team projects and 1 individual project).",
      "Trained and fine-tuned a YOLOv11 object detection model using PyTorch, achieving 0.89 mAP@50 and 0.80 mAP@50–95, integrated into iOS applications using Core ML for on-device inference.",
      "Integrated CloudKit into 2+ iOS applications for cloud-based data storage, retrieval, and synchronization, enabling applications to access persisted data across supported Apple devices.",
      "Implemented GitHub-based collaborative workflows with branch protection rules, pull request reviews, and controlled merges, alongside CI/CD pipelines for automated builds and distribution through TestFlight and App Store Connect across 2 apps.",
    ],
  },
  {
    id: "bca",
    period: "Aug 2025 – Jan 2026",
    role: "Data Engineer Intern",
    organization: "PT Bank Central Asia Tbk (BCA)",
    location: "Jakarta, On-site",
    badgeEmoji: "🏦",
    highlights: [
      "Built 5+ Generative AI applications using Python and LangGraph, covering chatbots, Retrieval-Augmented Generation (RAG), LLM fine-tuning experiments, and AI agent workflows.",
      "Integrated AI agent workflows into 4+ Streamlit applications, enabling users to interact with AI-powered functionality through web interfaces.",
      "Developed 3+ REST APIs with Flask and FastAPI to expose AI capabilities and connect application components.",
      "Built 2 ETL pipelines using Python and Selenium to scrape web data, transform and preprocess records, and load the results into PostgreSQL.",
      "Conducted 7+ QA and testing cycles across AI and data projects, including functional validation, issue identification, debugging, and peer code review to ensure data quality, reliability, and functional correctness.",
      "Performed 3+ Proof of Concept (PoC) projects involving AI application development, technical research, and prototyping.",
      "Containerized 7+ applications and supported CI/CD deployment workflows using Docker.",
    ],
  },
  {
    id: "uc",
    period: "Feb 2024 – Jun 2025",
    role: "Teaching Assistant & Data Analyst Intern",
    organization: "Universitas Ciputra Surabaya",
    location: "Surabaya, On-site · 7 Roles",
    badgeEmoji: "🎓",
    highlights: [
      "Facilitated 6+ courses (incl. Statistics & Probability, Big Data Analysis, Discrete Math) — mentored 300+ students and graded 4,500+ assessments with personalized feedback.",
      "Served as Data Analyst Intern cleaning 650+ alumni records across 25+ columns, building 10+ Excel dashboards, and analyzing 2 institutional studies (tracer study & satisfaction survey).",
    ],
    subRoles: [
      {
        role: "Statistics & Probability TA",
        period: "Feb – Jun 2025",
        detail: "Bayes' theorem, regression modeling, statistical analysis in Python.",
      },
      {
        role: "Data Analyst Intern (Career Alumni Department)",
        period: "Jan – Feb 2025",
        detail: "Analyzed and presented university tracer studies and user surveys.",
      },
      {
        role: "Operating Systems & Discrete Math TA",
        period: "Sep 2024 – Jan 2025",
        detail: "Mentored across Windows/Linux/macOS labs, proofs, and grading.",
      },
      {
        role: "Data Analyst & Admin Support (Career Alumni Department)",
        period: "Jun – Sep 2024",
        detail: "Data cleaning, reporting, and alumni association web development.",
      },
      {
        role: "Web Programming & OOP TA",
        period: "Feb – Jun 2024",
        detail: "HTML, CSS, PHP, Tailwind, Bootstrap, and Java OOP instruction.",
      },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    emoji: "🤖",
    title: "Agentic AI & LLMs",
    subtitle: "Private enterprise AI, RAG & multimodal orchestration",
    skills: [
      "LangGraph",
      "LangChain",
      "Agentic Workflows",
      "RAG Pipelines",
      "On-Premise LLM",
      "llama.cpp (Metal / GGUF)",
      "FoundationModels & PCC",
      "ChromaDB",
      "Gemini TTS / API",
      "PII Masking",
    ],
  },
  {
    emoji: "🧠",
    title: "Machine Learning, NLP & CV",
    subtitle: "Deep learning, statistical modeling & computer vision",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Hugging Face",
      "Core ML",
      "YOLO",
      "Transformers",
      "Scikit-Learn",
      "Pandas & NumPy",
      "OCR / VLM",
    ],
  },
  {
    emoji: "🍎",
    title: "Apple Ecosystem & Mobile",
    subtitle: "Native iOS, macOS & HIG-compliant Swift engineering",
    skills: [
      "Swift",
      "SwiftUI",
      "SwiftData",
      "CloudKit",
      "MapKit & CoreLocation",
      "SpriteKit",
      "AVFoundation",
      "CoreHaptics",
      "UIKit / AppKit",
      "Xcode Cloud & TestFlight",
    ],
  },
  {
    emoji: "⚙️",
    title: "Backend, Data & DevOps",
    subtitle: "APIs, databases, web scraping & delivery pipelines",
    skills: [
      "Python",
      "Flask",
      "FastAPI",
      "Streamlit",
      "Docker",
      "PostgreSQL",
      "MySQL",
      "Laravel / PHP",
      "Next.js / TypeScript",
      "n8n",
      "Scrapy",
      "Selenium",
    ],
  },
  {
    emoji: "📋",
    title: "Project Management",
    subtitle: "Agile sprint planning, roadmaps & cross-functional collaboration",
    skills: ["Jira", "GitHub Projects", "Miro", "Trello", "Agile / Kanban"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "ijccs-paper",
    kind: "publication",
    badgeEmoji: "📄",
    title: "Detecting YouTube Clickbait with Transformer Models: A Comparative Study",
    issuer: "Indonesian Journal of Computing and Cybernetics Systems (IJCCS)",
    date: "Oct 2025",
    description:
      "Samuel, B., & Saputri, T. R. D. (2025). IJCCS Vol. 19(4) — peer-reviewed comparative research evaluating Transformer architectures on YouTube clickbait detection.",
    linkLabel: "Read Published Paper ↗",
    linkUrl: "https://journal.ugm.ac.id/ijccs/article/view/111977",
  },
  {
    id: "bnsp",
    kind: "certification",
    badgeEmoji: "🏛️",
    title: "National Software Programmer Competency Certificate",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    date: "Dec 2025 – Dec 2028",
    credentialId: "J6201.2514.6.0004781.2025",
    description:
      "Sertifikat Kompetensi Pemrograman recognizing national-standard software engineering proficiency in Indonesia.",
  },
  {
    id: "cefr-c1",
    kind: "certification",
    badgeEmoji: "🌍",
    title: "CEFR C1 Certified — EnglishScore Core Skills",
    issuer: "British Council EnglishScore",
    date: "May 2026 – May 2028",
    credentialId: "82c741f34b0f",
    description:
      "Advanced C1 English proficiency across grammar, vocabulary, reading, and listening comprehension.",
    linkLabel: "Verify Credential ↗",
    linkUrl: "https://englishscore.com/verify",
  },
];

export const VOLUNTEERING: VolunteerItem[] = [
  {
    slug: "beyond-guest-speaker",
    role: "Guest Speaker — BEYOND: Inspiring Futures, Shaping Impact",
    organization: "Universitas Ciputra Surabaya",
    period: "Sep 2026",
    cause: "Science and Technology",
    impact: "200+ Informatics Students",
    emoji: "🎤",
    summary:
      "Delivered the technical sharing session \"How to Succeed as an IT Professional in the AI Era\" to 200+ Informatics students at UC Surabaya, incorporating BCA internship insights and practical AI architecture trade-offs.",
    highlights: [
      "Presented 2 AI paradigms: traditional Generative AI vs. agentic AI with tool integration and multi-step workflows.",
      "Compared 5 AI deployment considerations across on-premises vs. cloud and local-device vs. local-server vs. hosted-server architectures (privacy, latency, scalability, compute, business requirements).",
    ],
  },
  {
    slug: "smak-frateran-ai-workshop",
    role: "Guest Speaker — Create Your First AI App Using Teachable Machine",
    organization: "Universitas Ciputra Surabaya · SMAK Frateran Surabaya",
    period: "Dec 2024",
    cause: "Education",
    impact: "30+ High School Students",
    emoji: "🤖",
    summary:
      "Interactive technical workshop introducing 30+ high school students at SMAK Frateran Surabaya to AI model training and building their first AI-powered app using Google Teachable Machine.",
    highlights: [
      "Covered 3 core topics: Machine Learning fundamentals, AI model experimentation, and practical application development.",
      "Facilitated hands-on learning guiding students from real-world AI concepts to working Teachable Machine models.",
    ],
  },
  {
    slug: "bebras-gerakan-pandai-lo",
    role: "Liaison Officer — BEBRAS Biro UC (Gerakan PANDAI)",
    organization: "Universitas Ciputra Surabaya",
    period: "Oct 2023",
    cause: "Education",
    impact: "East Java High School Teachers",
    emoji: "🤝",
    summary:
      "Served as Liaison Officer supporting computational thinking training for high school Informatics teachers across East Java.",
    highlights: [
      "Supported \"Pelatihan Gerakan PANDAI Computational Thinking untuk Guru-Guru SMA/SMK MGMP Informatika se-Jawa Timur\".",
      "Assisted educators across East Java in adopting computational thinking practices for classroom teaching.",
    ],
  },
];

export const ORGANIZATIONS: OrganizationItem[] = [
  {
    id: "imt-su",
    name: "Student Union of Informatics (HIMA · IMT SU)",
    role: "Coordinator of Internal Division (Jul 2024 – Jul 2025) · Staff (Jul 2023 – Jul 2024)",
    period: "Jul 2023 – Jul 2025",
    category: "Student Union",
    emoji: "🏛️",
    summary:
      "Coordinated 6 divisions & 30 members, resolving issues across 8+ events and supervising 5 events as Coordinator; previously executed 6 events (up to 80 committee members & 200 participants) as Project Leader (1×), Coordinator (3×), and Team Member (2×).",
    featured: true,
  },
  {
    id: "study-excursion-sg",
    name: "Informatics UC Study Excursion 2025 (Singapore)",
    role: "Vice President & Secretary",
    period: "Jul 2024 – Jan 2025",
    category: "International",
    emoji: "🇸🇬",
    summary:
      "Co-led the international study excursion, managed legal documents & visit proposals, and secured official institutional visits to IBM Singapore and National Dental Centre/Institute of Singapore.",
    featured: true,
  },
  {
    id: "hackfest-uiux-2025",
    name: "International UI/UX Competition Hackfest 2025",
    role: "Event & LO Division Coordinator",
    period: "Feb 2025 – 2025",
    category: "Competition",
    emoji: "🎨",
    summary:
      "Reviewed and coordinated division plans to deliver the international UI/UX competition smoothly.",
    featured: true,
  },
  {
    id: "hackfest-ssg",
    name: "Hackfest X Social Startup Game",
    role: "Competition Division Coordinator",
    period: "Nov 2023 – Apr 2024",
    category: "Hackathon",
    emoji: "🚀",
    summary:
      "Led competition rules, enforcement, and registration website development for a sustainability-themed national student hackathon.",
    featured: true,
  },
  {
    id: "imt-prodiday",
    name: "IMT Prodiday (2023 & 2024)",
    role: "Person in Charge (2024) · Executive Chairman / Ketua Pelaksana (2023)",
    period: "2023 – 2024",
    category: "Leadership",
    emoji: "🎯",
    summary:
      "Led flagship Informatics department events from executive planning through on-site execution across two consecutive years.",
    featured: true,
  },
  {
    id: "nplc",
    name: "National Programming & Logic Competition (10th–12th NPLC)",
    role: "Logic & Rallygames Coordinator (11th) · Committee Member (10th & 12th)",
    period: "Sep 2022 – Jan 2025",
    category: "Competition",
    emoji: "🧩",
    summary:
      "Designed logic puzzles, rallygames, and competition storylines for national high school participants across 3 editions.",
    featured: true,
  },
  {
    id: "technocamp",
    name: "Technocamp (2023 & 2024)",
    role: "Person in Charge (2024) · Event Division Member (2023)",
    period: "2023 – 2024",
    category: "Campus Event",
    emoji: "⛺",
    summary:
      "Oversaw program execution and event operations for the annual Informatics orientation camp.",
  },
  {
    id: "academic-odyssey",
    name: "Academic Odyssey 2024",
    role: "Person in Charge",
    period: "Jul 2024 – Nov 2024",
    category: "Academic",
    emoji: "📚",
    summary:
      "Led planning and cross-division coordination for the student academic enrichment program.",
  },
  {
    id: "leadership-101",
    name: "Leadership 101 (LDK)",
    role: "Mentor",
    period: "Sep 2024 – Dec 2024",
    category: "Mentorship",
    emoji: "🧭",
    summary:
      "Mentored freshmen representing the Informatics Student Union through leadership training.",
  },
  {
    id: "sift-deans-cup",
    name: "SIFT Dean's Cup 2023",
    role: "Event Division Coordinator",
    period: "Sep 2023 – Dec 2023",
    category: "Campus Event",
    emoji: "🏆",
    summary:
      "Coordinated scheduling, rundown, and on-site operations for the School of Information Technology tournament.",
  },
  {
    id: "hackfest-hackathon-2025",
    name: "Hackfest Hackathon 2025",
    role: "Food & Health Committee",
    period: "Nov 2024 – 2025",
    category: "Hackathon",
    emoji: "🍱",
    summary:
      "Managed logistics, meals, and participant well-being throughout the hackathon.",
  },
  {
    id: "uc-day-18",
    name: "18th UC Day",
    role: "FOH / OBS & Esports Broadcast Operator",
    period: "Sep 2023",
    category: "Broadcast",
    emoji: "🎥",
    summary:
      "Operated front-of-house logistics, OBS scenes, and live esports broadcast workflows.",
  },
];
