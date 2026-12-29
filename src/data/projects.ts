export type ProjectSectionId = "apple" | "bca" | "research" | "web-games";

export type ProjectTagId =
  | "apple-academy"
  | "bca"
  | "research"
  | "ai-data-science"
  | "ios-dev"
  | "software-dev"
  | "game-dev";

export interface ProjectTagMeta {
  id: ProjectTagId;
  emoji: string;
  label: string;
  title: string;
  subtitle: string;
}

export const PROJECT_TAGS: ProjectTagMeta[] = [
  {
    id: "ios-dev",
    emoji: "📱",
    label: "iOS Dev",
    title: "iOS & Apple Platform Development",
    subtitle:
      "Native Swift, SwiftUI, Core ML, SpriteKit, MapKit, and CloudKit applications shipped for iOS, iPadOS, and macOS.",
  },
  {
    id: "game-dev",
    emoji: "🎮",
    label: "Game Dev",
    title: "Game Development",
    subtitle:
      "Interactive puzzle, educational, and 2D simulation games built with SpriteKit, SwiftUI, and Unity (C#).",
  },
  {
    id: "software-dev",
    emoji: "💻",
    label: "Software Dev",
    title: "Software Engineering & Full-Stack",
    subtitle:
      "Production mobile apps, REST APIs, Streamlit tools, Laravel platforms, and cross-platform software systems.",
  },
  {
    id: "ai-data-science",
    emoji: "🤖",
    label: "AI & Data Science",
    title: "AI & Data Science",
    subtitle:
      "Agentic workflows, RAG pipelines, on-premise & on-device LLMs, computer vision, NLP, and ML research.",
  },
  {
    id: "apple-academy",
    emoji: "🍎",
    label: "Apple Developer Academy",
    title: "Apple Developer Academy @ UC Surabaya",
    subtitle:
      "Challenge-Based Learning apps designed, engineered, and shipped during my 2026 cohort at Apple Developer Academy.",
  },
  {
    id: "bca",
    emoji: "🏦",
    label: "BCA",
    title: "PT Bank Central Asia Tbk (BCA)",
    subtitle:
      "Enterprise Generative AI & Agentic systems built during my internship under Group Strategic IT. Internal app names are censored and source code is confidential under NDA.",
  },
  {
    id: "research",
    emoji: "🔬",
    label: "Research",
    title: "Research & Experiments",
    subtitle:
      "Peer-reviewed IJCCS publication, enterprise R&D benchmarking, NLP deep learning, and unsupervised ML studies.",
  },
];

export const PROJECT_TAG_MAP: Record<ProjectTagId, ProjectTagMeta> =
  Object.fromEntries(PROJECT_TAGS.map((t) => [t.id, t])) as Record<
    ProjectTagId,
    ProjectTagMeta
  >;

export interface ProjectLinks {
  github?: string;
  secondaryGithub?: { label: string; url: string };
  appStore?: string;
  testFlight?: string;
  live?: string;
  paper?: string;
}

export interface Project {
  slug: string;
  title: string;
  section: ProjectSectionId;
  tags: ProjectTagId[];
  organization: string;
  period: string;
  role: string;
  badge: string;
  iconEmoji: string;
  shortDescription: string;
  problem: string;
  functionalityAndArchitecture: string;
  contributions: string[];
  techStack: string[];
  confidential?: boolean;
  confidentialNote?: string;
  links?: ProjectLinks;
}

export interface ProjectSectionMeta {
  id: ProjectSectionId;
  anchorId: string;
  emoji: string;
  label: string;
  title: string;
  subtitle: string;
}

export const PROJECT_SECTIONS: ProjectSectionMeta[] = [
  {
    id: "apple",
    anchorId: "projects-apple",
    emoji: "🍎",
    label: "Apple",
    title: "Apple Ecosystem Projects",
    subtitle:
      "Native iOS & macOS applications engineered at Apple Developer Academy @ UC Surabaya — blending on-device AI, Core ML, MapKit, SpriteKit, and Apple HIG.",
  },
  {
    id: "bca",
    anchorId: "projects-bca",
    emoji: "🏦",
    label: "BCA",
    title: "PT Bank Central Asia Tbk (BCA)",
    subtitle:
      "Enterprise Generative AI & Agentic systems built during my internship under Group Strategic IT. Internal app names are censored and source code is confidential under NDA.",
  },
  {
    id: "research",
    anchorId: "projects-research",
    emoji: "🔬",
    label: "Research",
    title: "AI Research & Data Science",
    subtitle:
      "Published peer-reviewed research, enterprise AI benchmarking, RAG systems, NLP deep learning, and classical ML experiments.",
  },
  {
    id: "web-games",
    anchorId: "projects-web-games",
    emoji: "🌐",
    label: "Web & Games",
    title: "Full-Stack Web, Android & Games",
    subtitle:
      "Live EdTech platforms, course management tools, Android review apps, and Unity game-jam builds.",
  },
];

export const PROJECTS: Project[] = [
  // ───────────────────────────── APPLE ECOSYSTEM ─────────────────────────────
  {
    slug: "lume-style",
    title: "Lume Style — AI Stylist for Female",
    section: "apple",
    tags: ["apple-academy", "ios-dev", "ai-data-science", "software-dev"],
    organization: "Apple Developer Academy @ UC Surabaya",
    period: "Sep 2026 – Dec 2026",
    role: "Project Manager & Tech Lead (Team of 5)",
    badge: "🧠 Hybrid On-Device Qwen 3.5 + Apple PCC",
    iconEmoji: "👗",
    shortDescription:
      "Native AI-powered iOS personal styling app analyzing face & body features to generate tailored, occasion-specific outfits with per-garment rationales, AI-rendered previews, and shopping links.",
    problem:
      "Many women spend significant time guessing which silhouettes, colors, and cultural pieces (including Indonesian Batik and Kebaya) suit their personal color season and body proportions for specific occasions.",
    functionalityAndArchitecture:
      "Hybrid AI architecture pairing Metal-accelerated on-device Qwen 3.5 4B (GGUF via llama.cpp / LlamaSwift XCFramework) with Apple FoundationModels & Private Cloud Compute for multimodal reference-image analysis. Outputs map directly into Apple Image Playground to preview outfits alongside SwiftData bookmarks and shopping links.",
    contributions: [
      "Served as Project Manager & Tech Lead coordinating a 5-person team via Jira and Xcode Cloud CI/CD with Git LFS model management.",
      "Architected the hybrid on-device Qwen 3.5 4B + Apple FoundationModels/PCC inference pipeline.",
      "Engineered dynamic 12-season color theory, body-shape, and Indonesian fashion prompt rulesets for Image Playground rendering.",
      "Built the Home, Occasion Input, and Occasion History screens with SwiftUI, SwiftData, and @Observable state.",
    ],
    techStack: [
      "Swift",
      "SwiftUI",
      "SwiftData",
      "llama.cpp (Metal)",
      "Qwen 3.5 4B",
      "Apple FoundationModels",
      "Private Cloud Compute",
      "Image Playground",
      "Xcode Cloud",
      "Git LFS",
    ],
    links: {
      appStore: "https://apps.apple.com/app/lume-style/id6826263172",
      github: "https://github.com/C5-A2/Challenge-5",
    },
  },
  {
    slug: "doglens",
    title: "DogLens — Multi-Dog Breed Detector",
    section: "apple",
    tags: ["apple-academy", "ios-dev", "ai-data-science", "software-dev"],
    organization: "Apple Developer Academy @ UC Surabaya (Solo)",
    period: "Aug 2026 – Sep 2026",
    role: "Solo Developer (End-to-End)",
    badge: "👁️ 52 Breeds · 0.8892 mAP@50 Core ML",
    iconEmoji: "🐶",
    shortDescription:
      "Multiplatform iOS & macOS app detecting multiple dogs and identifying 52 breeds in real time 100% on-device across live cameras, photos, and videos with iCloud-synced Breed Gallery.",
    problem:
      "Existing pet scanners struggle when multiple dogs appear in the same frame, flicker wildly on video feeds, and rely on slow cloud APIs that fail offline.",
    functionalityAndArchitecture:
      "Custom YOLO11s detector trained on curated Stanford Dogs data with Albumentations + mosaic augmentation, exported as a Core ML .mlpackage. Paired with a 640×640 letterbox CVPixelBuffer pipeline and multi-object video tracker combining IoU matching, re-entry re-ID, Tracklet Stitching, and Temporal Majority Voting.",
    contributions: [
      "Trained and evaluated YOLO11s end-to-end reaching 0.8892 mAP@50 (TTA) and 0.8087 mAP@50–95 (TTA) across 52 dog breeds.",
      "Engineered custom Core ML inference & video tracking with Tracklet Stitching and Temporal Majority Voting for stable bounding boxes.",
      "Built native UIKit/SwiftUI (iOS) and AppKit/AVFoundation webcam + drag-and-drop (macOS) experiences synced via SwiftData & CloudKit.",
    ],
    techStack: [
      "Swift",
      "SwiftUI",
      "Core ML",
      "YOLO11s",
      "UIKit",
      "AppKit",
      "AVFoundation",
      "SwiftData",
      "CloudKit",
      "Xcode Cloud",
    ],
    links: {
      github: "https://github.com/BryanSamuelIan/DogLens",
      secondaryGithub: {
        label: "CV Training Repo",
        url: "https://github.com/BryanSamuelIan/DogBreedObjectDetection",
      },
      testFlight: "https://lnkd.in/gAGPs_y3",
    },
  },
  {
    slug: "naendi",
    title: "Naendi — Surabaya Place & Food Finder",
    section: "apple",
    tags: ["apple-academy", "ios-dev", "software-dev"],
    organization: "Apple Developer Academy @ UC Surabaya",
    period: "Jun 2026 – Aug 2026",
    role: "Project Manager & iOS Developer (Team of 5)",
    badge: "📍 Shipped on App Store · MapKit",
    iconEmoji: "🍜",
    shortDescription:
      "Personalized iOS discovery app helping newcomers in Surabaya find cafés, restaurants, street food, and hangout spots matching budget, vibe, halal options, radius, and hours.",
    problem:
      "Newcomers in Surabaya face fragmented recommendations across social apps with little support for comparing spots side-by-side by budget, vibe, halal status, and travel distance.",
    functionalityAndArchitecture:
      "Built with SwiftUI, MapKit, CoreLocation, SwiftData, and CloudKit in a 7-week Jira Kanban sprint. Features a custom side-by-side Compare Locations layout, driving directions, proximity-verified (<250m) community reporting, Dark Mode, VoiceOver, High Contrast, Dynamic Type, and EN/ID localization.",
    contributions: [
      "Led the 5-person team as Project Manager across discovery, sprint planning, and App Store/TestFlight delivery.",
      "Built the end-to-end Compare Locations flow with a custom SwiftUI Layout and MapKitService driving directions.",
      "Implemented proximity-verified (<250m) community reporting UI and accessibility audits (VoiceOver, Dynamic Type, EN/ID localization).",
    ],
    techStack: [
      "Swift",
      "SwiftUI",
      "MapKit",
      "CoreLocation",
      "CloudKit",
      "SwiftData",
      "MVVM",
      "Swift Testing",
      "Accessibility",
      "Jira",
    ],
    links: {
      testFlight: "https://lnkd.in/gUY-2gRz",
    },
  },
  {
    slug: "behind-the-reefs",
    title: "Behind The Reefs — Underwater Puzzle Game",
    section: "apple",
    tags: ["apple-academy", "ios-dev", "game-dev"],
    organization: "Apple Developer Academy @ UC Surabaya",
    period: "Apr 2026 – Jun 2026",
    role: "iOS Developer / Programmer",
    badge: "🎮 SpriteKit · CoreHaptics · TestFlight",
    iconEmoji: "🐠",
    shortDescription:
      "Narrative drag-and-drop underwater logic puzzle game for iOS featuring 5 sea-creature trait sorting puzzles, dynamic audio, haptics, and persistent resume flow.",
    problem:
      "Crafting a cozy yet clever mobile puzzle game that feels tactile and responsive without overwhelming players with text-heavy tutorials.",
    functionalityAndArchitecture:
      "SpriteKit game scenes embedded in a SwiftUI shell with SwiftData progress persistence, AVFoundation ambient audio/effects, CoreHaptics feedback, idle creature animations, and an interactive onboarding tutorial refined through TestFlight player feedback.",
    contributions: [
      "Built the interactive SpriteKit tutorial, drag-and-drop mechanics, and collision/snap handling.",
      "Implemented SwiftData save/resume persistence so players continue seamlessly across sessions.",
      "Engineered the cinematic finale sequence with synchronized AVFoundation sound and CoreHaptics cues.",
    ],
    techStack: [
      "Swift",
      "SwiftUI",
      "SpriteKit",
      "SwiftData",
      "AVFoundation",
      "CoreHaptics",
      "Combine",
      "UIKit",
    ],
    links: {
      github: "https://github.com/ciwi-ciwi-plus-ian/Behind-The-Reefs",
      testFlight: "https://lnkd.in/gCEVSGEn",
    },
  },
  {
    slug: "connecta",
    title: "ConnectA — Team Bonding App",
    section: "apple",
    tags: ["apple-academy", "ios-dev", "software-dev"],
    organization: "Apple Developer Academy @ UC Surabaya",
    period: "Mar 2026 – Apr 2026",
    role: "iOS Developer",
    badge: "💬 Apple HIG · Liquid Glass SwiftUI",
    iconEmoji: "🤝",
    shortDescription:
      "Native iOS app helping people move past small talk through shared-interest discovery (20 categories, 100+ prompts) and 3-level progressive envelope question cards (120+ prompts).",
    problem:
      "New teams and social groups often stall in awkward small talk, needing structured yet natural prompts that ramp up conversation depth gradually.",
    functionalityAndArchitecture:
      "Clean MVVM SwiftUI architecture using Codable/JSON prompt services, Observation (@Observable), custom TagsLayout wrapping flow, NavigationStack, sheets, and Apple HIG Liquid Glass styling.",
    contributions: [
      "Built the end-to-end 'Spot Similarities' discovery feature from JSON data service to ViewModel and views.",
      "Created custom SwiftUI Layout (TagsLayout) and reusable TagButton components.",
      "Collaborated through user research, Apple HIG reviews, and structured GitHub PR workflows.",
    ],
    techStack: ["Swift", "SwiftUI", "Custom Layout", "Observation", "Combine", "MVVM", "Codable"],
    links: {
      github: "https://github.com/michaeldavidsinn/ConnectA",
    },
  },
  {
    slug: "lingoquest",
    title: "LingoQuest — English Learning Game",
    section: "apple",
    tags: ["ios-dev", "game-dev", "software-dev"],
    organization: "Universitas Ciputra Surabaya",
    period: "Apr 2024 – May 2024",
    role: "Apple Platform Developer",
    badge: "🗣️ macOS & iPadOS · SwiftData",
    iconEmoji: "📚",
    shortDescription:
      "Native macOS & iPadOS English learning quiz game featuring Crossword, Say the Word speech mode, Blank Space drills, and Daily Streak tracking.",
    problem:
      "Vocabulary drills often feel repetitive and passive; combining pronunciation, recall, and visual streak tracking keeps learners coming back daily.",
    functionalityAndArchitecture:
      "Built with Swift, SwiftUI, and SwiftData local persistence to support multi-mode quizzes and speech-recognition speaking practice across iPad and Mac.",
    contributions: [
      "Implemented multi-mode quiz mechanics including Crossword, Blank Space, and speech-driven Say the Word.",
      "Built local SwiftData models tracking daily streaks and learner progression.",
    ],
    techStack: ["Swift", "SwiftUI", "SwiftData", "Speech Recognition", "macOS", "iPadOS"],
    links: {
      github: "https://github.com/BryanSamuelIan/LingoQuest",
    },
  },

  // ───────────────────────────── BCA (CONFIDENTIAL) ─────────────────────────────
  {
    slug: "bca-learning-assistant",
    title: "Enterprise Learning & Training AI Assistant",
    section: "bca",
    tags: ["bca", "ai-data-science", "software-dev"],
    organization: "PT Bank Central Asia Tbk (BCA)",
    period: "Aug 2025 – Jan 2026",
    role: "IT Intern — Generative AI Engineer",
    badge: "🔒 Code Confidential · On-Prem Qwen RAG",
    iconEmoji: "🛡️",
    confidential: true,
    confidentialNote:
      "Internal application name censored and source code is confidential under NDA at PT Bank Central Asia Tbk. Only architecture, functionality, and tech stack are described.",
    shortDescription:
      "Dual-module enterprise GenAI assistant delivering personalized employee training recommendations and automated multi-PDF learning module generation on private on-premise LLM infrastructure.",
    problem:
      "Employees and corporate trainers needed faster, compliance-safe ways to discover relevant internal courses and transform dense reference PDFs into structured training modules without sending sensitive banking data to external cloud APIs.",
    functionalityAndArchitecture:
      "Module 1 provides a conversational RAG/LLM assistant recommending training courses via multi-criteria filters (Rank/Eselon, Competency, Topic, Job Family). Module 2 accepts multi-PDF uploads, target role, competency, and desired word count (500–5,000 words) to generate structured modules with Table of Contents and chapters. Wrapped with a PII masking layer, on-premise Qwen LLM inference, PostgreSQL connectivity, and production logging.",
    contributions: [
      "Migrated the model backend to an On-Premise Qwen LLM for strict banking data privacy and compliance.",
      "Implemented a PII masking pipeline to sanitize inputs prior to LLM processing.",
      "Engineered PostgreSQL database connectivity and structured production logging.",
      "Integrated both learning recommendation and content-generation modules into the internal enterprise GenAI web portal.",
    ],
    techStack: ["Python", "LangChain", "On-Prem Qwen LLM", "PII Masking", "PostgreSQL", "Streamlit", "Docker"],
  },
  {
    slug: "bca-agentic-networking",
    title: "Agentic Server & Network Log Diagnostics Assistant",
    section: "bca",
    tags: ["bca", "ai-data-science", "software-dev"],
    organization: "PT Bank Central Asia Tbk (BCA)",
    period: "Aug 2025 – Jan 2026",
    role: "IT Intern — Generative AI Engineer",
    badge: "🔒 Code Confidential · LangGraph Agent",
    iconEmoji: "🤖",
    confidential: true,
    confidentialNote:
      "Internal application name censored and source code is confidential under NDA at PT Bank Central Asia Tbk. Live-demoed to BCA's Networking Team using synthetic data.",
    shortDescription:
      "Cyclic LangGraph AI agent powered by an on-premise Qwen LLM that autonomously queries, correlates, and explains server activity logs and network device logs with live execution trace visualization.",
    problem:
      "Investigating incidents across separate server activity logs and network device logs required manual cross-referencing by engineers, slowing root-cause checks.",
    functionalityAndArchitecture:
      "Stateful LangGraph workflow (__start__ → agent ⇄ tools → __end__) binding custom diagnostic tools for server logs, PIC lookups, and network device logs. The agent parses host/date intent, executes tool calls iteratively, correlates events across systems, and displays both the graph topology and step-by-step run trace inside a Streamlit interface.",
    contributions: [
      "Designed and implemented custom diagnostic Tools bound to the LangGraph Agent running on an On-Premise Qwen LLM.",
      "Engineered agent prompts for reliable multi-step tool calling and cross-system log correlation.",
      "Built the backend API and interactive Streamlit UI with execution graph visualization and step trace.",
      "Presented and live-demoed the working assistant directly to BCA's Networking Team.",
    ],
    techStack: ["Python", "LangGraph", "LangChain", "On-Prem Qwen LLM", "Prompt Engineering", "Streamlit", "Docker"],
  },
  {
    slug: "bca-ocr-checklist",
    title: "Agentic OCR Compliance Checklist Verifier",
    section: "bca",
    tags: ["bca", "ai-data-science", "software-dev"],
    organization: "PT Bank Central Asia Tbk (BCA)",
    period: "Aug 2025 – Jan 2026",
    role: "IT Intern — Generative AI Engineer",
    badge: "🔒 Code Confidential · VLM/OCR Pipeline",
    iconEmoji: "📋",
    confidential: true,
    confidentialNote:
      "Internal application name censored and source code is confidential under NDA at PT Bank Central Asia Tbk. Only pipeline functionality and tech stack are shown.",
    shortDescription:
      "3-stage agentic OCR web app and REST API automating extraction, template comparison, and section completeness verification on compliance checklist PDFs.",
    problem:
      "Manually auditing submitted compliance checklist PDFs against standard template schemas was time-consuming and prone to missed sections or inconsistent reviews.",
    functionalityAndArchitecture:
      "Automated 3-stage pipeline: (1) Extract structured checklist data via On-Premise Qwen VLM/LLM, (2) Compare extracted structure against the standard reference template PDF, and (3) Verify and report section completeness with saved extraction history. Served through a containerized Flask REST API and Streamlit UI.",
    contributions: [
      "Engineered structured multi-stage prompts for reliable field/table extraction and template diffing.",
      "Developed the backend Flask REST API exposing verification endpoints and extraction history.",
      "Built the Streamlit verification interface and packaged the service with Docker.",
    ],
    techStack: ["Python", "Flask", "LangChain", "On-Prem Qwen VLM/LLM", "OCR", "Streamlit", "Docker"],
  },
  {
    slug: "bca-multimodal-tts",
    title: "Multimodal TTS & Internal LLM Gateway Integration",
    section: "bca",
    tags: ["bca", "ai-data-science", "software-dev", "research"],
    organization: "PT Bank Central Asia Tbk (BCA)",
    period: "Aug 2025 – Jan 2026",
    role: "IT Intern — Generative AI Engineer",
    badge: "🔒 Code Confidential · Gemini TTS API",
    iconEmoji: "🎙️",
    confidential: true,
    confidentialNote:
      "Internal LLM gateway name censored and integration source code is confidential under NDA at PT Bank Central Asia Tbk.",
    shortDescription:
      "Technical exploration and Flask API integration of Google Gemini Text-to-Speech (TTS) into BCA's internal multimodal LLM gateway, backed by capability and alternative-provider benchmarks.",
    problem:
      "Internal teams needed expressive, standardized voice synthesis accessible through a unified enterprise gateway rather than scattered vendor integrations.",
    functionalityAndArchitecture:
      "Evaluated Google Gemini TTS voice quality, configuration parameters, latency, limitations, and competing providers, then implemented a clean Flask routing adapter inside the internal containerized multimodal API gateway.",
    contributions: [
      "Conducted deep-dive research benchmarking Google Gemini TTS capabilities, limitations, and alternatives.",
      "Built and integrated the Flask multimodal TTS adapter into the internal enterprise LLM API Gateway.",
      "Documented findings and integration guidelines for the Generative AI team.",
    ],
    techStack: ["Python", "Flask", "Google Gemini TTS", "REST API Gateway", "Docker", "Benchmarking"],
  },

  // ───────────────────────────── RESEARCH & DATA SCIENCE ─────────────────────────────
  {
    slug: "youtube-clickbait-paper",
    title: "Detecting YouTube Clickbait with Transformer Models",
    section: "research",
    tags: ["research", "ai-data-science"],
    organization: "IJCCS — Peer-Reviewed Publication",
    period: "Published Oct 31, 2025",
    role: "Author / ML Researcher",
    badge: "📄 Published in IJCCS Journal",
    iconEmoji: "📝",
    shortDescription:
      "Comparative academic study evaluating Transformer architectures on YouTube clickbait detection, published in the Indonesian Journal of Computing and Cybernetics Systems (IJCCS).",
    problem:
      "Clickbait titles degrade user trust and content discovery quality on video platforms, demanding robust semantic detection beyond simple keyword heuristics.",
    functionalityAndArchitecture:
      "Systematic comparative benchmarking across Transformer architectures evaluating classification performance, precision/recall tradeoffs, and error patterns on YouTube title datasets.",
    contributions: [
      "Designed and executed comparative Transformer experiments and evaluation analyses.",
      "Co-authored and published the peer-reviewed manuscript in IJCCS (Universitas Gadjah Mada).",
    ],
    techStack: ["Python", "Transformers", "NLP", "PyTorch", "Academic Research", "Comparative Study"],
    links: {
      paper: "https://journal.ugm.ac.id/ijccs/article/view/111977",
    },
  },
  {
    slug: "bca-ai-exploration",
    title: "Enterprise AI R&D: News Scraping & Agentic Platforms",
    section: "research",
    tags: ["bca", "research", "ai-data-science"],
    organization: "PT Bank Central Asia Tbk (Exploration Track)",
    period: "Aug 2025 – Jan 2026",
    role: "IT Intern — AI Researcher",
    badge: "🔒 Confidential R&D · n8n & HiAgent",
    iconEmoji: "🔬",
    confidential: true,
    confidentialNote:
      "Internal evaluation reports and banking use-case mappings are confidential under NDA. Shown here are the public tools and benchmarking methodology.",
    shortDescription:
      "Dual enterprise R&D tracks benchmarking multi-region dynamic Google News scraping methods (HTTP, Scrapy, Selenium, n8n, LLMs) and evaluating the BytePlus HiAgent low-code agentic platform.",
    problem:
      "Before committing engineering resources to new scraping stacks or low-code agent platforms, the Generative AI team needed empirical benchmarks covering capabilities, limits, and open-source alternatives.",
    functionalityAndArchitecture:
      "Track 1: Built an automated n8n news crawl-scrape workflow comparing Cheerio JS parsing vs. Local API scraping with JSON restructuring and CSV export across HTTP, BeautifulSoup, Scrapy, Splash, Selenium, and LLM extraction. Track 2: Evaluated BytePlus HiAgent workflow nodes, supported LLMs, RAG capabilities, vendor limitations, and alternatives.",
    contributions: [
      "Benchmarked 7 dynamic web-scraping approaches for multi-region news ingestion speed, reliability, and cost.",
      "Built the automated n8n comparison workflow outputting structured JSON/CSV feeds.",
      "Authored and presented the BytePlus HiAgent capability, limitation, and alternatives evaluation.",
    ],
    techStack: ["n8n", "Scrapy", "BeautifulSoup", "Selenium", "Splash", "Cheerio", "BytePlus HiAgent", "LLMs"],
  },
  {
    slug: "yucca-ai",
    title: "Yucca AI — 3D Voice-Interactive RAG Assistant",
    section: "research",
    tags: ["ai-data-science", "research", "software-dev"],
    organization: "Universitas Ciputra Surabaya",
    period: "Nov 2024 – Jan 2025",
    role: "Web Scraper & LLM/RAG Developer",
    badge: "🗣️ Voice RAG · LangChain + ChromaDB",
    iconEmoji: "🎙️",
    shortDescription:
      "3D Unity/Blender mobile campus guide answering admissions, scholarship, and academic questions via voice (Whisper STT + ElevenLabs TTS) backed by a LangChain & ChromaDB RAG pipeline.",
    problem:
      "Prospective students often struggle to navigate scattered university web pages for admissions deadlines, scholarships, and program details.",
    functionalityAndArchitecture:
      "Scraped university pages into a cleaned knowledge base indexed in ChromaDB vector storage. Incoming voice queries are transcribed with OpenAI Whisper, matched via top-3 similarity retrieval (0.7 threshold) in LangChain, answered by an OpenAI LLM, and voiced back via ElevenLabs inside a 3D Unity mobile avatar.",
    contributions: [
      "Built the web scraping pipeline and curated the university knowledge base.",
      "Implemented ChromaDB vector indexing and LangChain top-3 retrieval with a 0.7 similarity cutoff.",
    ],
    techStack: ["Python", "LangChain", "ChromaDB", "OpenAI Whisper", "ElevenLabs", "Web Scraping", "Unity"],
    links: {
      github: "https://github.com/BryanSamuelIan/langchain-rag-tutorial",
    },
  },
  {
    slug: "cyberbullying-bilstm",
    title: "Cyberbullying Tweet Detection (BiLSTM)",
    section: "research",
    tags: ["research", "ai-data-science"],
    organization: "Universitas Ciputra Surabaya",
    period: "Dec 2024 – Jan 2025",
    role: "ML / NLP Developer",
    badge: "📊 0.84 Accuracy · 0.83 Macro F1",
    iconEmoji: "🛡️",
    shortDescription:
      "Multi-class cyberbullying tweet classifier built with a deep Bidirectional LSTM architecture, class-weight balancing, and early stopping.",
    problem:
      "Automated moderation must distinguish multiple categories of abusive language accurately despite noisy social media text and imbalanced classes.",
    functionalityAndArchitecture:
      "256-dim Embedding → 64-unit BiLSTM → 30% Dropout → ReLU Dense → Softmax classification head trained with class weights and early stopping.",
    contributions: [
      "Preprocessed imbalanced tweet classes and engineered the BiLSTM architecture.",
      "Achieved 0.84 accuracy and 0.83 macro-average F1-score across multi-class evaluation.",
    ],
    techStack: ["Python", "TensorFlow", "BiLSTM", "NLP", "Class Weighting", "Scikit-Learn"],
    links: {
      github: "https://github.com/BryanSamuelIan/Cyberbullying-Detection",
    },
  },
  {
    slug: "movie-sentiment-analysis",
    title: "Movie Review Sentiment Analysis (50K Reviews)",
    section: "research",
    tags: ["research", "ai-data-science"],
    organization: "Universitas Ciputra Surabaya",
    period: "Feb 2025 – Mar 2025",
    role: "NLP Developer",
    badge: "🎬 81.29% Test Acc · 50K Merged Dataset",
    iconEmoji: "🎬",
    shortDescription:
      "Binary sentiment classification across 50,000 merged IMDB & Rotten Tomatoes reviews comparing Logistic Regression, Naive Bayes, SVM, and LSTM.",
    problem:
      "Named entities and domain phrasing across review sites often mislead sentiment classifiers trained on a single source.",
    functionalityAndArchitecture:
      "NLP pipeline combining NER entity removal, POS tagging, lemmatization, and TF-IDF vectorization; benchmarked Logistic Regression (81.29% acc, 100% user test), Naive Bayes (81.01%), SVM, and LSTM (78.17%).",
    contributions: [
      "Merged and cleaned 50,000 reviews with NER removal and lemmatization.",
      "Benchmarked 4 model families across offline metrics and live user testing.",
    ],
    techStack: ["Python", "TF-IDF", "Logistic Regression", "SVM", "Naive Bayes", "LSTM", "NLP"],
    links: {
      github: "https://github.com/BryanSamuelIan/Movie-Review-Sentiment-Analysis",
    },
  },
  {
    slug: "news-headline-bigru",
    title: "News Headline Next-Word Generator (Bi-GRU)",
    section: "research",
    tags: ["research", "ai-data-science"],
    organization: "Universitas Ciputra Surabaya",
    period: "May 2025 – Jun 2025",
    role: "Deep Learning Developer",
    badge: "📰 Sequence Modeling · Bi-GRU",
    iconEmoji: "📰",
    shortDescription:
      "Bidirectional Gated Recurrent Unit (Bi-GRU) language model with dense word embeddings predicting the next word in news headlines, benchmarked against unidirectional RNNs.",
    problem:
      "Headline language is compact and stylized, requiring models that capture sequential nuance beyond naive frequency tables.",
    functionalityAndArchitecture:
      "Dense word embedding layer feeding a Bi-GRU sequence encoder trained to capture past and future headline context.",
    contributions: [
      "Built the preprocessing, tokenization, and Bi-GRU training pipeline.",
      "Benchmarked prediction quality against unidirectional RNN baselines.",
    ],
    techStack: ["Python", "TensorFlow", "PyTorch", "Bi-GRU", "Word Embeddings", "NLP"],
    links: {
      github: "https://github.com/BryanSamuelIan/News-Headline-Next-Word-Generator",
    },
  },
  {
    slug: "superhero-dialogue-hmm",
    title: "Superhero Dialogue Autocomplete (HMM)",
    section: "research",
    tags: ["research", "ai-data-science"],
    organization: "Universitas Ciputra Surabaya",
    period: "Mar 2025 – Apr 2025",
    role: "NLP Developer",
    badge: "⚡ Probabilistic NLP · Hidden Markov Model",
    iconEmoji: "🦸",
    shortDescription:
      "Statistical NLP autocomplete system trained on superhero movie dialogue using POS trigram transitions, emission probabilities, and Laplace smoothing.",
    problem:
      "Exploring interpretable, lightweight probabilistic sequence modeling as a contrast to neural language models.",
    functionalityAndArchitecture:
      "Hidden Markov Model (HMM) combining POS trigram transition probabilities, lexical emissions, and Laplace (Add-k) smoothing; evaluated with Perplexity, Top-k Accuracy, and Precision@k.",
    contributions: [
      "Implemented transition/emission matrices and Add-k smoothing from scratch in Python.",
      "Evaluated autocomplete usefulness via Perplexity, Top-k Accuracy, and Precision@k.",
    ],
    techStack: ["Python", "Hidden Markov Models", "POS Tagging", "Statistical NLP", "Laplace Smoothing"],
    links: {
      github: "https://github.com/BryanSamuelIan/Superhero-Movie-Autocomplete",
    },
  },
  {
    slug: "diet-recommender",
    title: "Calorie-Aware Diet Recommender System",
    section: "research",
    tags: ["research", "ai-data-science"],
    organization: "Universitas Ciputra Surabaya",
    period: "Nov 2024 – Jan 2025",
    role: "Data Engineer & ML Developer",
    badge: "🥗 22K Recipes Scraped · 80% Precision",
    iconEmoji: "🥗",
    shortDescription:
      "Recipe recommendation engine built from 22,000 scraped recipes standardized into a 5,000-recipe core, suggesting meals by ingredients and higher/lower calorie goals.",
    problem:
      "Finding alternative meals that match available ingredients while meeting calorie goals is hard when recipe data uses inconsistent measurement units.",
    functionalityAndArchitecture:
      "Multi-source web scraping across 3 recipe sites, nutritional unit standardization, one-hot ingredient encoding, and similarity-based calorie-aware ranking validated with 80% precision in 5-user testing.",
    contributions: [
      "Scraped 22,000 recipes and normalized inconsistent nutritional units into a 5,000-recipe dataset.",
      "Engineered ingredient-based and calorie-adjusted recommendation logic with 80% user precision.",
    ],
    techStack: ["Python", "Web Scraping", "Pandas", "One-Hot Encoding", "Recommender Systems"],
    links: {
      github: "https://github.com/DaC00KIE/BDA-Ian-ngecarry",
    },
  },
  {
    slug: "cervical-cancer-clustering",
    title: "Cervical Cancer Behavioral Risk Clustering",
    section: "research",
    tags: ["research", "ai-data-science"],
    organization: "Universitas Ciputra Surabaya",
    period: "Oct 2024 – Nov 2024",
    role: "Data Scientist",
    badge: "🧬 0.75 Silhouette Score · Kernel PCA",
    iconEmoji: "🧬",
    shortDescription:
      "Unsupervised clustering analysis of behavioral health risk factors comparing Agglomerative, K-Means, and DBSCAN combined with Kernel PCA dimensionality reduction.",
    problem:
      "Identifying distinct behavioral risk segments from unlabeled clinical survey data requires nonlinear dimensionality reduction and comparative clustering metrics.",
    functionalityAndArchitecture:
      "Applied Kernel PCA followed by systematic clustering comparison across Agglomerative Clustering, K-Means, and DBSCAN; K-Means achieved a 0.75 Silhouette Score.",
    contributions: [
      "Built the preprocessing, Kernel PCA projection, and multi-algorithm clustering benchmarks.",
      "Interpreted resulting behavioral risk clusters using Silhouette Score evaluation.",
    ],
    techStack: ["Python", "Scikit-Learn", "Kernel PCA", "K-Means", "DBSCAN", "Data Analysis"],
  },

  // ───────────────────────────── WEB, ANDROID & GAMES ─────────────────────────────
  {
    slug: "uc-entrepreneurial-test",
    title: "UC Entrepreneurial Test Website",
    section: "web-games",
    tags: ["software-dev"],
    organization: "Universitas Ciputra Surabaya (Prof. Jimmy Ellya Kurniawan)",
    period: "Sep 2024 – Jan 2025",
    role: "Backend Developer",
    badge: "🌐 Live EdTech Platform",
    iconEmoji: "🚀",
    shortDescription:
      "Live EdTech web platform evaluating middle & high school students' innovation, risk-taking, and competitiveness with certified recommendations and quiz history.",
    problem:
      "Educators needed an accessible, scalable web tool to administer entrepreneurial mindset assessments and deliver personalized feedback certificates.",
    functionalityAndArchitecture:
      "Laravel + MySQL MVC backend supporting relational quiz schemas, automated scoring, user history, experience sharing, and responsive web views.",
    contributions: [
      "Designed the ERD and implemented Laravel models, migrations, seeders, and controllers.",
      "Contributed responsive frontend refinements supporting live student usage.",
    ],
    techStack: ["Laravel", "PHP", "MySQL", "Blade", "Responsive Web"],
    links: {
      live: "https://entrepreneurial-student.com/",
    },
  },
  {
    slug: "skillhub",
    title: "SkillHub — Course Management App",
    section: "web-games",
    tags: ["software-dev"],
    organization: "Universitas Ciputra Surabaya",
    period: "Nov 2025",
    role: "Python Developer",
    badge: "🧪 Streamlit · MySQL · pytest",
    iconEmoji: "💻",
    shortDescription:
      "Career services, course catalog, and student registration web platform built with Python, Streamlit, MySQL, and automated unit tests.",
    problem:
      "Streamlining course registration and career-service workflows with reliable database integrity and automated test verification.",
    functionalityAndArchitecture:
      "Streamlit Python UI connected to a structured MySQL schema with automated connection management and pytest unit test coverage.",
    contributions: [
      "Designed the MySQL schema and database connection helpers.",
      "Built the Streamlit interface and pytest test suite.",
    ],
    techStack: ["Python", "Streamlit", "MySQL", "pytest", "SQL"],
    links: {
      github: "https://github.com/BryanSamuelIan/SkillHub",
    },
  },
  {
    slug: "nusantara-kafe",
    title: "Nusantara Kafe — 2D Restaurant Game",
    section: "web-games",
    tags: ["game-dev", "software-dev"],
    organization: "TSA GameFest",
    period: "Jul 2024 – Aug 2024",
    role: "Programmer & Game Designer",
    badge: "🕹️ Unity (C#) · Itch.io",
    iconEmoji: "☕",
    shortDescription:
      "2D Indonesian-cuisine restaurant desktop game built in Unity (C#) featuring movement, serving loops, menu unlocking, and score/pricing mechanics.",
    problem:
      "Delivering a complete, playable cultural-themed game within a tight game-jam schedule.",
    functionalityAndArchitecture:
      "Unity 2D project structured around documented GDD/TDD specs covering player movement, order serving, menu progression, and economy rules.",
    contributions: [
      "Authored GDD/TDD design documentation and programmed core gameplay systems in C#.",
      "Shipped the playable desktop build to Itch.io for TSA GameFest.",
    ],
    techStack: ["Unity", "C#", "Game Design", "GDD / TDD"],
    links: {
      live: "https://itch.io/jam/tsa-gamefest-pelatihan/rate/2846488",
    },
  },
  {
    slug: "flover",
    title: "Flover (Food Lover) — Android App",
    section: "web-games",
    tags: ["software-dev"],
    organization: "Universitas Ciputra Surabaya",
    period: "Nov 2023 – Jan 2024",
    role: "Android & Backend Developer",
    badge: "📱 Kotlin + Laravel REST API",
    iconEmoji: "🍽️",
    shortDescription:
      "Android restaurant and menu review app combining a Kotlin mobile client with a Laravel REST API featuring nearby search, ratings, and favorites.",
    problem:
      "Helping diners discover nearby restaurants and filter menus by popularity and rating on Android.",
    functionalityAndArchitecture:
      "Client-server architecture connecting a native Kotlin Android frontend to a custom Laravel PHP backend API.",
    contributions: [
      "Developed Android views, filtering flows, and favorite restaurant management in Kotlin.",
      "Connected mobile flows to Laravel API endpoints.",
    ],
    techStack: ["Kotlin", "Android", "Laravel", "PHP", "REST API", "MySQL"],
    links: {
      github: "https://github.com/BryanSamuelIan/VP_ALP-1",
    },
  },
  {
    slug: "restaurant-management",
    title: "Restaurant Management Website",
    section: "web-games",
    tags: ["software-dev"],
    organization: "Universitas Ciputra Surabaya",
    period: "Nov 2023 – Jan 2024",
    role: "Full-Stack Web Developer",
    badge: "🧾 Full-Stack Laravel & Tailwind",
    iconEmoji: "🧾",
    shortDescription:
      "Full-stack cafe ordering platform with real-time order tracking, inventory/stock management, and separate admin & customer dashboards.",
    problem:
      "Managing cafe orders, stock levels, and customer order status across spreadsheets leads to kitchen delays and stock discrepancies.",
    functionalityAndArchitecture:
      "Full-stack Laravel, PHP, JavaScript, Tailwind CSS, Flowbite, and MySQL web app with role-based dashboards.",
    contributions: [
      "Implemented ordering flows, stock/inventory CRUD, and dashboard views.",
      "Styled responsive UI components with Tailwind CSS and Flowbite.",
    ],
    techStack: ["Laravel", "PHP", "JavaScript", "Tailwind CSS", "Flowbite", "MySQL"],
    links: {
      github: "https://github.com/BryanSamuelIan/Restaurant-Management-WEB",
    },
  },
];
