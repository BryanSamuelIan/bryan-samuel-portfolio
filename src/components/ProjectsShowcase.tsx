"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  Github,
  Lightbulb,
  Lock,
  Sparkles,
} from "lucide-react";
import {
  PROJECT_SECTIONS,
  PROJECT_TAG_MAP,
  PROJECT_TAGS,
  PROJECTS,
  type Project,
  type ProjectTagId,
} from "@/data/projects";

type FilterValue = "all" | ProjectTagId;

interface ProjectsShowcaseProps {
  imagesMap: Record<string, string[]>;
  activeFilter: FilterValue;
  onFilterChange: (filter: FilterValue) => void;
  onSelectProject: (project: Project) => void;
}

function ProjectCard({
  project,
  images,
  activeFilter,
  onSelect,
  onTagClick,
}: {
  project: Project;
  images: string[];
  activeFilter: FilterValue;
  onSelect: (project: Project) => void;
  onTagClick: (tag: ProjectTagId) => void;
}) {
  const coverImage = images[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42 }}
      className="glass-card group flex flex-col overflow-hidden rounded-[24px]"
    >
      {/* Visual Showcase Container */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-b border-white/[0.06] bg-[#0a0b10] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2997ff]"
        aria-label={`Open case study for ${project.title}`}
      >
        {coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={coverImage}
            alt={`${project.title} preview`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(41,151,255,0.16),transparent_68%)] p-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-[22px] border border-white/12 bg-white/[0.05] text-4xl shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-105">
              {project.iconEmoji}
            </div>
            <span className="mt-3 text-[0.76rem] font-medium uppercase tracking-[0.14em] text-[#86868b]">
              {project.organization}
            </span>
          </div>
        )}

        {/* Top-right gallery count or confidential pill */}
        <div className="absolute right-3.5 top-3.5 flex items-center gap-2">
          {project.confidential && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#ff9f0a]/40 bg-[#0d0d12]/85 px-2.5 py-1 text-[0.7rem] font-semibold text-[#ffb340] backdrop-blur-md">
              <Lock className="h-3 w-3" />
              Code Confidential
            </span>
          )}
          {images.length > 1 && (
            <span className="rounded-full border border-white/15 bg-[#0d0d12]/80 px-2.5 py-1 text-[0.7rem] font-medium text-[#f5f5f7] backdrop-blur-md">
              {images.length} images
            </span>
          )}
        </div>
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        {/* Highlight badge */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-[0.74rem] font-semibold ${
              project.confidential
                ? "border-[#ff9f0a]/30 bg-[#ff9f0a]/10 text-[#ffb340]"
                : "border-[#2997ff]/25 bg-[#2997ff]/10 text-[#64d2ff]"
            }`}
          >
            {project.badge}
          </span>
        </div>

        <h3 className="text-[1.22rem] font-bold leading-snug tracking-[-0.015em] text-[#f5f5f7]">
          {project.title}
        </h3>
        <p className="mt-1 text-[0.8rem] text-[#86868b]">
          {project.organization} · {project.period}
        </p>

        {/* Clickable Domain Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tagId) => {
            const tag = PROJECT_TAG_MAP[tagId];
            const isSelected = activeFilter === tagId;
            return (
              <button
                key={tagId}
                type="button"
                onClick={() => onTagClick(tagId)}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium transition ${
                  isSelected
                    ? "border-[#2997ff]/60 bg-[#0071e3]/25 text-[#f5f5f7]"
                    : "border-white/[0.08] bg-white/[0.03] text-[#a1a1a6] hover:border-[#2997ff]/40 hover:text-[#64d2ff]"
                }`}
              >
                <span aria-hidden="true">{tag.emoji}</span>
                {tag.label}
              </button>
            );
          })}
        </div>

        <p className="mt-3 line-clamp-3 text-[0.93rem] leading-[1.65] text-[#a1a1a6]">
          {project.shortDescription}
        </p>

        {/* Tech pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-[0.74rem] font-medium text-[#d1d1d6]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 text-[0.74rem] text-[#86868b]">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>

        {/* Reflection preview indicator */}
        <div className="mt-4 inline-flex items-center gap-1.5 text-[0.76rem] font-medium text-[#86868b]">
          <Lightbulb className="h-3.5 w-3.5 text-[#64d2ff]" />
          <span>Includes What I Learned &amp; What&apos;s Next</span>
        </div>

        {/* Footer actions */}
        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.84rem] font-semibold"
          >
            <Sparkles className="h-3.5 w-3.5" />
            View Details
          </button>

          {project.confidential ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff9f0a]/25 bg-[#ff9f0a]/[0.07] px-3.5 py-2 text-[0.82rem] font-medium text-[#ffb340]">
              <Lock className="h-3.5 w-3.5" />
              NDA · Confidential
            </span>
          ) : (
            <>
              {project.links?.appStore && (
                <a
                  href={project.links.appStore}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.82rem] font-medium"
                >
                  App Store
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.links?.paper && (
                <a
                  href={project.links.paper}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.82rem] font-medium"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Read Paper
                </a>
              )}
              {project.links?.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.82rem] font-medium"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
              )}
              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.82rem] font-medium"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source Code
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsShowcase({
  imagesMap,
  activeFilter,
  onFilterChange,
  onSelectProject,
}: ProjectsShowcaseProps) {
  const [showHelper, setShowHelper] = useState(false);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: PROJECTS.length };
    for (const tag of PROJECT_TAGS) {
      c[tag.id] = PROJECTS.filter((p) => p.tags.includes(tag.id)).length;
    }
    return c;
  }, []);

  const selectedTagMeta =
    activeFilter === "all" ? null : PROJECT_TAG_MAP[activeFilter];
  const filteredProjects =
    activeFilter === "all"
      ? []
      : PROJECTS.filter((p) => p.tags.includes(activeFilter));

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-20 sm:px-10 lg:px-14"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center rounded-full border border-[#2997ff]/25 bg-[#2997ff]/10 px-3.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#64d2ff]">
            Featured Work
          </span>
          <h2 className="mt-3 text-[2rem] font-bold tracking-[-0.025em] text-[#f5f5f7] sm:text-[2.45rem]">
            Projects by <span className="text-gradient">Domain</span>
          </h2>
          <p className="mt-2 max-w-[680px] text-[0.98rem] text-[#a1a1a6]">
            Each project is linked to multiple domain tags across iOS Dev, Game
            Dev, Software Dev, AI &amp; Data Science, Apple Developer Academy,
            BCA (NDA-censored), and Research — click any tag or project to
            explore architecture,{" "}
            <span className="text-[#f5f5f7]">What I Learned</span>, and{" "}
            <span className="text-[#f5f5f7]">What&apos;s Next</span>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowHelper((prev) => !prev)}
          className="btn-glass self-start rounded-full px-4 py-2 text-[0.8rem] font-medium text-[#d1d1d6] lg:self-auto"
        >
          {showHelper ? "Hide customization tips" : "How to add images & notes"}
        </button>
      </div>

      {showHelper && (
        <div className="mt-5 rounded-2xl border border-[#2997ff]/25 bg-[#2997ff]/[0.06] p-5 text-[0.88rem] leading-relaxed text-[#d1d1d6]">
          <p className="font-semibold text-[#f5f5f7]">
            Quick Owner Guide (No UI rebuild needed):
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[#a1a1a6]">
            <li>
              <strong className="text-[#f5f5f7]">Drop images:</strong> Place
              screenshots inside{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.82rem] text-[#64d2ff]">
                public/images/projects/&lt;slug&gt;/
              </code>{" "}
              (name the primary image{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.82rem] text-[#64d2ff]">
                cover.png
              </code>
              ) or your portrait inside{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.82rem] text-[#64d2ff]">
                public/images/profile/
              </code>
              .
            </li>
            <li>
              <strong className="text-[#f5f5f7]">
                Edit What I Learned &amp; What&apos;s Next:
              </strong>{" "}
              Update{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.82rem] text-[#64d2ff]">
                src/data/project-reflections.ts
              </code>{" "}
              and push to GitHub — Vercel auto-redeploys.
            </li>
          </ul>
        </div>
      )}

      {/* Multi-Tag Segmented Pill Filter Bar */}
      <div
        className="mt-8 flex flex-wrap items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-2 backdrop-blur-xl"
        role="tablist"
        aria-label="Filter projects by domain tag"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === "all"}
          onClick={() => onFilterChange("all")}
          className={`rounded-full px-4 py-2 text-[0.84rem] font-semibold transition-all ${
            activeFilter === "all"
              ? "bg-[#0071e3] text-[#f5f5f7] shadow-[0_4px_18px_rgba(0,113,227,0.4)]"
              : "text-[#a1a1a6] hover:bg-white/[0.06] hover:text-[#f5f5f7]"
          }`}
        >
          All ({counts.all})
        </button>

        {PROJECT_TAGS.map((tag) => {
          const isActive = activeFilter === tag.id;
          return (
            <button
              key={tag.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange(tag.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.84rem] font-semibold transition-all ${
                isActive
                  ? "bg-[#0071e3] text-[#f5f5f7] shadow-[0_4px_18px_rgba(0,113,227,0.4)]"
                  : "text-[#a1a1a6] hover:bg-white/[0.06] hover:text-[#f5f5f7]"
              }`}
            >
              <span aria-hidden="true">{tag.emoji}</span>
              <span>{tag.label}</span>
              <span className="text-[0.75rem] opacity-75">
                ({counts[tag.id]})
              </span>
            </button>
          );
        })}
      </div>

      {/* Content View: Grouped when All, Focused Multi-Tag Grid when Filtered */}
      {activeFilter === "all" ? (
        <div className="mt-12 space-y-20">
          {PROJECT_SECTIONS.map((sec) => {
            const sectionProjects = PROJECTS.filter((p) => p.section === sec.id);
            return (
              <div key={sec.id} id={sec.anchorId} className="scroll-mt-28">
                <div className="mb-7 flex flex-col gap-2 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="flex items-center gap-2.5 text-[1.5rem] font-bold tracking-[-0.02em] text-[#f5f5f7] sm:text-[1.75rem]">
                      <span aria-hidden="true">{sec.emoji}</span>
                      {sec.title}
                    </h3>
                    <p className="mt-1.5 max-w-[760px] text-[0.94rem] text-[#86868b]">
                      {sec.subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.78rem] font-medium text-[#a1a1a6]">
                    {sectionProjects.length}{" "}
                    {sectionProjects.length === 1 ? "project" : "projects"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {sectionProjects.map((project) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      images={imagesMap[project.slug] ?? []}
                      activeFilter={activeFilter}
                      onSelect={onSelectProject}
                      onTagClick={(tag) => onFilterChange(tag)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        selectedTagMeta && (
          <div className="mt-12 scroll-mt-28">
            <div className="mb-7 flex flex-col gap-2 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="flex items-center gap-2.5 text-[1.5rem] font-bold tracking-[-0.02em] text-[#f5f5f7] sm:text-[1.75rem]">
                  <span aria-hidden="true">{selectedTagMeta.emoji}</span>
                  {selectedTagMeta.title}
                </h3>
                <p className="mt-1.5 max-w-[760px] text-[0.94rem] text-[#86868b]">
                  {selectedTagMeta.subtitle}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.78rem] font-medium text-[#a1a1a6]">
                {filteredProjects.length}{" "}
                {filteredProjects.length === 1 ? "project" : "projects"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  images={imagesMap[project.slug] ?? []}
                  activeFilter={activeFilter}
                  onSelect={onSelectProject}
                  onTagClick={(tag) => onFilterChange(tag)}
                />
              ))}
            </div>
          </div>
        )
      )}
    </section>
  );
}
