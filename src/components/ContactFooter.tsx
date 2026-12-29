"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-6 pb-14 pt-20 sm:px-10 lg:px-14"
    >
      <div className="glass-card grid grid-cols-1 gap-10 rounded-[28px] p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center rounded-full border border-[#30d158]/25 bg-[#30d158]/10 px-3.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#30d158]">
            Get in Touch
          </span>
          <h2 className="mt-4 text-[2.1rem] font-bold tracking-[-0.025em] text-[#f5f5f7] sm:text-[2.6rem]">
            Let&apos;s <span className="text-gradient">Connect</span>
          </h2>
          <p className="mt-3 max-w-[460px] text-[1rem] leading-[1.7] text-[#a1a1a6]">
            Open to AI Engineer, ML/Data Science, and Software/iOS Engineering
            opportunities ({PROFILE.workModes}). Feel free to reach out for
            roles, research collaboration, or speaking invitations.
          </p>
        </div>

        <div className="space-y-3 lg:col-span-6">
          {/* Email Row with 1-Click Copy */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-4 transition hover:border-white/20">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex min-w-0 items-center gap-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2997ff]/15 text-[#64d2ff]">
                <Mail className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.74rem] text-[#86868b]">
                  Email
                </span>
                <span className="block truncate text-[0.95rem] font-medium text-[#f5f5f7]">
                  {PROFILE.email}
                </span>
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-[0.78rem] font-medium text-[#f5f5f7] transition hover:bg-white/12"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#30d158]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          {/* GitHub */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-4 transition hover:border-white/20 hover:bg-white/[0.055]"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-[#f5f5f7]">
                <Github className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-[0.74rem] text-[#86868b]">
                  GitHub
                </span>
                <span className="block text-[0.95rem] font-medium text-[#f5f5f7]">
                  @{PROFILE.githubHandle}
                </span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#86868b]" />
          </a>

          {/* LinkedIn */}
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-4 transition hover:border-white/20 hover:bg-white/[0.055]"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0071e3]/20 text-[#64d2ff]">
                <Linkedin className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-[0.74rem] text-[#86868b]">
                  LinkedIn
                </span>
                <span className="block text-[0.95rem] font-medium text-[#f5f5f7]">
                  {PROFILE.linkedinHandle}
                </span>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#86868b]" />
          </a>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/[0.08] pt-6 text-center text-[0.82rem] text-[#86868b] sm:flex-row">
        <p>© {new Date().getFullYear()} Bryan Samuel. All rights reserved.</p>
        <p>Crafted with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion</p>
      </div>
    </footer>
  );
}
