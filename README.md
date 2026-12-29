# Bryan Samuel — Portfolio Website

Personal developer & AI engineering portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, ready for one-click deployment on **Vercel**.

## Sections Included

- **Hero & About Bento Grid** — Overview, education, honors (3× Highest GPA), and guest speaking highlights.
- **Work Experience & Technical Stack** — Apple Developer Academy @ UC Surabaya, PT Bank Central Asia Tbk (BCA), and Universitas Ciputra Surabaya roles.
- **Projects by Domain:**
  - 🍎 **Apple Ecosystem** — Native iOS/macOS apps (Lume Style, DogLens, Naendi, Behind The Reefs, ConnectA, LingoQuest).
  - 🏦 **PT Bank Central Asia Tbk (BCA)** — Enterprise Generative AI & Agentic systems with **internal app names censored** and **Code Confidential (NDA)** badges.
  - 🔬 **Research & Data Science** — Published IJCCS paper, enterprise AI benchmarking, Yucca AI RAG, NLP deep learning, and clustering projects.
  - 🌐 **Web & Games** — Live EdTech platform, SkillHub, Nusantara Kafe, Flover, and Restaurant Management web app.
- **Certifications & Publications** — IJCCS paper, BNSP National Programmer Certificate, and British Council CEFR C1.
- **Global Spotlight Search (`⌘K` / `Ctrl+K`)** — Quickly jump to sections or open any project case study.

## How to Customize

### 1. Edit "What I Learned" & "What's Next" for Each Project
Open [`src/data/project-reflections.ts`](src/data/project-reflections.ts) and edit the `whatILearned` and `whatsNext` arrays under any project slug. Every case-study modal pulls directly from this file.

### 2. Drop In Project Images or Update Your Portrait
See [`public/images/README.md`](public/images/README.md).
- **Hero portrait:** Drop an image into `public/images/profile/` (naming it `portrait.*` gives it priority).
- **Project visuals:** Drop any `.png`, `.jpg`, `.webp`, or `.svg` into `public/images/projects/<slug>/`. Naming a file `cover.*` or `01-*` sets it as the card cover image; all other images appear automatically in the project modal gallery!
- **BCA Confidentiality:** Keep `bca-*` folders limited to redacted or custom architecture diagrams — never upload screenshots showing confidential internal app names or real banking data.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview.

## Deploy on Vercel

1. Push this repository to GitHub (already connected as a public repo).
2. Go to [vercel.com/new](https://vercel.com/new) and import `bryan-samuel-portfolio`.
3. Vercel automatically detects **Next.js** — click **Deploy** (zero extra configuration needed).
