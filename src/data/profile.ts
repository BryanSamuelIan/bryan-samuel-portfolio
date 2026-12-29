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
  statusLabel: "Open to Work · AI & Software Engineering",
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
    { label: "Speaking", value: "200+ Student Tech Talks" },
  ],
  education: [
    {
      institution: "Apple Developer Academy @ UC Surabaya",
      program: "iOS Developer Program (Challenge-Based Learning)",
      period: "Mar 2026 – Dec 2026",
    },
    {
      institution: "Universitas Ciputra Surabaya",
      program: "B.Sc. in Informatics — Graduated with 3.94 GPA (Highest GPA, 2024–2026)",
      period: "Sep 2022 – Jul 2026",
    },
  ],
  honors: [
    {
      emoji: "🥇",
      title: "3× Best Academic Performance (2024, 2025, 2026)",
      detail:
        "Highest GPA in Informatics 2022 cohort (3.94 GPA) · School of Information Technology, UC Surabaya",
    },
    {
      emoji: "⭐",
      title: "Full Score Achievement — Red Carpet Night 2024",
      detail:
        "Highest Term GPA in 3rd semester · School of Information Technology, UC Surabaya",
    },
    {
      emoji: "🏆",
      title: "1st Winner — UC Rektor Cup 2025 & 3rd Winner — SIFT Dean's Cup 2024",
      detail: "Team IMT Quiz Competition (Cerdas Cermat)",
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "apple-academy",
    period: "Mar 2026 – Dec 2026",
    role: "iOS Developer (Tech Intern)",
    organization: "Apple Developer Academy @ UC Surabaya",
    location: "Surabaya, On-site",
    badgeEmoji: "🍎",
    highlights: [
      "Engineered 5 flagship native Apple apps across Challenge-Based Learning sprints, shipping to the App Store and TestFlight with agile Jira workflows.",
      "Served as Project Manager & Tech Lead for Lume Style, architecting a hybrid pipeline combining Metal-accelerated on-device Qwen 3.5 4B (llama.cpp) and Apple FoundationModels / Private Cloud Compute.",
      "Architected DogLens solo (iOS & macOS): trained a custom YOLO11s Core ML detector across 52 breeds (0.8892 mAP@50) with IoU tracklet stitching & CloudKit sync.",
      "Led Naendi to the App Store with MapKit discovery, custom SwiftUI layouts, VoiceOver accessibility, and EN/ID localization.",
    ],
  },
  {
    id: "bca",
    period: "Aug 2025 – Jan 2026",
    role: "IT Intern — Generative AI Engineer",
    organization: "PT Bank Central Asia Tbk (BCA)",
    location: "Central Jakarta, On-site",
    badgeEmoji: "🏦",
    highlights: [
      "Contributed to the Generative AI Team under Group Strategic Information Technology (DTM-C Division) across both Development and Exploration R&D tracks.",
      "Delivered 3 confidential internal enterprise AI solutions using On-Premise Qwen LLMs, LangGraph, LangChain, Flask, Streamlit, PostgreSQL, and Docker with PII masking and audit-safe logging.",
      "Presented and live-demoed the Agentic Server & Network Log Diagnostics Assistant directly to BCA's Networking Team.",
      "Benchmarked Google Gemini TTS (integrated into internal LLM gateway), BytePlus HiAgent low-code workflows, and scalable dynamic news scraping pipelines (n8n, Scrapy, Selenium).",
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
      "Mentored Informatics students across 5 core courses while serving 2 terms as Data Analyst Intern in the Career & Alumni Development (CAD) Department.",
    ],
    subRoles: [
      {
        role: "Statistics & Probability TA",
        period: "Feb – Jun 2025",
        detail: "Bayes' theorem, regression modeling, statistical analysis in Python.",
      },
      {
        role: "Data Analyst Intern (CAD)",
        period: "Jan – Feb 2025",
        detail: "Analyzed and presented university tracer studies and user surveys.",
      },
      {
        role: "Operating Systems & Discrete Math TA",
        period: "Sep 2024 – Jan 2025",
        detail: "Mentored across Windows/Linux/macOS labs, proofs, and grading.",
      },
      {
        role: "Data Analyst & Admin Support (CAD)",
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
      "On-Prem Qwen LLM",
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
      "Core ML",
      "YOLO11s",
      "Transformers",
      "BiLSTM / Bi-GRU",
      "Hidden Markov Models",
      "Scikit-Learn",
      "Albumentations",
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
      "Streamlit",
      "Docker",
      "PostgreSQL",
      "MySQL",
      "Laravel / PHP",
      "Next.js / TypeScript",
      "n8n / Scrapy / Selenium",
      "Git LFS & Jira Kanban",
    ],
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
      "Peer-reviewed comparative research evaluating Transformer architectures on YouTube clickbait detection.",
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
      "Delivered the talk \"How to Succeed as an IT Professional in the AI Era\", sharing BCA internship insights and practical frameworks for choosing production AI architectures.",
    highlights: [
      "Agentic AI vs. traditional generative AI — when tool-using agents outperform conventional Q&A systems.",
      "On-premises vs. cloud deployment — balancing data privacy, security, scalability, maintenance, and cost.",
      "Local device vs. local server vs. hosted server — selecting environments by latency, compute, and operations.",
      "Business-driven AI adoption — aligning architecture choices with real business needs over hype.",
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
      "Volunteer speaker introducing high school students to Machine Learning fundamentals and guiding them hands-on to build their first AI-powered models.",
    highlights: [
      "Explored Machine Learning basics and real-world AI applications in an accessible, engaging session.",
      "Conducted a hands-on workshop guiding students to train and test their first AI apps with Teachable Machine.",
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
    name: "Informatics Student Union (IMT SU)",
    role: "Internal Department Coordinator (2024–2025) · Member (2023–2024)",
    period: "May 2023 – 2025",
    category: "Student Union",
    emoji: "🏛️",
    summary:
      "Mentored department members to plan, coordinate, and execute major-wide Informatics student events at Universitas Ciputra Surabaya.",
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
