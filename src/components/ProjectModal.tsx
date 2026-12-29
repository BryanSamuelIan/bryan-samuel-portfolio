"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  FolderOpen,
  Github,
  Lightbulb,
  Lock,
  Rocket,
  X,
} from "lucide-react";
import { PROJECT_REFLECTIONS } from "@/data/project-reflections";
import { PROJECT_TAG_MAP, type Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  images: string[];
  onClose: () => void;
}

export default function ProjectModal({
  project,
  images,
  onClose,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoomedImg, setZoomedImg] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      setZoomedImg(null);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setZoomedImg(null);
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without `closedby` support (e.g., Safari)
    const handleClick = (event: MouseEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener("click", handleClick);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handleClick);
    };
  }, [onClose]);

  const reflection = project
    ? PROJECT_REFLECTIONS[project.slug] ?? {
        whatILearned: [
          "Add your key engineering takeaways in src/data/project-reflections.ts.",
        ],
        whatsNext: [
          "Add planned next steps and roadmap ideas in src/data/project-reflections.ts.",
        ],
      }
    : null;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="project-modal-title"
      className="w-full"
    >
      {project && reflection && (
        <div className="relative max-h-[88vh] overflow-y-auto rounded-[28px] border border-white/12 bg-[#0d0d12]/95 p-6 shadow-[0_32px_96px_rgba(0,0,0,0.8)] backdrop-blur-2xl sm:p-8">
          {/* Close button */}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close project details"
            className="sticky top-0 z-20 float-right flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#151722]/90 text-[#f5f5f7] transition hover:border-white/30 hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
            {/* Left Sidebar Column */}
            <aside className="flex flex-col gap-5 lg:col-span-4">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[18px] border border-white/12 bg-white/[0.06] text-3xl">
                  {images[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={images[0]}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    project.iconEmoji
                  )}
                </div>
                <div>
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#64d2ff]">
                    {project.organization}
                  </span>
                  <h2
                    id="project-modal-title"
                    className="mt-0.5 text-[1.35rem] font-bold leading-tight text-[#f5f5f7]"
                  >
                    {project.title}
                  </h2>
                </div>
              </div>

              <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#86868b]">
                    Period
                  </p>
                  <p className="mt-1 text-[0.94rem] font-medium text-[#f5f5f7]">
                    {project.period}
                  </p>
                </div>
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#86868b]">
                    Role
                  </p>
                  <p className="mt-1 text-[0.94rem] font-medium text-[#f5f5f7]">
                    {project.role}
                  </p>
                </div>
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#86868b]">
                    Domains
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.tags.map((tagId) => {
                      const tag = PROJECT_TAG_MAP[tagId];
                      return (
                        <span
                          key={tagId}
                          className="inline-flex items-center gap-1 rounded-full border border-[#2997ff]/25 bg-[#2997ff]/10 px-2.5 py-0.5 text-[0.72rem] font-medium text-[#64d2ff]"
                        >
                          <span aria-hidden="true">{tag.emoji}</span>
                          {tag.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#86868b]">
                    Tech Stack
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.09] bg-white/[0.05] px-2.5 py-1 text-[0.74rem] font-medium text-[#d1d1d6]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {project.confidential && (
                <div className="rounded-2xl border border-[#ff9f0a]/30 bg-[#ff9f0a]/[0.08] p-4">
                  <p className="flex items-center gap-2 text-[0.82rem] font-semibold text-[#ffb340]">
                    <Lock className="h-4 w-4 shrink-0" />
                    Code Confidential · App Name Censored
                  </p>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-[#f5d09b]">
                    {project.confidentialNote}
                  </p>
                </div>
              )}

              {/* External Links */}
              {!project.confidential && project.links && (
                <div className="flex flex-col gap-2.5">
                  {project.links.appStore && (
                    <a
                      href={project.links.appStore}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary flex items-center justify-center gap-2 rounded-full py-2.5 text-[0.88rem] font-semibold"
                    >
                      View on App Store
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.links.paper && (
                    <a
                      href={project.links.paper}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary flex items-center justify-center gap-2 rounded-full py-2.5 text-[0.88rem] font-semibold"
                    >
                      <BookOpen className="h-4 w-4" />
                      Read Published Paper
                    </a>
                  )}
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-glass flex items-center justify-center gap-2 rounded-full py-2.5 text-[0.88rem] font-medium"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Open Live Site
                    </a>
                  )}
                  {project.links.testFlight && (
                    <a
                      href={project.links.testFlight}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-glass flex items-center justify-center gap-2 rounded-full py-2.5 text-[0.88rem] font-medium"
                    >
                      Join TestFlight Beta
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-glass flex items-center justify-center gap-2 rounded-full py-2.5 text-[0.88rem] font-medium"
                    >
                      <Github className="h-4 w-4" />
                      View Source Code
                    </a>
                  )}
                  {project.links.secondaryGithub && (
                    <a
                      href={project.links.secondaryGithub.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-glass flex items-center justify-center gap-2 rounded-full py-2.5 text-[0.88rem] font-medium"
                    >
                      <Github className="h-4 w-4" />
                      {project.links.secondaryGithub.label}
                    </a>
                  )}
                </div>
              )}
            </aside>

            {/* Right Content Column */}
            <div className="space-y-4 lg:col-span-8">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <h3 className="text-[0.74rem] font-bold uppercase tracking-[0.14em] text-[#64d2ff]">
                  The Problem
                </h3>
                <p className="mt-2.5 text-[0.94rem] leading-[1.7] text-[#d1d1d6]">
                  {project.problem}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <h3 className="text-[0.74rem] font-bold uppercase tracking-[0.14em] text-[#64d2ff]">
                  Functionality &amp; Architecture
                </h3>
                <p className="mt-2.5 text-[0.94rem] leading-[1.7] text-[#d1d1d6]">
                  {project.functionalityAndArchitecture}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <h3 className="text-[0.74rem] font-bold uppercase tracking-[0.14em] text-[#64d2ff]">
                  My Contribution
                </h3>
                <ul className="mt-3 space-y-2 text-[0.93rem] leading-[1.65] text-[#d1d1d6]">
                  {project.contributions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2997ff]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dedicated What I Learned & What's Next Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#2997ff]/25 bg-[#2997ff]/[0.055] p-5">
                  <h3 className="flex items-center gap-2 text-[0.75rem] font-bold uppercase tracking-[0.14em] text-[#64d2ff]">
                    <Lightbulb className="h-4 w-4" />
                    What I Learned
                  </h3>
                  <ul className="mt-3 space-y-2 text-[0.9rem] leading-[1.62] text-[#e0eeff]">
                    {reflection.whatILearned.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#64d2ff]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#30d158]/25 bg-[#30d158]/[0.055] p-5">
                  <h3 className="flex items-center gap-2 text-[0.75rem] font-bold uppercase tracking-[0.14em] text-[#30d158]">
                    <Rocket className="h-4 w-4" />
                    What&apos;s Next
                  </h3>
                  <ul className="mt-3 space-y-2 text-[0.9rem] leading-[1.62] text-[#d6f5de]">
                    {reflection.whatsNext.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#30d158]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Preview Gallery */}
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[0.74rem] font-bold uppercase tracking-[0.14em] text-[#64d2ff]">
                    Preview Gallery ({images.length})
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-[0.74rem] text-[#86868b]">
                    <FolderOpen className="h-3.5 w-3.5" />
                    public/images/projects/{project.slug}/
                  </span>
                </div>

                {images.length > 0 ? (
                  <div className="mt-4 space-y-3">
                    {zoomedImg && (
                      <div className="overflow-hidden rounded-xl border border-white/15 bg-black">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={zoomedImg}
                          alt={`${project.title} zoomed preview`}
                          className="max-h-[420px] w-full object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => setZoomedImg(null)}
                          className="w-full border-t border-white/10 py-2 text-xs text-[#a1a1a6] transition hover:bg-white/5 hover:text-[#f5f5f7]"
                        >
                          Close enlarged preview
                        </button>
                      </div>
                    )}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {images.map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setZoomedImg(src === zoomedImg ? null : src)}
                          className="group overflow-hidden rounded-xl border border-white/10 bg-[#08090e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2997ff]"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={src}
                            alt={`${project.title} screenshot ${idx + 1}`}
                            className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 rounded-xl border border-dashed border-white/12 bg-white/[0.02] p-4 text-[0.85rem] text-[#86868b]">
                    No images yet in this project&apos;s folder. Drop any screenshot or
                    cover image into{" "}
                    <code className="text-[#64d2ff]">
                      public/images/projects/{project.slug}/
                    </code>{" "}
                    and it will appear here automatically!
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
