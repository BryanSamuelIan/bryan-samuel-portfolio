"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CornerDownLeft, Lock, Search } from "lucide-react";
import {
  PROJECT_TAG_MAP,
  PROJECTS,
  type Project,
  type ProjectTagId,
} from "@/data/projects";

interface CommandItem {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  category: "NAVIGATION" | "APPLE" | "BCA" | "RESEARCH" | "WEB & GAMES";
  confidential?: boolean;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onJumpSection: (anchorId: string, filter?: "all" | ProjectTagId) => void;
  onSelectProject: (project: Project) => void;
}

export default function CommandPalette({
  open,
  onClose,
  onJumpSection,
  onSelectProject,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-about",
        emoji: "👤",
        title: "About Bryan",
        subtitle: "Background, education & honors",
        category: "NAVIGATION",
        action: () => onJumpSection("about"),
      },
      {
        id: "nav-exp",
        emoji: "💼",
        title: "Work Experience & Stack",
        subtitle: "Apple Academy, BCA, UC Surabaya",
        category: "NAVIGATION",
        action: () => onJumpSection("experience"),
      },
      {
        id: "nav-apple",
        emoji: "🍎",
        title: "Apple Developer Academy Projects",
        subtitle: "Jump to Academy iOS & macOS builds",
        category: "NAVIGATION",
        action: () => onJumpSection("projects", "apple-academy"),
      },
      {
        id: "nav-ios",
        emoji: "📱",
        title: "iOS Dev Projects",
        subtitle: "Filter Swift, SwiftUI & Core ML apps",
        category: "NAVIGATION",
        action: () => onJumpSection("projects", "ios-dev"),
      },
      {
        id: "nav-ai-ds",
        emoji: "🤖",
        title: "AI & Data Science Projects",
        subtitle: "Filter LLMs, RAG, CV & ML projects",
        category: "NAVIGATION",
        action: () => onJumpSection("projects", "ai-data-science"),
      },
      {
        id: "nav-software",
        emoji: "💻",
        title: "Software Dev Projects",
        subtitle: "Filter full-stack, API & app builds",
        category: "NAVIGATION",
        action: () => onJumpSection("projects", "software-dev"),
      },
      {
        id: "nav-game",
        emoji: "🎮",
        title: "Game Dev Projects",
        subtitle: "Filter SpriteKit & Unity games",
        category: "NAVIGATION",
        action: () => onJumpSection("projects", "game-dev"),
      },
      {
        id: "nav-bca",
        emoji: "🏦",
        title: "BCA Projects (Confidential)",
        subtitle: "Enterprise GenAI & Agentic workflows",
        category: "NAVIGATION",
        action: () => onJumpSection("projects", "bca"),
      },
      {
        id: "nav-research",
        emoji: "🔬",
        title: "Research & Data Science",
        subtitle: "IJCCS paper, RAG, NLP & CV",
        category: "NAVIGATION",
        action: () => onJumpSection("projects", "research"),
      },
      {
        id: "nav-certs",
        emoji: "🏛️",
        title: "Certifications & Publication",
        subtitle: "BNSP, CEFR C1 & IJCCS paper",
        category: "NAVIGATION",
        action: () => onJumpSection("certifications"),
      },
      {
        id: "nav-volunteering",
        emoji: "🤝",
        title: "Volunteering & Mentoring",
        subtitle: "Guest speaking, AI workshops & BEBRAS LO",
        category: "NAVIGATION",
        action: () => onJumpSection("volunteering"),
      },
      {
        id: "nav-organizations",
        emoji: "🏛️",
        title: "Organizations & Leadership",
        subtitle: "18 roles across 12 UC Surabaya organizations",
        category: "NAVIGATION",
        action: () => onJumpSection("organizations"),
      },
      {
        id: "nav-contact",
        emoji: "✉️",
        title: "Contact",
        subtitle: "Email, GitHub & LinkedIn",
        category: "NAVIGATION",
        action: () => onJumpSection("contact"),
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      emoji: p.iconEmoji,
      title: p.title,
      subtitle: `${p.organization} · ${p.tags
        .map((t) => PROJECT_TAG_MAP[t].label)
        .join(", ")}`,
      category:
        p.section === "apple"
          ? "APPLE"
          : p.section === "bca"
          ? "BCA"
          : p.section === "research"
          ? "RESEARCH"
          : "WEB & GAMES",
      confidential: p.confidential,
      action: () => onSelectProject(p),
    }));

    return [...navItems, ...projectItems];
  }, [onJumpSection, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setQuery("");
      if (!dialog.open) dialog.showModal();
      setTimeout(() => inputRef.current?.focus(), 20);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);

    const handleClick = (event: MouseEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    };

    dialog.addEventListener("click", handleClick);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handleClick);
    };
  }, [onClose]);

  const executeItem = (item: CommandItem) => {
    dialogRef.current?.close();
    item.action();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev + 1) % filtered.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      executeItem(filtered[activeIndex]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-label="Spotlight command search"
      className="command-dialog w-full"
    >
      <div className="overflow-hidden rounded-[22px] border border-white/14 bg-[#0d0d12]/95 shadow-[0_28px_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
        {/* Search bar */}
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#64d2ff]" />
          <input
            ref={inputRef}
            id="command-search-input"
            name="command-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search projects (Apple, BCA, Research, Core ML, LangGraph)..."
            className="w-full bg-transparent text-[0.95rem] text-[#f5f5f7] placeholder-[#86868b] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-md border border-white/12 bg-white/[0.05] px-2 py-0.5 text-[0.7rem] font-medium text-[#86868b] hover:text-[#f5f5f7]"
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[380px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-[0.9rem] text-[#86868b]">
              No matching sections or projects found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => executeItem(item)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                  idx === activeIndex
                    ? "bg-[#0071e3]/20 text-[#f5f5f7]"
                    : "text-[#d1d1d6] hover:bg-white/[0.05]"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="text-lg" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 truncate text-[0.9rem] font-medium text-[#f5f5f7]">
                      <span className="truncate">{item.title}</span>
                      {item.confidential && (
                        <Lock className="h-3 w-3 shrink-0 text-[#ffb340]" />
                      )}
                    </p>
                    <p className="truncate text-[0.76rem] text-[#86868b]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[0.65rem] font-semibold tracking-wider text-[#86868b]">
                  {item.category}
                </span>
              </button>
            ))
          )}
        </div>

        {/* Footer hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] px-4 py-2.5 text-[0.72rem] text-[#86868b]">
          <div className="flex items-center gap-3">
            <span>↑ ↓ Navigate</span>
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft className="h-3 w-3" /> Select
            </span>
          </div>
          <span>esc Close</span>
        </div>
      </div>
    </dialog>
  );
}
