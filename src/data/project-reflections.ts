/**
 * =========================================================================
 *  EASY-TO-EDIT: "What I Learned" & "What's Next" for EVERY Project
 * =========================================================================
 *  To update your reflections on any project, simply edit the arrays below
 *  under that project's slug (matching the folder name in
 *  `public/images/projects/<slug>/`).
 *
 *  Every entry automatically appears inside that project's Case-Study modal
 *  under the "WHAT I LEARNED" and "WHAT'S NEXT" cards!
 *
 *  Reminder: Never put confidential BCA internal app names or proprietary
 *  banking data in this file.
 * =========================================================================
 */

export interface ProjectReflection {
  whatILearned: string[];
  whatsNext: string[];
}

export const PROJECT_REFLECTIONS: Record<string, ProjectReflection> = {
  // ───────────────────────────── APPLE ─────────────────────────────
  "lume-style": {
    whatILearned: [
      "How to balance latency, memory pressure, and output quality in a hybrid AI pipeline combining quantized on-device Qwen 3.5 4B (Metal via llama.cpp) with Apple FoundationModels & Private Cloud Compute.",
      "Designing deterministic prompt rulesets for 12-season color theory and local Indonesian fashion (Batik, Kebaya) reduced hallucinated garment suggestions dramatically.",
      "Leading a 5-person cross-functional team taught me how to keep Xcode Cloud CI/CD, Git LFS model assets, and design specs synchronized without blocking daily sprints.",
    ],
    whatsNext: [
      "Add digital wardrobe upload so recommendations reuse garments the user already owns before suggesting shoppable pieces.",
      "Benchmark smaller vision-language quantization profiles to further reduce first-token latency and thermal footprint on older iPhones.",
      "Expand localization and seasonal occasion packs tailored to Southeast Asian events and climates.",
    ],
  },
  doglens: {
    whatILearned: [
      "Training a real-world detector on Stanford Dogs required careful mosaic augmentation and negative background samples to minimize false positives on multi-dog frames.",
      "Combining IoU matching with re-entry re-ID, Tracklet Stitching, and Temporal Majority Voting eliminated flickering breed labels across choppy video streams.",
      "Building a single codebase targeting both UIKit/SwiftUI (iOS) and AppKit/AVFoundation (macOS) sharpened my cross-platform architecture and CloudKit sync skills.",
    ],
    whatsNext: [
      "Expand the Core ML taxonomy beyond 52 breeds toward 120+ breeds including mixed-breed probability breakdowns.",
      "Add Core ML Int8 quantization benchmarks comparing accuracy vs. frame rate across Apple Silicon and older A-series chips.",
      "Ship a full public App Store release after incorporating TestFlight feedback.",
    ],
  },
  naendi: {
    whatILearned: [
      "Shipping to the App Store requires sweating edge cases beyond core features: VoiceOver labels, Dynamic Type scaling, High Contrast palettes, and bilingual EN/ID copy.",
      "Using custom SwiftUI Layout protocols and CloudKit sync made side-by-side place comparison snappy even on slow mobile networks.",
      "Proximity verification (<250m) for community edits dramatically improved trust in crowdsourced venue attributes like halal options and pricing.",
    ],
    whatsNext: [
      "Add semantic natural-language search (e.g., 'quiet coffee shop with outlets open past 10 PM') powered by on-device embeddings.",
      "Expand curated city coverage beyond Surabaya using lightweight community moderation tools.",
    ],
  },
  "behind-the-reefs": {
    whatILearned: [
      "Integrating SpriteKit physics and collision handling inside a SwiftUI navigation shell taught me how to decouple game loop state from declarative UI.",
      "Running iterative TestFlight playtests uncovered subtle puzzle onboarding confusion that was solved with an interactive first-level tutorial and CoreHaptics cues.",
    ],
    whatsNext: [
      "Design additional reef biomes and progressive difficulty mechanics with adaptive hint tiers.",
      "Add Game Center achievements and subtle ambient soundscape mixing controls.",
    ],
  },
  connecta: {
    whatILearned: [
      "Building a custom SwiftUI TagsLayout taught me how to solve intrinsic sizing and wrapping cleanly without brittle GeometryReader hacks.",
      "User research during Challenge-Based Learning revealed that progressive 3-level question depth lowers social friction far more than open-ended chat prompts.",
    ],
    whatsNext: [
      "Add local peer-to-peer MultipeerConnectivity sessions so groups can share interest tags instantly offline.",
      "Support customizable icebreaker decks for hackathons, onboarding events, and classrooms.",
    ],
  },
  lingoquest: {
    whatILearned: [
      "Combining native Speech Recognition with SwiftData persistence created an engaging cross-platform study loop for macOS and iPadOS.",
      "Structuring daily streak and quiz progress locally made the app resilient without needing a heavy backend.",
    ],
    whatsNext: [
      "Introduce spaced-repetition scheduling (SM-2) for vocabulary mastery.",
      "Sync streaks and custom word decks across devices using CloudKit.",
    ],
  },

  // ───────────────────────────── BCA (CONFIDENTIAL) ─────────────────────────────
  "bca-learning-assistant": {
    whatILearned: [
      "Enterprise banking AI starts with governance first: migrating to an on-premise Qwen LLM and placing a PII masking layer before inference is essential for compliance.",
      "Combining structured PostgreSQL logging with multi-criteria metadata filtering (Rank, Competency, Job Family) made course retrieval far more reliable than naive semantic search alone.",
      "Breaking multi-PDF module generation into outlined TOC → chapter drafting steps kept 500–5,000 word training outputs coherent and predictable.",
    ],
    whatsNext: [
      "Build automated evaluation harnesses measuring RAG faithfulness, citation grounding, and PII recall on synthetic banking documents.",
      "Explore hybrid dense + BM25 reranking for more precise policy and curriculum lookup.",
    ],
  },
  "bca-agentic-networking": {
    whatILearned: [
      "Explicit LangGraph state machines (__start__ → agent ⇄ tools → __end__) outperform ad-hoc ReAct loops when correlating noisy multi-system server and network logs.",
      "Surfacing a live execution trace in Streamlit immediately built trust with BCA's Networking Team during the live demo — engineers want to verify which tool fetched each fact.",
      "Tool schema clarity and tight prompt engineering matter just as much as raw LLM size when running on-premise models.",
    ],
    whatsNext: [
      "Add structured anomaly-scoring tools and read-only guardrails with retry/timeout budgeting for high-volume log queries.",
      "Evaluate multi-agent delegation patterns separating log retrieval from incident summarization.",
    ],
  },
  "bca-ocr-checklist": {
    whatILearned: [
      "Decomposing document verification into 3 explicit stages (Extract → Compare Template → Verify Completeness) isolated failure modes far better than a single mega-prompt.",
      "Decoupling the Flask REST API from the Streamlit frontend made the service easy to containerize with Docker and reuse across workflows.",
    ],
    whatsNext: [
      "Benchmark specialized vision-language OCR models against traditional layout parsers on skewed or handwritten compliance scans.",
      "Add confidence thresholds to flag low-certainty checkboxes for human-in-the-loop review.",
    ],
  },
  "bca-multimodal-tts": {
    whatILearned: [
      "Evaluating emerging multimodal APIs requires balancing audio naturalness, latency, pricing, and enterprise gateway compatibility — not just demo quality.",
      "Standardizing request/response adapters inside a Flask gateway insulates downstream apps from provider churn.",
    ],
    whatsNext: [
      "Benchmark streaming TTS latency and open-weight self-hosted voice synthesis alternatives for air-gapped on-premise deployments.",
      "Add automated caching for frequently synthesized prompts to reduce recurring API cost.",
    ],
  },

  // ───────────────────────────── RESEARCH ─────────────────────────────
  "youtube-clickbait-paper": {
    whatILearned: [
      "Running a rigorous comparative study of Transformer models deepened my discipline around fair train/validation splits, hyperparameter reporting, and academic writing.",
      "Publishing in IJCCS taught me how to turn experimental notebooks into peer-reviewed, reproducible insights on Indonesian/English clickbait linguistics.",
    ],
    whatsNext: [
      "Extend clickbait detection beyond video titles to multimodal signals combining thumbnails, captions, and first-minute transcripts.",
      "Test lightweight distilled Transformers for real-time browser-extension inference.",
    ],
  },
  "bca-ai-exploration": {
    whatILearned: [
      "Systematic benchmarking (latency, anti-bot resilience, maintenance cost) quickly separates shiny demos from tools fit for enterprise adoption.",
      "Combining low-code n8n orchestration with targeted Cheerio/API scrapers reduced engineering effort for recurring multi-region news ingestion.",
    ],
    whatsNext: [
      "Publish a reusable open-source benchmarking rubric for comparing self-hosted vs. managed agentic platforms.",
      "Pair scheduled news extraction with deduplication and topic-drift alerts.",
    ],
  },
  "yucca-ai": {
    whatILearned: [
      "Scraping and cleaning noisy university web pages had the biggest downstream impact on RAG answer quality — far more than tweaking ChromaDB distance thresholds.",
      "Exposing the LangChain + ChromaDB retrieval pipeline (0.7 similarity cutoff) through a clean FastAPI service decoupled RAG logic cleanly from the Unity client.",
      "Reading structured numerical data (like tuition fees and pricing tables) from raw Markdown RAG chunks is error-prone — LLMs handle numeric facts much better via structured lookups.",
    ],
    whatsNext: [
      "Evolve the static RAG pipeline into an Agentic AI workflow using tool calling — adding structured table/database lookup and calculation tools so tuition fees, prices, and figures are queried and computed deterministically instead of parsed from Markdown.",
      "Add scheduled incremental re-indexing so admissions and scholarship updates stay fresh automatically.",
    ],
  },
  "cyberbullying-bilstm": {
    whatILearned: [
      "Handling severe class imbalance with class weights and early stopping pushed macro-average F1 to 0.83 instead of inflating majority-class accuracy.",
      "Bidirectional sequence context helped disambiguate sarcasm and multi-word insults better than bag-of-words baselines.",
    ],
    whatsNext: [
      "Compare the BiLSTM baseline directly against fine-tuned Transformer models and multilingual slang embeddings.",
      "Add explainability heatmaps highlighting tokens driving each toxicity prediction.",
    ],
  },
  "movie-sentiment-analysis": {
    whatILearned: [
      "Classical linear models (Logistic Regression + TF-IDF at 81.29%) can outperform heavier neural baselines when preprocessing removes NER noise and preserves sentiment cues.",
      "Merging 50,000 IMDB and Rotten Tomatoes reviews taught me how domain style differences affect cross-dataset generalization.",
    ],
    whatsNext: [
      "Evaluate aspect-based sentiment analysis (acting, pacing, cinematography) instead of a single binary polarity label.",
      "Deploy a compact FastAPI inference endpoint with interactive error analysis.",
    ],
  },
  "news-headline-bigru": {
    whatILearned: [
      "Comparing Bi-GRU against unidirectional RNNs highlighted how capturing bidirectional context sharpens sequence representations on short headline text.",
      "Tuning embedding dimensions and sequence padding directly shaped training stability and overfitting behavior.",
    ],
    whatsNext: [
      "Compare autoregressive decoding quality against fine-tuned compact Transformer language models.",
      "Package an interactive demo visualizing top-k next-word probabilities.",
    ],
  },
  "superhero-dialogue-hmm": {
    whatILearned: [
      "Implementing POS trigram transitions, emission probabilities, and Laplace (Add-k) smoothing from scratch cemented my understanding of probabilistic NLP.",
      "Pairing Perplexity with Top-k Accuracy and Precision@k gave a much clearer picture of real autocomplete usefulness.",
    ],
    whatsNext: [
      "Compare Kneser-Ney smoothing against simple Laplace smoothing on unseen dialogue phrases.",
      "Extend character-conditioned transition matrices to capture individual superhero speaking styles.",
    ],
  },
  "diet-recommender": {
    whatILearned: [
      "Normalizing messy nutritional units across 22,000 scraped recipes took more effort than the recommendation algorithm itself — clean schemas are everything.",
      "Running structured 5-user validation (80% precision) revealed practical dietary preference gaps invisible in offline metrics.",
    ],
    whatsNext: [
      "Add macro-nutrient balance constraints (protein/carb/fat targets) and allergen filtering.",
      "Replace one-hot ingredient vectors with dense food embeddings for smarter substitutions.",
    ],
  },
  "cervical-cancer-clustering": {
    whatILearned: [
      "Kernel PCA before clustering uncovered nonlinear risk-behavior groupings, helping K-Means reach a 0.75 Silhouette Score over DBSCAN and Agglomerative baselines.",
      "Always pair internal cluster metrics with domain sanity checks when interpreting healthcare risk profiles.",
    ],
    whatsNext: [
      "Validate cluster stability across bootstrap resamples and consult domain specialists on actionable risk interpretation.",
      "Build an interactive visualization exploring risk factor distributions per cluster.",
    ],
  },

  // ───────────────────────────── WEB & GAMES ─────────────────────────────
  "uc-entrepreneurial-test": {
    whatILearned: [
      "Designing a clean relational ERD and Laravel migrations/seeders upfront kept backend development smooth across assessment scoring, history, and recommendations.",
      "Collaborating with academic stakeholders taught me to translate psychological scoring rubrics into maintainable server-side logic.",
    ],
    whatsNext: [
      "Add longitudinal cohort analytics dashboards for educators tracking student growth over time.",
      "Expand automated backend test coverage for assessment scoring edge cases.",
    ],
  },
  skillhub: {
    whatILearned: [
      "Combining Streamlit with parameterized MySQL queries and pytest unit tests gave a fast, testable way to ship internal course-management workflows.",
    ],
    whatsNext: [
      "Containerize the app and database stack with Docker Compose for one-command setup.",
    ],
  },
  "nusantara-kafe": {
    whatILearned: [
      "Writing both a GDD and TDD for a game-jam sprint kept scope tight while building player movement, order serving, and progression logic in Unity (C#).",
    ],
    whatsNext: [
      "As a game-jam build, the game hasn't been formally user-tested yet — a future iteration would start with structured playtesting to evaluate controls, pacing, and onboarding clarity.",
      "Analyze playtest feedback and player drop-off points, then iterate on gameplay balance and UX based on those findings.",
    ],
  },
  flover: {
    whatILearned: [
      "Building a native Kotlin Android client paired with a custom Laravel REST API sharpened my end-to-end API contract, filtering, and auth debugging skills.",
    ],
    whatsNext: [
      "Add offline caching for saved favorite spots and map-based radius discovery.",
    ],
  },
  "restaurant-management": {
    whatILearned: [
      "Coordinating real-time order status, inventory stock tracking, and separate admin/customer roles reinforced full-stack MVC fundamentals with Laravel and MySQL.",
    ],
    whatsNext: [
      "Add WebSocket live kitchen display updates and daily sales/inventory forecasting charts.",
    ],
  },
};
