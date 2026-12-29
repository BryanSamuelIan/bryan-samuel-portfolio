"use client";

import { useEffect, useState } from "react";
import {
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  Search,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

interface NavbarProps {
  onOpenCommand: () => void;
}

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/[0.08] bg-[#050507]/82 py-3.5 backdrop-blur-2xl"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#top"
            className="text-[1.3rem] font-bold tracking-[-0.03em] text-[#f5f5f7] transition-opacity hover:opacity-85"
            aria-label="Bryan Samuel home"
          >
            <span className="text-gradient">&lt;</span>
            BS
            <span className="text-gradient">&gt;</span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-7 min-[860px]:flex"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link text-[0.92rem] font-medium"
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              onClick={onOpenCommand}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-[0.84rem] text-[#a1a1a6] backdrop-blur-md transition-all hover:border-white/25 hover:bg-white/[0.1] hover:text-[#f5f5f7]"
              aria-label="Open command search (Command K)"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
              <kbd className="rounded border border-white/12 bg-white/[0.06] px-1.5 py-0.5 text-[0.7rem] font-medium text-[#86868b]">
                ⌘K
              </kbd>
            </button>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 min-[860px]:hidden">
            <button
              type="button"
              onClick={onOpenCommand}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#f5f5f7] transition hover:bg-white/10"
              aria-label="Open search"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#f5f5f7] transition hover:bg-white/10"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 min-[860px]:hidden ${
          drawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!drawerOpen}
      >
        <button
          type="button"
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close navigation menu"
        />
        <aside
          className={`absolute bottom-0 right-0 top-0 flex w-[82%] max-w-[340px] flex-col border-l border-white/10 bg-[#0d0d12] p-6 shadow-2xl transition-transform duration-300 ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <span className="text-lg font-bold tracking-tight text-[#f5f5f7]">
              <span className="text-gradient">&lt;</span>BS
              <span className="text-gradient">&gt;</span>
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[#f5f5f7]"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="mt-6 flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-[1rem] font-medium text-[#d1d1d6] transition hover:bg-white/[0.06] hover:text-[#f5f5f7]"
              >
                <span>{link.label}</span>
                <ChevronRight className="h-4 w-4 text-[#86868b]" />
              </a>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenCommand();
              }}
              className="btn-glass flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-medium"
            >
              <Search className="h-4 w-4" />
              Search Projects &amp; Sections
            </button>
            <a
              href="#projects"
              onClick={() => setDrawerOpen(false)}
              className="btn-primary flex w-full items-center justify-center rounded-full py-2.5 text-sm font-semibold"
            >
              Explore Projects
            </a>
          </div>

          <div className="mt-auto flex items-center justify-center gap-3 border-t border-white/[0.08] pt-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[#a1a1a6] transition hover:text-[#f5f5f7]"
              aria-label="Email Bryan"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[#a1a1a6] transition hover:text-[#f5f5f7]"
              aria-label="GitHub profile"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[#a1a1a6] transition hover:text-[#f5f5f7]"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
